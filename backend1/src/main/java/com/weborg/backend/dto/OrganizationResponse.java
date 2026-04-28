package com.weborg.backend.dto;

import com.weborg.backend.model.Organization;
import com.weborg.backend.model.Pengurus;

import lombok.Data;

import java.util.List;
import java.util.stream.Collectors;

@Data
public class OrganizationResponse {

    private Long id;
    private String name;
    private String image;
    private String description;

    private List<PengurusDTO> pengurus;

    // =========================
    // 🔥 STATIC MAPPING METHOD
    // =========================
    public static OrganizationResponse fromEntity(Organization org) {

        OrganizationResponse res = new OrganizationResponse();

        // BASIC FIELD
        res.setId(org.getId());
        res.setName(org.getNamaOrganisasi());
        res.setImage(org.getFotoOrganisasi());
        res.setDescription(org.getDeskripsi());

        // RELATION: PENGURUS
        if (org.getPengurus() != null) {
            List<PengurusDTO> pengurusList = org.getPengurus()
                    .stream()
                    .map(PengurusDTO::fromEntity)
                    .collect(Collectors.toList());

            res.setPengurus(pengurusList);
        }

        return res;
    }
}