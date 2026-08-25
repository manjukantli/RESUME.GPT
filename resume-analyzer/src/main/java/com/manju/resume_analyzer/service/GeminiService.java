package com.manju.resume_analyzer.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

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

    @Value("${gemini.api.fallback-url}")
    private String fallbackApiUrl;

    public GeminiService(RestClient restClient) {
        this.restClient = restClient;
    }

    public String analyzeResume(String resumeText, String jobDescription) {

        long startTime = System.currentTimeMillis();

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

        // First try the main model
        String result = tryGemini(
                apiUrl,
                requestBody,
                "Gemini 3.7 Flash"
        );

        if (result != null) {

            long endTime = System.currentTimeMillis();

            logger.info(
                    "Gemini analysis completed in {} seconds",
                    (endTime - startTime) / 1000.0
            );

            return result;
        }

        // If the main model is temporarily unavailable,
        // try the backup model.
        logger.warn("Primary Gemini model failed. Trying fallback model.");

        result = tryGemini(
                fallbackApiUrl,
                requestBody,
                "Gemini 3.6 Flash"
        );

        if (result != null) {
            return result;
        }

        // Both models failed
        logger.error("Both Gemini models failed.");

        throw new RuntimeException(
                "Gemini AI is temporarily unavailable. Please try again."
        );
    }

    private String tryGemini(
            String url,
            Map<String, Object> requestBody,
            String modelName
    ) {

        int maxRetries = 3;

        for (int attempt = 1; attempt <= maxRetries; attempt++) {

            try {

                logger.info(
                        "Sending request to {}. Attempt {}/{}",
                        modelName,
                        attempt,
                        maxRetries
                );

                Map<String, Object> response = restClient.post()
                        .uri(url)
                        .header("X-goog-api-key", apiKey)
                        .contentType(MediaType.APPLICATION_JSON)
                        .body(requestBody)
                        .retrieve()
                        .body(Map.class);

                if (response == null) {

                    logger.warn(
                            "{} returned a null response",
                            modelName
                    );

                    return null;
                }

                List<?> candidates =
                        (List<?>) response.get("candidates");

                if (candidates == null || candidates.isEmpty()) {

                    logger.warn(
                            "{} returned no candidates",
                            modelName
                    );

                    return null;
                }

                Map<?, ?> candidate =
                        (Map<?, ?>) candidates.get(0);

                Map<?, ?> content =
                        (Map<?, ?>) candidate.get("content");

                List<?> parts =
                        (List<?>) content.get("parts");

                Map<?, ?> part =
                        (Map<?, ?>) parts.get(0);

                Object text = part.get("text");

                if (text == null) {

                    logger.warn(
                            "{} returned no text",
                            modelName
                    );

                    return null;
                }

                logger.info(
                        "{} resume analysis completed successfully",
                        modelName
                );

                return text.toString();

            } catch (RestClientException e) {

                String message = e.getMessage();

                logger.error(
                        "{} request failed on attempt {}/{}: {}",
                        modelName,
                        attempt,
                        maxRetries,
                        message
                );

                /*
                 * Retry because Gemini can temporarily return
                 * 503 Service Unavailable or 429 Too Many Requests.
                 */

                if (attempt < maxRetries) {

                    long waitTime =
                            (long) Math.pow(2, attempt - 1) * 1000;

                    logger.info(
                            "Waiting {} ms before retrying...",
                            waitTime
                    );

                    try {

                        Thread.sleep(waitTime);

                    } catch (InterruptedException interruptedException) {

                        Thread.currentThread().interrupt();

                        logger.error(
                                "Retry interrupted"
                        );

                        return null;
                    }
                }
            }
        }

        return null;
    }
}