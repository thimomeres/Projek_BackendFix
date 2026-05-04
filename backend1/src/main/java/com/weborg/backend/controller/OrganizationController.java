package com.weborg.backend.controller;

import com.weborg.backend.dto.OrganizationResponse;
import com.weborg.backend.dto.RatingRequest;
import com.weborg.backend.model.Organization;
import com.weborg.backend.service.OrganizationService;
import com.weborg.backend.service.GeminiService;
import com.weborg.backend.repository.OrganizationRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/organizations")
@RequiredArgsConstructor
/**
 * Mengizinkan akses dari origin React. 
 * allowCredentials = "true" penting jika kamu menggunakan JWT/Session di masa depan.
 */
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"}, allowCredentials = "true")
public class OrganizationController {

    private final OrganizationService organizationService;
    private final OrganizationRepository organizationRepository;
    private final GeminiService geminiService;

    // =========================
    // GET ALL
    // =========================
    @GetMapping
    public ResponseEntity<List<OrganizationResponse>> getAllOrganizations() {
        return ResponseEntity.ok(organizationService.getAllOrganizations());
    }

    // =========================
    // GET BY ID
    // =========================
    @GetMapping("/{id}")
    public ResponseEntity<?> getOrganizationById(@PathVariable Long id) {
        try {
            OrganizationResponse org = organizationService.getOrganizationById(id);
            return ResponseEntity.ok(org);
        } catch (Exception e) {
            return ResponseEntity.status(404).body("Data tidak ditemukan");
        }
    }

    // =========================
    // CREATE
    // =========================
    @PostMapping
    public ResponseEntity<?> createOrganization(@RequestBody Organization org) {

        if (org.getNamaOrganisasi() == null || org.getNamaOrganisasi().isEmpty()) {
            return ResponseEntity.badRequest().body("Nama organisasi wajib diisi");
        }

        try {
            Organization saved = organizationService.createOrganization(org);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Gagal menyimpan data: " + e.getMessage());
        }
    }

    // =========================
    // UPDATE
    // =========================
    @PutMapping("/{id}")
    public ResponseEntity<?> updateOrganization(
            @PathVariable Long id,
            @RequestBody Organization org) {

        try {
            /** 
             * Update sekarang memproses data Organisasi sekaligus List Pengurus 
             * yang dikirim dari Frontend.
             */
            Organization updated = organizationService.updateOrganization(id, org);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            // Error jika ID tidak ditemukan (message dari Service)
            return ResponseEntity.status(404).body(e.getMessage());
        } catch (Exception e) {
            // Error jika payload terlalu besar atau kendala database lainnya
            return ResponseEntity.internalServerError().body("Gagal mengupdate data: " + e.getMessage());
        }
    }

    // =========================
    // DELETE
    // =========================
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteOrganization(@PathVariable Long id) {
        try {
            organizationService.deleteOrganization(id);
            return ResponseEntity.ok("Deleted");
        } catch (Exception e) {
            return ResponseEntity.status(404).body("Data tidak ditemukan");
        }
    }

    // ===================================
    // 🔥 GIVE RATING (ENDPOINT BARU)
    // ===================================
    @PostMapping("/{id}/rate")
    public ResponseEntity<?> giveRating(
            @PathVariable Long id, 
            @RequestBody RatingRequest request) {
        try {
            // Memanggil logic perhitungan di OrganizationService
            OrganizationResponse updatedOrg = organizationService.addRating(id, request.getRating());
            return ResponseEntity.ok(updatedOrg);
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Gagal memproses rating: " + e.getMessage());
        }
    }

