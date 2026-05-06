package com.weborg.backend.config;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.*;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.*;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.*;

import java.util.List;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtFilter jwtFilter;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(csrf -> csrf.disable()) // Tetap disable karena kita menggunakan JWT

            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/login", "/api/register").permitAll()
                // Memastikan semua akses ke endpoint organisasi terbuka
                .requestMatchers("/api/organizations/**").permitAll() 
                .requestMatchers("/chatbot").permitAll()
                .requestMatchers("/api/organizations/recommend").permitAll()
                .requestMatchers("/api/pendaftaran/submit").permitAll()
                .requestMatchers("/api/pendaftaran/all").hasAuthority("admin")
                .anyRequest().authenticated()
            )

            // Menambahkan filter JWT sebelum filter otentikasi standar
            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();

        // Izinkan origins dari frontend Anda
        config.setAllowedOrigins(List.of(
            "http://localhost:5173",
            "http://localhost:5174"
        ));

        // Memastikan method POST untuk rating diizinkan
        config.setAllowedMethods(List.of(
            "GET", "POST", "PUT", "DELETE", "OPTIONS"
        ));

        // Menambahkan 'Authorization' ke header jika nanti Anda butuh login untuk rating
        config.setAllowedHeaders(List.of("Authorization", "Cache-Control", "Content-Type"));
        
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return source;
    }
}