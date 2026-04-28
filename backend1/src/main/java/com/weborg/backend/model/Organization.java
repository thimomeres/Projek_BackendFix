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

    // 🔥 RELASI KE PENGURUS
    @OneToMany(
            mappedBy = "organization",
            cascade = CascadeType.ALL,
            orphanRemoval = true,
            fetch = FetchType.LAZY
    )
    @JsonManagedReference
    private List<Pengurus> pengurus;
}