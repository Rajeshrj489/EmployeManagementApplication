package com.employe_management.controller;

import java.security.Principal;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.employe_management.dto.ForgotPasswordRequest;
import com.employe_management.dto.LoginRequest;
import com.employe_management.dto.RegisterRequest;
import com.employe_management.dto.ProfileResponse;
import com.employe_management.dto.ResetPasswordRequest;
import com.employe_management.dto.UpdateProfileRequest;

import com.employe_management.service.AuthService;


@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;


    public AuthController(AuthService authService) {

        this.authService = authService;
    }


    // =========================
    // REGISTER
    // =========================

    @PostMapping("/register")
    public ResponseEntity<String> register(
            @RequestBody RegisterRequest request) {

        String response =
                authService.register(request);

        return ResponseEntity.ok(response);
    }


    // =========================
    // LOGIN
    // =========================

    @PostMapping("/login")
    public ResponseEntity<String> login(
            @RequestBody LoginRequest request) {

        String response =
                authService.login(request);

        return ResponseEntity.ok(response);
    }


    // =========================
    // GET LOGGED-IN USER PROFILE
    // =========================

    @GetMapping("/profile")
    public ResponseEntity<ProfileResponse> getProfile(
            Principal principal) {

        ProfileResponse profile =
                authService.getProfile(
                        principal.getName()
                );

        return ResponseEntity.ok(profile);
    }


    // =========================
    // FORGOT PASSWORD
    // =========================

    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(
            @RequestBody ForgotPasswordRequest request) {

        String response =
                authService.forgotPassword(
                        request.getEmail()
                );

        return ResponseEntity.ok(response);
    }


    // =========================
    // RESET PASSWORD
    // =========================

    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(
            @RequestBody ResetPasswordRequest request) {

        String response =
                authService.resetPassword(
                        request.getToken(),
                        request.getNewPassword()
                );

        return ResponseEntity.ok(response);
    }


    // =========================
    // UPDATE LOGGED-IN USER PROFILE
    // =========================

    @PutMapping("/profile")
    public ResponseEntity<ProfileResponse> updateProfile(
            Principal principal,
            @RequestBody UpdateProfileRequest request) {

        ProfileResponse updatedProfile =
                authService.updateProfile(
                        principal.getName(),
                        request
                );

        return ResponseEntity.ok(updatedProfile);
    }
}