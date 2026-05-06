package com.weborg.backend.repository;

import com.weborg.backend.model.Pendaftaran;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PendaftaranRepository extends JpaRepository<Pendaftaran, Long> {
    
    /**
     * Mengambil semua data pendaftaran dan mengurutkannya berdasarkan 
     * tanggal daftar terbaru (Descending). 
     * Ini sangat berguna untuk fitur notifikasi admin.
     */
    List<Pendaftaran> findAllByOrderByTanggalDaftarDesc();
}