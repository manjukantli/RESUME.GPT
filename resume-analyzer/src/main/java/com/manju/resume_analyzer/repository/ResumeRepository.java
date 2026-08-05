package com.manju.resume_analyzer.repository;

import com.manju.resume_analyzer.entity.Resume;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ResumeRepository extends JpaRepository<Resume, Long> {

    Optional<Resume> findTopByOrderByIdDesc();

}