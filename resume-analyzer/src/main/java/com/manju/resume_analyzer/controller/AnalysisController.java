package com.manju.resume_analyzer.controller;

import com.manju.resume_analyzer.entity.Analysis;
import com.manju.resume_analyzer.repository.AnalysisRepository;
import com.manju.resume_analyzer.service.AnalysisService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/analysis")
public class AnalysisController {

    private final AnalysisRepository analysisRepository;
    private final AnalysisService analysisService;

    public AnalysisController(AnalysisRepository analysisRepository,
                              AnalysisService analysisService) {
        this.analysisRepository = analysisRepository;
        this.analysisService = analysisService;
    }

    @GetMapping("/history")
    public List<Analysis> getAnalysisHistory() {
        return analysisRepository.findAllByOrderByIdDesc();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAnalysis(@PathVariable Long id) {

        analysisService.deleteAnalysis(id);

        return ResponseEntity.ok("Analysis deleted successfully.");
    }
}