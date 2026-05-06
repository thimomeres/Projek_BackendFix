package com.weborg.backend.controller;

import com.weborg.backend.dto.PendaftaranRequest;
import com.weborg.backend.model.Organization;
import com.weborg.backend.model.Pendaftaran;
import com.weborg.backend.repository.OrganizationRepository;
import com.weborg.backend.repository.PendaftaranRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pendaftaran")
@CrossOrigin(origins = "*")
public class PendaftaranController {

    private final PendaftaranRepository pendaftaranRepository;
    private final OrganizationRepository organizationRepository;

    public PendaftaranController(PendaftaranRepository pendaftaranRepository, 
                                 OrganizationRepository organizationRepository) {
        this.pendaftaranRepository = pendaftaranRepository;
        this.organizationRepository = organizationRepository;
    }

    /**
     * 1. ENDPOINT UNTUK USER (SUBMIT FORM)
     * Data akan masuk ke tabel 'pendaftaran' seperti di gambar phpMyAdmin Anda.
     */
    @PostMapping("/submit")
    public ResponseEntity<?> daftarAnggota(@RequestBody PendaftaranRequest req) {
        try {
            // Mencari organisasi berdasarkan ID yang dikirim dari frontend
            Organization org = organizationRepository.findById(req.getOrganizationId())
                    .orElseThrow(() -> new RuntimeException("Organisasi tidak ditemukan!"));

            // Membuat objek pendaftaran baru
            Pendaftaran pendaftaran = new Pendaftaran();
            pendaftaran.setOrganization(org); // Ini akan mengisi kolom org_id
            pendaftaran.setNamaLengkap(req.getNamaLengkap());
            pendaftaran.setNim(req.getNim());
            pendaftaran.setEmail(req.getEmail());
            pendaftaran.setAlasanJoin(req.getAlasanJoin());
            
            // Status default "PENDING" sudah diatur di entitas, 
            // Tanggal juga otomatis terisi LocalDateTime.now()

            pendaftaranRepository.save(pendaftaran);

            return ResponseEntity.ok("Selamat! Pendaftaran Anda di " + org.getNamaOrganisasi() + " berhasil dikirim.");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    /**
     * 2. ENDPOINT UNTUK ADMIN (AMBIL SEMUA NOTIFIKASI)
     * Mengambil data dari tabel pendaftaran untuk ditampilkan di halaman Admin.
     */
    @GetMapping("/all")
    public ResponseEntity<List<Pendaftaran>> getAllPendaftaran() {
        // Menggunakan method yang kita buat di repository agar yang terbaru muncul di atas
        List<Pendaftaran> list = pendaftaranRepository.findAllByOrderByTanggalDaftarDesc();
        return ResponseEntity.ok(list);
    }
}