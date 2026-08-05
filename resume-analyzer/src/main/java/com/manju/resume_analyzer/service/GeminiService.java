package com.manju.resume_analyzer.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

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

    public String analyzeResume(String resumeText, String jobDescription) {

        String prompt = """
                You are an expert technical recruiter.

                Compare the candidate's resume with the given Job Description.

                Return your answer in this format:

                ===============================
                RESUME SUMMARY
                ===============================

                Write a professional summary.

                ===============================
                MATCHING SKILLS
                ===============================

                List all matching skills.

                ===============================
                MISSING SKILLS
                ===============================

                List missing skills.

                ===============================
                IMPROVEMENT SUGGESTIONS
                ===============================

                Give 5 suggestions.

                ===============================
                MATCH PERCENTAGE
                ===============================

                Give only one percentage.

                ------------------------------

                RESUME:
                """
                + resumeText
                + """

                ------------------------------

                JOB DESCRIPTION:
                """
                + jobDescription;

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

            System.out.println("API URL = " + apiUrl);
            System.out.println("API KEY = " + apiKey);

            Map<String, Object> response = restClient.post()
                    .uri(apiUrl)
                    .header("X-goog-api-key", apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(requestBody)
                    .retrieve()
                    .body(Map.class);

            if (response == null) {
                return "No response from Gemini.";
            }

            List<?> candidates = (List<?>) response.get("candidates");

            if (candidates == null || candidates.isEmpty()) {
                return "No candidates returned by Gemini.";
            }

            Map<?, ?> candidate = (Map<?, ?>) candidates.get(0);
            Map<?, ?> content = (Map<?, ?>) candidate.get("content");
            List<?> parts = (List<?>) content.get("parts");
            Map<?, ?> part = (Map<?, ?>) parts.get(0);

            return part.get("text").toString();

        } catch (Exception e) {
            e.printStackTrace();
            return "ERROR:\n" + e.getMessage();
        }
    }
}