package com.weborg.backend.service;

import com.weborg.backend.dto.OrganizationResponse;
import com.weborg.backend.model.Organization;
import com.weborg.backend.model.Pengurus;
import com.weborg.backend.repository.OrganizationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class OrganizationService {

    private final OrganizationRepository organizationRepository;

    /**
     * Mengambil semua organisasi dan mengubahnya menjadi list DTO.
     */
    public List<OrganizationResponse> getAllOrganizations() {
        return organizationRepository.findAll()
                .stream()
                .map(OrganizationResponse::fromEntity)
                .toList();
    }

    /**
     * Mengambil detail organisasi berdasarkan ID.
     */
    public OrganizationResponse getOrganizationById(Long id) {
        Organization org = organizationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Organization not found"));
        return OrganizationResponse.fromEntity(org);
    }

    /**
     * Membuat organisasi baru dengan inisialisasi rating default.
     */
    @Transactional
    public Organization createOrganization(Organization org) {
        if (org.getNamaOrganisasi() == null || org.getNamaOrganisasi().trim().isEmpty()) {
            throw new RuntimeException("Nama organisasi wajib diisi");
        }
        
        // Inisialisasi rating awal agar tidak bernilai NULL di database
        org.setAverageRating(0.0);
        org.setTotalRating(0.0);
        org.setNumberOfRatings(0);

        // Menghubungkan relasi pengurus ke organisasi
        if (org.getPengurus() != null) {
            org.getPengurus().forEach(p -> p.setOrganization(org));
        }
        
        return organizationRepository.save(org);
    }

    /**
     * Memperbarui data organisasi dan daftar pengurusnya.
     */
    @Transactional
    public Organization updateOrganization(Long id, Organization updated) {
        Organization org = organizationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Data tidak ditemukan"));

        // Update field utama jika data baru tersedia
        if (updated.getNamaOrganisasi() != null) org.setNamaOrganisasi(updated.getNamaOrganisasi());
        if (updated.getFotoOrganisasi() != null) org.setFotoOrganisasi(updated.getFotoOrganisasi());
        if (updated.getDeskripsi() != null) org.setDeskripsi(updated.getDeskripsi());

        // Update data Pengurus (Clear and Re-add untuk sinkronisasi relasi)
        if (updated.getPengurus() != null) {
            org.getPengurus().clear(); 
            for (Pengurus p : updated.getPengurus()) {
                p.setOrganization(org); 
                org.getPengurus().add(p); 
            }
        }

        return organizationRepository.save(org);
    }

    /**
     * Logika penambahan rating dan kalkulasi rata-rata terbaru.
     */
    @Transactional
    public OrganizationResponse addRating(Long id, Integer newRatingValue) {
        // 1. Cari organisasi berdasarkan ID
        Organization org = organizationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Organisasi tidak ditemukan"));

        // 2. Validasi input rating
        if (newRatingValue < 1 || newRatingValue > 5) {
            throw new RuntimeException("Rating harus antara 1 sampai 5");
        }

        // 3. Ambil data lama dengan pengamanan nilai NULL
        int currentCount = (org.getNumberOfRatings() == null) ? 0 : org.getNumberOfRatings();
        double currentTotal = (org.getTotalRating() == null) ? 0.0 : org.getTotalRating();

        // 4. Hitung akumulasi data baru
        int newCount = currentCount + 1;
        double newTotal = currentTotal + newRatingValue;

        org.setNumberOfRatings(newCount);
        org.setTotalRating(newTotal);

        // 5. Hitung Rata-rata (Casting ke double untuk presisi)
        double newAverage = newTotal / (double) newCount;
        org.setAverageRating(newAverage);

        // 6. Simpan perubahan dan paksa sinkronisasi ke database (flush)
        Organization savedOrg = organizationRepository.saveAndFlush(org);
        
        // 7. Kembalikan Response DTO yang berisi data paling update
        return OrganizationResponse.fromEntity(savedOrg);
    }

    /**
     * Menghapus organisasi berdasarkan ID.
     */
    public void deleteOrganization(Long id) {
        if (!organizationRepository.existsById(id)) {
            throw new RuntimeException("Data tidak ditemukan");
        }
        organizationRepository.deleteById(id);
    }
}