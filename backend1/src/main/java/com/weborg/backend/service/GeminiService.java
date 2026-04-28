package com.weborg.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;

import java.util.*;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    private final RestTemplate restTemplate = new RestTemplate();

    public String askGemini(String prompt) {
        try {
            System.out.println("🔄 Calling Gemini API...");
            System.out.println("Using model: gemini-2.0-flash");

            String url = "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash:generateContent?key=" + apiKey;

            Map<String, Object> body = Map.of(
                "contents", List.of(
                    Map.of(
                        "parts", List.of(
                            Map.of("text", prompt)
                        )
                    )
                )
            );

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

            ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);

            System.out.println("✅ STATUS: " + response.getStatusCode());

            Map resBody = response.getBody();

            if (resBody == null) {
                return "❌ AI tidak merespon";
            }

            List candidates = (List) resBody.get("candidates");

            if (candidates == null || candidates.isEmpty()) {
                return "❌ Tidak ada hasil dari AI";
            }

            Map first = (Map) candidates.get(0);
            Map content = (Map) first.get("content");
            List parts = (List) content.get("parts");

            if (parts == null || parts.isEmpty()) {
                return "❌ AI tidak memberikan jawaban";
            }

            Map part = (Map) parts.get(0);
            String result = part.get("text").toString();

            System.out.println("✅ Response: " + result.substring(0, Math.min(100, result.length())) + "...");

            return result;

        } catch (Exception e) {
            String errorMsg = e.getMessage();
            
            // 🔥 JIKA QUOTA HABIS, RETURN NULL UNTUK FALLBACK KE DUMMY
            if (errorMsg != null && errorMsg.contains("429")) {
                System.out.println("⚠️ QUOTA HABIS - Using dummy data fallback");
                return null; // Signal untuk fallback
            }
            
            System.out.println("❌ ERROR: " + errorMsg);
            e.printStackTrace();
            return "ERROR GEMINI: " + errorMsg;
        }
    }
}
