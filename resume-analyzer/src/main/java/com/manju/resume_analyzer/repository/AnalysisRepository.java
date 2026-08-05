package com.manju.resume_analyzer.repository;

import com.manju.resume_analyzer.entity.Analysis;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AnalysisRepository extends JpaRepository<Analysis, Long> {

    List<Analysis> findByResumeIdOrderByIdDesc(Long resumeId);

    List<Analysis> findAllByOrderByIdDesc();

}