package com.manju.resume_analyzer.controller;

import com.manju.resume_analyzer.entity.Resume;
import com.manju.resume_analyzer.repository.ResumeRepository;
import com.manju.resume_analyzer.service.AnalysisService;
import com.manju.resume_analyzer.service.GeminiService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/ai")
public class AIController {

    private final GeminiService geminiService;
    private final ResumeRepository resumeRepository;
    private final AnalysisService analysisService;

    public AIController(GeminiService geminiService,
                        ResumeRepository resumeRepository,
                        AnalysisService analysisService) {

        this.geminiService = geminiService;
        this.resumeRepository = resumeRepository;
        this.analysisService = analysisService;
    }

    @PostMapping("/analyze")
    public ResponseEntity<String> analyzeResume(@RequestBody String jobDescription) {

        Optional<Resume> optionalResume = resumeRepository.findTopByOrderByIdDesc();

        if (optionalResume.isEmpty()) {
            return ResponseEntity.badRequest().body("No resume uploaded.");
        }

        Resume resume = optionalResume.get();

        String result = geminiService.analyzeResume(
                resume.getExtractedText(),
                jobDescription
        );

        analysisService.saveAnalysis(
                resume,
                jobDescription,
                result
        );

        return ResponseEntity.ok(result);
    }
}