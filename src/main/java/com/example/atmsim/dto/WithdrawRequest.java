
package com.example.atmsim.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
@Data
public class WithdrawRequest {
    private String token;
    private double amount;
}



