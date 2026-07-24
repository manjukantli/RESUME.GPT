package com.manju.resume_analyzer.controller;

import com.manju.resume_analyzer.service.ResumeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/api/resume")
public class ResumeController {

    @Autowired
    private ResumeService resumeService;

    @PostMapping("/upload")
    public ResponseEntity<String> uploadResume(@RequestParam("file") MultipartFile file) {
        try {
            String message = resumeService.uploadResume(file);
            return
                    ResponseEntity.ok(message);
        } catch (IOException e) {
            e.printStackTrace();
            return
                    ResponseEntity.badRequest().body("Upload failed!");
        }
    }
}