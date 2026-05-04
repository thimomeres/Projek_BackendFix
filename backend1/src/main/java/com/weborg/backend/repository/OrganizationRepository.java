package com.weborg.backend.repository;

import com.weborg.backend.model.Organization;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrganizationRepository extends JpaRepository<Organization, Long> {
    
    // Fungsi pencarian yang sudah Anda buat sebelumnya tetap dipertahankan
    Organization findByNamaOrganisasiContainingIgnoreCase(String namaOrganisasi);
    
    // Tidak perlu menambahkan fungsi khusus untuk rating di sini, 
    // karena logika perhitungan akan dilakukan di Service dan disimpan menggunakan .save()
}