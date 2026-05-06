package com.weborg.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.ToString;
import lombok.EqualsAndHashCode;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "organizations")
@Data
@ToString(exclude = {"pengurus", "pendaftaran"}) // Mencegah looping saat cetak log
@EqualsAndHashCode(exclude = {"pengurus", "pendaftaran"}) // Mencegah looping saat komparasi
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

    @Column(nullable = false)
    private Double averageRating = 0.0;

    @Column(nullable = false)
    private Double totalRating = 0.0;  

    @Column(nullable = false)
    private Integer numberOfRatings = 0;

    // RELASI KE PENGURUS
    @OneToMany(
            mappedBy = "organization",
            cascade = CascadeType.ALL,
            orphanRemoval = true,
            fetch = FetchType.LAZY
    )
    @JsonManagedReference
    private List<Pengurus> pengurus;

    // --- TAMBAHAN: RELASI KE PENDAFTARAN ---
    @OneToMany(
            mappedBy = "organization",
            cascade = CascadeType.ALL,
            orphanRemoval = true,
            fetch = FetchType.LAZY
    )
    @JsonIgnore // Diabaikan di JSON organisasi agar tidak terlalu berat datanya
    private List<Pendaftaran> pendaftaran;
}