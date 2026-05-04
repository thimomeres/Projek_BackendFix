package com.weborg.backend.repository;

import com.weborg.backend.model.Pengurus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PengurusRepository extends JpaRepository<Pengurus, Long> {

    /**
     * Update: Menambahkan IgnoreCase pada Jabatan.
     * Sekarang pencarian jabatan (Ketua/ketua) dan nama organisasi (BEM/bem)
     * sama-sama tidak akan sensitif terhadap huruf besar/kecil.
     */
    List<Pengurus> findByJabatanIgnoreCaseAndOrganization_NamaOrganisasiContainingIgnoreCase(
            String jabatan,
            String namaOrganisasi
    );
}