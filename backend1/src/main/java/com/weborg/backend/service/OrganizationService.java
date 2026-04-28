package com.weborg.backend.service;

import com.weborg.backend.dto.OrganizationResponse;
import com.weborg.backend.model.Organization;
import com.weborg.backend.repository.OrganizationRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class OrganizationService {

    private final OrganizationRepository organizationRepository;

    // =========================
    // GET ALL
    // =========================
    public List<OrganizationResponse> getAllOrganizations() {
        return organizationRepository.findAll()
                .stream()
                .map(OrganizationResponse::fromEntity) // 🔥 pakai mapper DTO
                .toList();
    }

    // =========================
    // GET BY ID
    // =========================
    public OrganizationResponse getOrganizationById(Long id) {

        Organization org = organizationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Organization not found"));

        return OrganizationResponse.fromEntity(org);
    }

    // =========================
    // CREATE
    // =========================
    public Organization createOrganization(Organization org) {

        if (org.getNamaOrganisasi() == null || org.getNamaOrganisasi().trim().isEmpty()) {
            throw new RuntimeException("Nama organisasi wajib diisi");
        }

        return organizationRepository.save(org);
    }

    // =========================
    // UPDATE
    // =========================
    public Organization updateOrganization(Long id, Organization updated) {

        Organization org = organizationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Data tidak ditemukan"));

        // 🔥 UPDATE SAFE (tidak overwrite null)
        if (updated.getNamaOrganisasi() != null && !updated.getNamaOrganisasi().isEmpty()) {
            org.setNamaOrganisasi(updated.getNamaOrganisasi());
        }

        if (updated.getFotoOrganisasi() != null && !updated.getFotoOrganisasi().isEmpty()) {
            org.setFotoOrganisasi(updated.getFotoOrganisasi());
        }

        if (updated.getDeskripsi() != null && !updated.getDeskripsi().isEmpty()) {
            org.setDeskripsi(updated.getDeskripsi());
        }

        return organizationRepository.save(org);
    }

    // =========================
    // DELETE
    // =========================
    public void deleteOrganization(Long id) {

        if (!organizationRepository.existsById(id)) {
            throw new RuntimeException("Data tidak ditemukan");
        }

        organizationRepository.deleteById(id);
    }
}
