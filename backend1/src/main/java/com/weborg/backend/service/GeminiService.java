package com.weborg.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;

import java.util.*;

@Service
public class GeminiService {

    // 🔥 Lebih jelas kalau pakai nama groq
    @Value("${groq.api.key}")
    private String apiKey;

    private final RestTemplate restTemplate = new RestTemplate();

    public String askGemini(String prompt) {
        try {
            System.out.println("🔄 Calling Groq API...");

            String url = "https://api.groq.com/openai/v1/chat/completions";

            // ✅ MODEL SUDAH DIGANTI
            Map<String, Object> body = Map.of(
                "model", "llama-3.1-8b-instant",
                "messages", List.of(
                    Map.of(
                        "role", "user",
                        "content", prompt
                    )
                )
            );

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(apiKey); // 🔥 WAJIB

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

            ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);

            System.out.println("✅ STATUS: " + response.getStatusCode());

            Map resBody = response.getBody();

            if (resBody == null) {
                return "❌ AI tidak merespon";
            }

            List choices = (List) resBody.get("choices");

            if (choices == null || choices.isEmpty()) {
                return "❌ Tidak ada hasil dari AI";
            }

            Map first = (Map) choices.get(0);
            Map message = (Map) first.get("message");

            String result = message.get("content").toString();

            System.out.println("✅ Response: " + result.substring(0, Math.min(100, result.length())) + "...");

            return result;

        } catch (Exception e) {
            String errorMsg = e.getMessage();

            if (errorMsg != null && errorMsg.contains("429")) {
                System.out.println("⚠️ QUOTA HABIS - Using dummy data fallback");
                return null;
            }

            System.out.println("❌ ERROR: " + errorMsg);
            e.printStackTrace();
            return "ERROR AI: " + errorMsg;
        }
    }
}