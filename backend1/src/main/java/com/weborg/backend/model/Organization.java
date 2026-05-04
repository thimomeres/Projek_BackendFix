package com.weborg.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonManagedReference;

@Entity
@Table(name = "organizations")
@Data
public class Organization {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String namaOrganisasi;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String fotoOrganisasi;

    @Column(columnDefinition = "TEXT")
    private String deskripsi;

    // --- FIELD BARU UNTUK RATING ---
    
    @Column(nullable = false)
    private Double averageRating = 0.0; // Nilai rata-rata yang ditampilkan di UI

    @Column(nullable = false)
    private Double totalRating = 0.0;   // Akumulasi total nilai (misal: 5 + 4 + 5)

    @Column(nullable = false)
    private Integer numberOfRatings = 0; // Jumlah orang yang sudah memberi rating

    // 🔥 RELASI KE PENGURUS
    @OneToMany(
            mappedBy = "organization",
            cascade = CascadeType.ALL,
            orphanRemoval = true,
            fetch = FetchType.LAZY
    )
    @JsonManagedReference
    private List<Pengurus> pengurus;
    
    // Anda juga bisa menambahkan relasi ke FotoKegiatan jika ada di file terpisah
    // @ElementCollection
    // private List<String> fotoKegiatan;
}