package com.manju.resume_analyzer.service;

import com.manju.resume_analyzer.entity.Analysis;
import com.manju.resume_analyzer.entity.Resume;
import com.manju.resume_analyzer.repository.AnalysisRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AnalysisService {

    private final AnalysisRepository analysisRepository;

    public AnalysisService(AnalysisRepository analysisRepository) {
        this.analysisRepository = analysisRepository;
    }

    public Analysis saveAnalysis(Resume resume,
                                 String jobDescription,
                                 String aiResponse) {

        Analysis analysis = new Analysis();

        analysis.setResume(resume);
        analysis.setJobDescription(jobDescription);
        analysis.setAiResponse(aiResponse);

        return analysisRepository.save(analysis);
    }

    public List<Analysis> getAnalysisHistory(Long resumeId) {
        return analysisRepository.findByResumeIdOrderByIdDesc(resumeId);
    }
    public void deleteAnalysis(Long id) {
        analysisRepository.deleteById(id);
    }
}