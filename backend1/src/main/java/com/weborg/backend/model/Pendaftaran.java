package com.weborg.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "pendaftaran")
public class Pendaftaran {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "org_id", nullable = false)
    private Organization organization;

    @Column(name = "nama_lengkap")
    private String namaLengkap;

    private String nim;
    private String email;
    
    @Column(name = "alasan_join", columnDefinition = "TEXT")
    private String alasanJoin;

    private String status = "PENDING"; 

    @Column(name = "tanggal_daftar")
    private LocalDateTime tanggalDaftar = LocalDateTime.now();
}