    // =========================
    // 🔥 AI RECOMMENDATION
    // =========================
    @PostMapping("/recommend")
    public ResponseEntity<?> recommend(@RequestBody Map<String, String> req) {

        String interest = req.get("interest");

        if (interest == null || interest.isEmpty()) {
            return ResponseEntity.badRequest().body("Minat harus diisi");
        }

        List<Organization> orgs = organizationRepository.findAll();

        StringBuilder data = new StringBuilder();
        data.append("Daftar Organisasi Kampus:\n\n");

        for (Organization o : orgs) {
            data.append("- ")
                .append(o.getNamaOrganisasi())
                .append("\n  Deskripsi: ")
                .append(o.getDeskripsi() != null ? o.getDeskripsi() : "Tidak ada deskripsi")
                .append("\n\n");
        }

        String prompt = """
        Berikut adalah daftar organisasi kampus:

        %s

        Seorang mahasiswa memiliki minat pada: %s

        Berdasarkan minat tersebut, berikan rekomendasi maksimal 3 organisasi yang paling cocok.
        
        Format jawaban:
        - Nama Organisasi
          Alasan: (alasan singkat mengapa cocok)

        - Nama Organisasi
          Alasan: (alasan singkat mengapa cocok)

        - Nama Organisasi
          Alasan: (alasan singkat mengapa cocok)
        """.formatted(data.toString(), interest);

        String aiResponse = geminiService.askGemini(prompt);
        
        // 🔥 FALLBACK KE DUMMY DATA JIKA QUOTA HABIS
        if (aiResponse == null || aiResponse.isEmpty()) {
            System.out.println("⚠️ Using fallback dummy data");
            aiResponse = getDummyRecommendation(interest, orgs);
        }

        Map<String, Object> res = new HashMap<>();
        res.put("status", "SUCCESS");
        res.put("result", aiResponse);
        res.put("interest", interest);

        return ResponseEntity.ok(res);
    }

    // 🔥 DUMMY DATA FALLBACK
    private String getDummyRecommendation(String interest, List<Organization> orgs) {
        Map<String, String> dummyData = new HashMap<>();
        
        dummyData.put("teknologi", 
            "- Programming Club\n  Alasan: Sempurna untuk mengembangkan skill coding.\n\n" +
            "- Robotics Club\n  Alasan: Praktik langsung dalam membangun robot.\n\n" +
            "- AI & Machine Learning Society\n  Alasan: Pelajari AI terbaru dan aplikasinya.");
        
        dummyData.put("seni",
            "- Art & Design Club\n  Alasan: Ekspresikan kreativitas dan pelajari teknik seni.\n\n" +
            "- Music Society\n  Alasan: Kembangkan bakat musik dan berkolaborasi.\n\n" +
            "- Photography Club\n  Alasan: Belajar fotografi profesional.");
        
        dummyData.put("olahraga",
            "- Basketball Club\n  Alasan: Olahraga tim yang membangun kebersamaan.\n\n" +
            "- Badminton Club\n  Alasan: Meningkatkan kesehatan dan keterampilan.\n\n" +
            "- Running Club\n  Alasan: Bangun gaya hidup sehat.");
        
        dummyData.put("sosial",
            "- Community Service Club\n  Alasan: Berkontribusi untuk masyarakat.\n\n" +
            "- Volunteer Network\n  Alasan: Berbagi kebaikan dan membuat dampak positif.\n\n" +
            "- Social Advocacy Group\n  Alasan: Suarakan perubahan sosial yang positif.");
        
        dummyData.put("bisnis",
            "- Entrepreneurship Club\n  Alasan: Kembangkan ide bisnis dan strategi startup.\n\n" +
            "- Business & Economics Society\n  Alasan: Dalami ilmu ekonomi dan manajemen.\n\n" +
            "- Investment Club\n  Alasan: Pelajari dunia investasi.");

        // Return dummy data jika ada, atau rekomendasi default
        return dummyData.getOrDefault(interest.toLowerCase(),
            "- " + (orgs.size() > 0 ? orgs.get(0).getNamaOrganisasi() : "Organisasi") + 
            "\n  Alasan: Organisasi yang relevan dengan minat Anda.\n\n" +
            "- Organisasi Lainnya\n  Alasan: Bergabunglah dengan komunitas yang tepat untuk pengembangan diri.");
    }
}