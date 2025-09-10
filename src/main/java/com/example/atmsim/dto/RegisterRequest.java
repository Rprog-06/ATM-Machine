package com.example.atmsim.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class RegisterRequest {

    @NotBlank
    private String ownerName;

    @NotBlank
    private String accountNumber;

    @NotBlank
    private String pin;

    @Min(0)
    private double initialDeposit;
}
