package com.weborg.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "users")
@Data
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    private String role;

    // 🔥 TAMBAHAN WAJIB
    @Column(nullable = false)
    private String nim;

    @Column(nullable = false)
    private String interest;
}