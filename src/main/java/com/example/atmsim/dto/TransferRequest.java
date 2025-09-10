package com.example.atmsim.dto;

import lombok.Data;

@Data
public class TransferRequest {
    private String token;
    private String toAccountNumber;
    private double amount;
}