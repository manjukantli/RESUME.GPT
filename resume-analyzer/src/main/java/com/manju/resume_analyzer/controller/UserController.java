package com.manju.resume_analyzer.controller;

import jakarta.validation.Valid;
import com.manju.resume_analyzer.dto.LoginRequest;
import com.manju.resume_analyzer.dto.RegisterRequest;
import com.manju.resume_analyzer.dto.UserResponse;
import com.manju.resume_analyzer.service.UserService;
import org.springframework.http.ResponseEntity;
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
    public ResponseEntity<UserResponse> register(@Valid @RequestBody RegisterRequest request) {

        UserResponse user = userService.register(request);

        return ResponseEntity.ok(user);
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody LoginRequest request) {
        return userService.login(request);
    }

    @GetMapping("/me")
    public String getCurrentUser() {

        String email = org.springframework.security.core.context.SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return "You are logged in as: " + email;
    }
}