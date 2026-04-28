package com.weborg.backend.repository;

import com.weborg.backend.model.Organization;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrganizationRepository extends JpaRepository<Organization, Long> {

    Organization findByNamaOrganisasiContainingIgnoreCase(String name);
}