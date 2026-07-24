package com.manju.resume_analyzer.service;

import com.manju.resume_analyzer.utils.PdfExtractor;
import com.manju.resume_analyzer.entity.Resume;
import com.manju.resume_analyzer.repository.ResumeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;

@Service
public class ResumeService {

    @Autowired
    private ResumeRepository resumeRepository;

    public String uploadResume(MultipartFile file) throws IOException {

        String uploadDir = System.getProperty("user.dir") + "/uploads/";

        File directory = new File(uploadDir);
        if (!directory.exists()) {
            directory.mkdirs();
        }

        String filePath = uploadDir + file.getOriginalFilename();

        file.transferTo(new File(filePath));

        String extractedText = PdfExtractor.extractText(new File(filePath));

        System.out.println("========== Resume Text ==========");
        System.out.println(extractedText);
        System.out.println("=================================");

        Resume resume = new Resume();
        resume.setFileName(file.getOriginalFilename());
        resume.setFilePath(filePath);
        resume.setExtractedText(extractedText);
        resumeRepository.save(resume);

        return "Resume uploaded successfully!";
    }
}