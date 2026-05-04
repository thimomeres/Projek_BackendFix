package com.weborg.backend.repository;

import com.weborg.backend.model.Pendaftaran;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PendaftaranRepository extends JpaRepository<Pendaftaran, Long> {
}