package com.weborg.backend.repository;

import com.weborg.backend.model.Pengurus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PengurusRepository extends JpaRepository<Pengurus, Long> {

    // 🔥 TAMBAHAN WAJIB (INI YANG ERROR TADI)
    List<Pengurus> findByJabatanAndOrganization_NamaOrganisasiContainingIgnoreCase(
            String jabatan,
            String nama
    );
}