package com.weborg.backend.service;

import org.springframework.stereotype.Service;

@Service
public class AiService {

    // 🔥 sementara dummy (biar tidak error dulu)
    public String askAI(String prompt) {

        System.out.println("PROMPT KE AI:");
        System.out.println(prompt);

        // 🔥 sementara return manual dulu
        return """
        - UKM IT
          Alasan: Cocok untuk minat teknologi

        - UKM Desain
          Alasan: Cocok untuk minat kreatif

        - BEM
          Alasan: Cocok untuk kepemimpinan
        """;
    }
}