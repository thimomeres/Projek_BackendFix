package com.weborg.backend.controller;

import com.weborg.backend.dto.ChatRequest;
import com.weborg.backend.dto.ChatResponse;
import com.weborg.backend.model.Organization;
import com.weborg.backend.model.Pengurus;
import com.weborg.backend.repository.OrganizationRepository;
import com.weborg.backend.repository.PengurusRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/chatbot")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ChatbotController {

    private final OrganizationRepository organizationRepository;
    private final PengurusRepository pengurusRepository;

    @PostMapping
    public ChatResponse chatbot(@RequestBody ChatRequest req) {
        if (req.getMessage() == null || req.getMessage().isEmpty()) {
            return new ChatResponse("Pesan kosong!");
        }

        // 1. Normalisasi input: huruf kecil dan hapus tanda baca umum agar tidak mengganggu pencarian database
        String cleanText = req.getMessage().toLowerCase().replaceAll("[?.!]", "").trim();
        
        // 2. Logika pengambilan nama organisasi
        String orgName = null;
        if (cleanText.contains("dari")) {
            // Mengambil teks setelah kata "dari"
            String[] parts = cleanText.split("dari");
            if (parts.length > 1) {
                orgName = parts[1].trim();
            }
        } else {
            // Jika tidak ada kata "dari", ambil kata terakhir sebagai asumsi nama organisasi
            String[] words = cleanText.split("\\s+");
            if (words.length > 1) {
                orgName = words[words.length - 1];
            }
        }

        // 3. Cek Jabatan
        if (cleanText.contains("ketua")) return getJabatan("ketua", "Ketua", orgName);
        if (cleanText.contains("wakil")) return getJabatan("wakil", "Wakil", orgName);
        if (cleanText.contains("sekretaris")) return getJabatan("sekretaris", "Sekretaris", orgName);
        if (cleanText.contains("bendahara")) return getJabatan("bendahara", "Bendahara", orgName);

        // 4. Cek Deskripsi
        if (cleanText.contains("apa itu") || cleanText.contains("deskripsi") || cleanText.contains("tentang")) {
            if (orgName == null) return new ChatResponse("Mau tahu organisasi apa? Contoh: Apa itu BEM?");
            Organization org = organizationRepository.findByNamaOrganisasiContainingIgnoreCase(orgName);
            return (org != null) ? new ChatResponse(org.getDeskripsi()) : new ChatResponse("Organisasi '" + orgName + "' tidak ditemukan.");
        }

        return new ChatResponse("Saya bisa bantu info organisasi 😊\nContoh: siapa ketua dari BEM?");
    }

    private ChatResponse getJabatan(String jabatan, String label, String orgName) {
        if (orgName == null || orgName.isEmpty()) {
            return new ChatResponse("Sebutkan organisasinya juga ya. Contoh: siapa " + label.toLowerCase() + " dari BEM?");
        }
        
        // Menggunakan IgnoreCase untuk jabatan agar lebih aman
        List<Pengurus> list = pengurusRepository.findByJabatanIgnoreCaseAndOrganization_NamaOrganisasiContainingIgnoreCase(jabatan, orgName);
        
        if (list.isEmpty()) {
            return new ChatResponse(label + " untuk organisasi '" + orgName + "' tidak ditemukan.");
        }
        
        Pengurus p = list.get(0);
        return new ChatResponse(label + " dari " + p.getOrganization().getNamaOrganisasi() + " adalah " + p.getNama());
    }
}