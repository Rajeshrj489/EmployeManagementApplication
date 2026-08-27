package com.employe_management.security;

import java.io.IOException;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;

    private final UserDetailsService userDetailsService;


    public JwtAuthenticationFilter(
            JwtService jwtService,
            UserDetailsService userDetailsService) {

        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }


    // ==========================================
    // SKIP JWT FILTER FOR PUBLIC AUTH ENDPOINTS
    // ==========================================
    @Override
    protected boolean shouldNotFilter(
            HttpServletRequest request) {

        String path = request.getServletPath();

        return path.equals("/api/auth/login")
                || path.equals("/api/auth/register")
                || path.equals("/api/auth/forgot-password")
                || path.equals("/api/auth/reset-password");
    }


    // ==========================================
    // JWT FILTER
    // ==========================================
    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {


        System.out.println(
                "========== JWT FILTER =========="
        );

        System.out.println(
                "Request: " + request.getRequestURI()
        );


        String authHeader =
                request.getHeader("Authorization");


        // No token -> continue without authentication
        if (authHeader == null
                || !authHeader.startsWith("Bearer ")) {

            filterChain.doFilter(
                    request,
                    response
            );

            return;
        }


        try {

            String token =
                    authHeader.substring(7);


            String email =
                    jwtService.extractEmail(token);


            if (email != null
                    && SecurityContextHolder
                    .getContext()
                    .getAuthentication() == null) {


                UserDetails userDetails =
                        userDetailsService
                                .loadUserByUsername(email);


                boolean isValid =
                        jwtService.isTokenValid(
                                token,
                                userDetails.getUsername()
                        );


                if (isValid) {

                    UsernamePasswordAuthenticationToken
                            authenticationToken =
                            new UsernamePasswordAuthenticationToken(
                                    userDetails,
                                    null,
                                    userDetails.getAuthorities()
                            );


                    authenticationToken.setDetails(
                            new WebAuthenticationDetailsSource()
                                    .buildDetails(request)
                    );


                    SecurityContextHolder
                            .getContext()
                            .setAuthentication(
                                    authenticationToken
                            );


                    System.out.println(
                            "JWT authentication successful"
                    );
                }
            }

        } catch (Exception e) {

            System.out.println(
                    "JWT authentication error: "
                            + e.getMessage()
            );
        }


        filterChain.doFilter(
                request,
                response
        );
    }
}