package com.manju.resume_analyzer.controller;

import com.manju.resume_analyzer.dto.LoginRequest;
import com.manju.resume_analyzer.dto.RegisterRequest;
import com.manju.resume_analyzer.dto.UserResponse;
import com.manju.resume_analyzer.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public UserResponse register(@RequestBody RegisterRequest request) {
        return userService.register(request);
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody LoginRequest request) {
        return userService.login(request);
    }
    @GetMapping("/me")
    public String getCurrentUser() {
        String email = org.springframework.security.core.context.SecurityContextHolder
                .getContext().getAuthentication().getName();
        return "You are logged in as: " + email;
    }
}