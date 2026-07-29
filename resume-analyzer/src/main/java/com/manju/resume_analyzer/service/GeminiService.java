package com.manju.resume_analyzer.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.Map;
import java.util.List;

@Service
public class GeminiService {

    private final RestClient restClient;

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    public GeminiService(RestClient restClient) {
        this.restClient = restClient;
    }

    public String generateResumeSummary(String resumeText) {

        String prompt = """
                You are an expert technical recruiter.

                Analyze the following resume and provide:

                1. A professional summary.
                2. Strengths of the candidate.
                3. Suitable job roles.

                Resume:

                """ + resumeText;

        Map<String, Object> requestBody = Map.of(
                "contents", List.of(
                        Map.of(
                                "parts", List.of(
                                        Map.of("text", prompt)
                                )
                        )
                )
        );

        try {

            Map response = restClient.post()
                    .uri(apiUrl + "?key=" + apiKey)
                    .body(requestBody)
                    .retrieve()
                    .body(Map.class);

            List candidates = (List) response.get("candidates");

            if (candidates == null || candidates.isEmpty()) {
                return "No response received from Gemini.";
            }

            Map candidate = (Map) candidates.get(0);

            Map content = (Map) candidate.get("content");

            List parts = (List) content.get("parts");

            Map part = (Map) parts.get(0);

            return part.get("text").toString();

        } catch (Exception e) {
            e.printStackTrace();
            return "Failed to connect to Gemini API.";
        }
    }
}