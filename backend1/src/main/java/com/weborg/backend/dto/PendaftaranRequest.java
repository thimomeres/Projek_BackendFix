package com.weborg.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PendaftaranRequest {
    private Long organizationId;
    private String namaLengkap;
    private String nim;
    private String email;
    private String alasanJoin;
}