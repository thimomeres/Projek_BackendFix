package com.weborg.backend.controller;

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
    public Object chatbot(@RequestBody ChatRequest req) {

        if (req.getMessage() == null || req.getMessage().isEmpty()) {
            return new ChatResponse("Pesan kosong!");
        }

        String text = req.getMessage().toLowerCase();

        // 🔥 ambil nama organisasi setelah "dari"
        String orgName = null;
        if (text.contains("dari")) {
            orgName = text.split("dari")[1].trim();
        }

        // =====================
        // JABATAN
        // =====================
        if (text.contains("ketua")) {
            return getJabatan("ketua", "Ketua", orgName);
        }

        if (text.contains("wakil")) {
            return getJabatan("wakil", "Wakil", orgName);
        }

        if (text.contains("sekretaris")) {
            return getJabatan("sekretaris", "Sekretaris", orgName);
        }

        if (text.contains("bendahara")) {
            return getJabatan("bendahara", "Bendahara", orgName);
        }

        if (text.contains("advisor")) {
            return getJabatan("advisor", "Advisor", orgName);
        }

        // =====================
        // DESKRIPSI
        // =====================
        if (text.contains("apa itu") || text.contains("deskripsi")) {

            if (orgName == null) {
                return new ChatResponse("Contoh: apa itu BEM");
            }

            Organization org = organizationRepository
                    .findByNamaOrganisasiContainingIgnoreCase(orgName);

            if (org == null) {
                return new ChatResponse("Organisasi tidak ditemukan");
            }

            return new ChatResponse(org.getDeskripsi());
        }

        // =====================
        return new ChatResponse(
                "Saya bisa bantu info organisasi 😊\n" +
                "Contoh:\n- siapa ketua dari BEM\n- siapa bendahara dari UKM Musik"
        );
    }

    // =====================
    private ChatResponse getJabatan(String jabatan, String label, String orgName) {

        if (orgName == null) {
            return new ChatResponse("Contoh: siapa " + label.toLowerCase() + " dari BEM");
        }

        List<Pengurus> list = pengurusRepository
                .findByJabatanAndOrganization_NamaOrganisasiContainingIgnoreCase(jabatan, orgName);

        if (list.isEmpty()) {
            return new ChatResponse(label + " tidak ditemukan");
        }

        Pengurus p = list.get(0);

        return new ChatResponse(
                label + " dari " + p.getOrganization().getNamaOrganisasi() +
                " adalah " + p.getNama()
        );
    }
}