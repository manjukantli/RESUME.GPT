package com.manju.resume_analyzer.dto;

public class DashboardResponse {

    private long totalResumes;
    private long totalAnalyses;
    private String latestResume;
    private Long latestAnalysisId;

    public DashboardResponse() {
    }

    public DashboardResponse(long totalResumes,
                             long totalAnalyses,
                             String latestResume,
                             Long latestAnalysisId) {

        this.totalResumes = totalResumes;
        this.totalAnalyses = totalAnalyses;
        this.latestResume = latestResume;
        this.latestAnalysisId = latestAnalysisId;
    }

    public long getTotalResumes() {
        return totalResumes;
    }

    public void setTotalResumes(long totalResumes) {
        this.totalResumes = totalResumes;
    }

    public long getTotalAnalyses() {
        return totalAnalyses;
    }

    public void setTotalAnalyses(long totalAnalyses) {
        this.totalAnalyses = totalAnalyses;
    }

    public String getLatestResume() {
        return latestResume;
    }

    public void setLatestResume(String latestResume) {
        this.latestResume = latestResume;
    }

    public Long getLatestAnalysisId() {
        return latestAnalysisId;
    }

    public void setLatestAnalysisId(Long latestAnalysisId) {
        this.latestAnalysisId = latestAnalysisId;
    }
}