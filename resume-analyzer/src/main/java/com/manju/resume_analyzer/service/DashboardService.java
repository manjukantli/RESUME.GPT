package com.manju.resume_analyzer.service;

import com.manju.resume_analyzer.dto.DashboardResponse;
import com.manju.resume_analyzer.entity.Analysis;
import com.manju.resume_analyzer.entity.Resume;
import com.manju.resume_analyzer.repository.AnalysisRepository;
import com.manju.resume_analyzer.repository.ResumeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DashboardService {

    private final ResumeRepository resumeRepository;
    private final AnalysisRepository analysisRepository;

    public DashboardService(ResumeRepository resumeRepository,
                            AnalysisRepository analysisRepository) {

        this.resumeRepository = resumeRepository;
        this.analysisRepository = analysisRepository;
    }

    public DashboardResponse getDashboardData() {

        long totalResumes = resumeRepository.count();

        long totalAnalyses = analysisRepository.count();

        String latestResume = "No Resume";

        Long latestAnalysisId = null;

        List<Resume> resumes = resumeRepository.findAll();

        if (!resumes.isEmpty()) {
            latestResume = resumes.get(resumes.size() - 1).getFileName();
        }

        List<Analysis> analyses = analysisRepository.findAll();

        if (!analyses.isEmpty()) {
            latestAnalysisId = analyses.get(analyses.size() - 1).getId();
        }

        return new DashboardResponse(
                totalResumes,
                totalAnalyses,
                latestResume,
                latestAnalysisId
        );
    }
}