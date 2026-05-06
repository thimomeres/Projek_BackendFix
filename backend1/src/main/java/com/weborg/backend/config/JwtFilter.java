package com.weborg.backend.config;

import com.weborg.backend.utils.JwtUtil;
import io.jsonwebtoken.Claims;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.List;

@Component
public class JwtFilter extends GenericFilter {

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest req = (HttpServletRequest) request;
        String authHeader = req.getHeader("Authorization");

        // 1. Cek apakah header Authorization ada dan menggunakan format Bearer
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);

            try {
                // 2. Validasi token dan ambil claims
                Claims claims = JwtUtil.validateToken(token);
                String username = claims.getSubject();
                
                // 3. Ambil role dari claim "role" yang dibuat di JwtUtil
                String role = claims.get("role", String.class);

                if (username != null && role != null) {
                    // 4. Daftarkan role sebagai Authority. 
                    // Jika di database "admin", maka SimpleGrantedAuthority akan berisi "admin"
                    SimpleGrantedAuthority authority = new SimpleGrantedAuthority(role);

                    // 5. Set Authentication ke Spring Security dengan Authority yang benar
                    UsernamePasswordAuthenticationToken auth =
                            new UsernamePasswordAuthenticationToken(
                                    username, 
                                    null, 
                                    List.of(authority) // List otoritas tidak boleh kosong lagi
                            );

                    SecurityContextHolder.getContext().setAuthentication(auth);
                }

            } catch (Exception e) {
                // Log jika token tidak valid (expired atau salah key)
                System.out.println("JWT INVALID: " + e.getMessage());
            }
        }

        // Lanjutkan filter ke filter berikutnya dalam chain
        chain.doFilter(request, response);
    }
}