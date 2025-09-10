package com.example.atmsim.dto;

import lombok.Data;

@Data
public class DepositRequest {
    private String token;
    private double amount;
}


