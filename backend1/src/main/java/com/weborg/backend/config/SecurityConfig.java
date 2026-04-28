package com.weborg.backend.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

import java.util.List;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            // 🔥 AKTIFKAN CORS
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))

            // 🔥 MATIKAN CSRF (untuk API)
            .csrf(csrf -> csrf.disable())

            // 🔥 IZINKAN SEMUA (sementara)
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/login").permitAll()
                .requestMatchers("/api/**").permitAll()
                .anyRequest().permitAll()
            );

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();

        // 🔥 HARUS SPESIFIK (JANGAN "*")
        config.setAllowedOrigins(List.of(
            "http://localhost:5173",
            "http://localhost:5174"
        ));

        // 🔥 METHOD YANG DIIZINKAN
        config.setAllowedMethods(List.of(
            "GET", "POST", "PUT", "DELETE", "OPTIONS"
        ));

        // 🔥 HEADER
        config.setAllowedHeaders(List.of("*"));

        // 🔥 IZINKAN COOKIE / AUTH
        config.setAllowCredentials(true);

        // 🔥 APPLY KE SEMUA ENDPOINT
        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", config);

        return source;
    }
}