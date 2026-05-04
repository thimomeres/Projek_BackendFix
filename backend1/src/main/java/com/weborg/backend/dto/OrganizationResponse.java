package com.weborg.backend.dto;

import com.weborg.backend.model.Organization;
import com.weborg.backend.model.Pengurus;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class OrganizationResponse {
    private Long id;
    private String namaOrganisasi;
    private String fotoOrganisasi;
    private String deskripsi;
    private List<Pengurus> pengurus;
    
    private Double averageRating;
    private Integer numberOfRatings;
    // 🔥 UBAH DARI Integer KE Double AGAR SESUAI DENGAN ENTITY
    private Double totalRating; 

    public static OrganizationResponse fromEntity(Organization org) {
        return OrganizationResponse.builder()
                .id(org.getId())
                .namaOrganisasi(org.getNamaOrganisasi())
                .fotoOrganisasi(org.getFotoOrganisasi())
                .deskripsi(org.getDeskripsi())
                .pengurus(org.getPengurus())
                .averageRating(org.getAverageRating())
                .numberOfRatings(org.getNumberOfRatings())
                // Sekarang pemetaan ini tidak akan error lagi
                .totalRating(org.getTotalRating()) 
                .build();
    }
}