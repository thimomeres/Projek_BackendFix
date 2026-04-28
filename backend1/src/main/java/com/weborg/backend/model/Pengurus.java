package com.weborg.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonBackReference;

@Entity
@Table(name = "pengurus")
@Data
public class Pengurus {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String jabatan;
    private String nama;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String foto;

    // 🔥 RELASI KE ORGANIZATION
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "org_id", nullable = false)
    @JsonBackReference
    private Organization organization;
}