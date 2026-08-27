package com.employe_management.service;

import java.time.LocalDateTime;
import java.util.Locale;
import java.util.UUID;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.employe_management.dto.LoginRequest;
import com.employe_management.dto.RegisterRequest;
import com.employe_management.dto.ProfileResponse;
import com.employe_management.dto.UpdateProfileRequest;

import com.employe_management.entity.User;
import com.employe_management.entity.PasswordResetToken;

import com.employe_management.repository.UserRepository;
import com.employe_management.repository.PasswordResetTokenRepository;

import com.employe_management.security.JwtService;

@Service
public class AuthService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final JwtService jwtService;

    private final PasswordResetTokenRepository passwordResetTokenRepository;


    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            PasswordResetTokenRepository passwordResetTokenRepository) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.passwordResetTokenRepository =
                passwordResetTokenRepository;
    }


    // =========================
    // REGISTER
    // =========================

    public String register(RegisterRequest request) {

        String email = request.getEmail()
                .trim()
                .toLowerCase(Locale.ROOT);

        if (userRepository.existsByEmail(email)) {

            return "Email already registered";
        }

        User user = new User();

        user.setUsername(
                request.getUsername().trim()
        );

        user.setEmail(email);

        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );

        user.setRole("USER");

        userRepository.save(user);

        return "User registered successfully";
    }


    // =========================
    // LOGIN
    // =========================

    public String login(LoginRequest request) {

        String email = request.getEmail()
                .trim()
                .toLowerCase(Locale.ROOT);

        User user = userRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Invalid email or password"
                        )
                );

        boolean passwordMatches =
                passwordEncoder.matches(
                        request.getPassword(),
                        user.getPassword()
                );

        if (!passwordMatches) {

            throw new RuntimeException(
                    "Invalid email or password"
            );
        }

        return jwtService.generateToken(
                user.getEmail()
        );
    }


    // =========================
    // GET CURRENT USER PROFILE
    // =========================

    public ProfileResponse getProfile(
            String email) {

        String normalizedEmail = email
                .trim()
                .toLowerCase(Locale.ROOT);

        User user = userRepository
                .findByEmail(normalizedEmail)
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found"
                        )
                );

        return new ProfileResponse(
                user.getUsername(),
                user.getEmail(),
                user.getRole()
        );
    }


    // =========================
    // FORGOT PASSWORD
    // =========================

    public String forgotPassword(
            String email) {

        // Validate email

        if (email == null ||
                email.trim().isEmpty()) {

            return "Email address is required";
        }


        // Normalize email

        String normalizedEmail = email
                .trim()
                .toLowerCase(Locale.ROOT);


        // Check whether user exists

        User user = userRepository
                .findByEmail(normalizedEmail)
                .orElse(null);


        if (user == null) {

            return "No account found with this email";
        }


        // Delete previous reset tokens

        passwordResetTokenRepository
                .deleteByEmail(normalizedEmail);


        // Generate secure reset token

        String resetToken = UUID
                .randomUUID()
                .toString();


        // Token expires after 15 minutes

        LocalDateTime expiryTime =
                LocalDateTime.now()
                        .plusMinutes(15);


        // Create token object

        PasswordResetToken passwordResetToken =
                new PasswordResetToken(
                        resetToken,
                        normalizedEmail,
                        expiryTime
                );


        // Save token

        passwordResetTokenRepository.save(
                passwordResetToken
        );


        // TEMPORARY
        // Later we will send this token through email

        System.out.println(
                "================================="
        );

        System.out.println(
                "PASSWORD RESET TOKEN"
        );

        System.out.println(
                "Email: " + normalizedEmail
        );

        System.out.println(
                "Token: " + resetToken
        );

        System.out.println(
                "Expires: " + expiryTime
        );

        System.out.println(
                "================================="
        );


        return "Password reset request generated successfully";
    }


    // =========================
    // RESET PASSWORD
    // =========================

    public String resetPassword(
            String token,
            String newPassword) {

        // Validate token

        if (token == null ||
                token.trim().isEmpty()) {

            return "Reset token is required";
        }


        // Validate password

        if (newPassword == null ||
                newPassword.trim().isEmpty()) {

            return "New password is required";
        }


        // Find reset token

        PasswordResetToken passwordResetToken =
                passwordResetTokenRepository
                        .findByToken(token)
                        .orElse(null);


        // Token does not exist

        if (passwordResetToken == null) {

            return "Invalid password reset token";
        }


        // Check token expiry

        if (passwordResetToken
                .getExpiryTime()
                .isBefore(LocalDateTime.now())) {

            passwordResetTokenRepository.delete(
                    passwordResetToken
            );

            return "Password reset token has expired";
        }


        // Get user email from token

        String email =
                passwordResetToken
                        .getEmail()
                        .trim()
                        .toLowerCase(Locale.ROOT);


        // Find user

        User user = userRepository
                .findByEmail(email)
                .orElse(null);


        if (user == null) {

            return "User not found";
        }


        // Encrypt and update password

        user.setPassword(
                passwordEncoder.encode(
                        newPassword
                )
        );


        // Save updated user

        userRepository.save(user);


        // Delete used token

        passwordResetTokenRepository.delete(
                passwordResetToken
        );


        return "Password reset successfully";
    }


    // =========================
    // UPDATE CURRENT USER PROFILE
    // =========================

    public ProfileResponse updateProfile(
            String currentEmail,
            UpdateProfileRequest request) {

        String normalizedEmail = currentEmail
                .trim()
                .toLowerCase(Locale.ROOT);


        User user = userRepository
                .findByEmail(normalizedEmail)
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found"
                        )
                );


        // UPDATE FULL NAME

        if (request.getName() != null
                && !request.getName()
                        .trim()
                        .isEmpty()) {

            user.setUsername(
                    request.getName().trim()
            );
        }


        // UPDATE ROLE

        if (request.getRole() != null
                && !request.getRole()
                        .trim()
                        .isEmpty()) {

            user.setRole(
                    request.getRole()
                            .trim()
                            .toUpperCase(Locale.ROOT)
            );
        }


        // EMAIL IS PERMANENT
        // Do not update email


        // PASSWORD IS NOT UPDATED HERE
        // Password reset uses reset token


        User updatedUser =
                userRepository.save(user);


        return new ProfileResponse(
                updatedUser.getUsername(),
                updatedUser.getEmail(),
                updatedUser.getRole()
        );
    }
}