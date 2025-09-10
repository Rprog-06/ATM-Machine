package com.example.atmsim.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AuthRequest {
    @NotBlank
    private String accountNumber;

    @NotBlank
    private String pin;
}

