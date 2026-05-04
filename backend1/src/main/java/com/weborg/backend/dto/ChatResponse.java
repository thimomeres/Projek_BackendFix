package com.weborg.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO untuk mengirimkan balasan dari Chatbot ke Frontend.
 * Menggunakan Lombok untuk otomatisasi boilerplate code.
 */
@Data // Membuat Getter, Setter, toString, equals, dan hashCode secara otomatis
@AllArgsConstructor // Membuat constructor dengan semua parameter (Penting untuk 'new ChatResponse("pesan")')
@NoArgsConstructor // Membuat constructor kosong (Diperlukan oleh Jackson untuk serialisasi JSON)
public class ChatResponse {
    
    private String reply;

}