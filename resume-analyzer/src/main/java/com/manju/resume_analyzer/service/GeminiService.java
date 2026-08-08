package com.manju.resume_analyzer.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
public class GeminiService {

    private static final Logger logger =
            LoggerFactory.getLogger(GeminiService.class);

    private final RestClient restClient;

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    public GeminiService(RestClient restClient) {
        this.restClient = restClient;
    }

    public String analyzeResume(String resumeText, String jobDescription) {

        logger.info("Starting Gemini resume analysis");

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

            logger.info("Sending resume analysis request to Gemini");

            Map<String, Object> response = restClient.post()
                    .uri(apiUrl)
                    .header("X-goog-api-key", apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(requestBody)
                    .retrieve()
                    .body(Map.class);

            if (response == null) {
                logger.warn("Gemini returned a null response");
                return "No response from Gemini.";
            }

            List<?> candidates = (List<?>) response.get("candidates");

            if (candidates == null || candidates.isEmpty()) {
                logger.warn("Gemini returned no candidates");
                return "No candidates returned by Gemini.";
            }

            Map<?, ?> candidate = (Map<?, ?>) candidates.get(0);
            Map<?, ?> content = (Map<?, ?>) candidate.get("content");
            List<?> parts = (List<?>) content.get("parts");
            Map<?, ?> part = (Map<?, ?>) parts.get(0);

            String result = part.get("text").toString();

            logger.info("Gemini resume analysis completed successfully");

            return result;

        } catch (Exception e) {

            logger.error("Gemini resume analysis failed", e);

            return "ERROR:\n" + e.getMessage();
        }
    }
}