package com.weborg.backend.dto;

import com.weborg.backend.model.Pengurus;
import lombok.Data;

@Data
public class PengurusDTO {

    private Long id;
    private String nama;
    private String jabatan;
    private String foto;

    // =========================
    // 🔥 MAPPING
    // =========================
    public static PengurusDTO fromEntity(Pengurus p) {

        PengurusDTO dto = new PengurusDTO();

        dto.setId(p.getId());
        dto.setNama(p.getNama());
        dto.setJabatan(p.getJabatan());
        dto.setFoto(p.getFoto());

        return dto;
    }
}