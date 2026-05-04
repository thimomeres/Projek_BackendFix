package com.weborg.backend.controller;

import com.weborg.backend.dto.PendaftaranRequest;
import com.weborg.backend.model.Organization;
import com.weborg.backend.model.Pendaftaran;
import com.weborg.backend.repository.OrganizationRepository;
import com.weborg.backend.repository.PendaftaranRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pendaftaran")
@CrossOrigin(origins = "*")
public class PendaftaranController {

    private final PendaftaranRepository pendaftaranRepository;
    private final OrganizationRepository organizationRepository;

    // Constructor Manual (Pengganti @RequiredArgsConstructor jika Lombok error)
    public PendaftaranController(PendaftaranRepository pendaftaranRepository, 
                                 OrganizationRepository organizationRepository) {
        this.pendaftaranRepository = pendaftaranRepository;
        this.organizationRepository = organizationRepository;
    }

    @PostMapping("/submit")
    public ResponseEntity<?> daftarAnggota(@RequestBody PendaftaranRequest req) {
        Organization org = organizationRepository.findById(req.getOrganizationId())
                .orElseThrow(() -> new RuntimeException("Organisasi tidak ditemukan!"));

        Pendaftaran pendaftaran = new Pendaftaran();
        pendaftaran.setOrganization(org);
        pendaftaran.setNamaLengkap(req.getNamaLengkap());
        pendaftaran.setNim(req.getNim());
        pendaftaran.setEmail(req.getEmail());
        pendaftaran.setAlasanJoin(req.getAlasanJoin());

        pendaftaranRepository.save(pendaftaran);

        return ResponseEntity.ok("Selamat! Pendaftaran Anda di " + org.getNamaOrganisasi() + " berhasil dikirim.");
    }
}