package com.example.atmsim.controller;

import com.example.atmsim.dto.AuthRequest;
import com.example.atmsim.dto.AuthResponse;
import com.example.atmsim.dto.RegisterRequest;
import com.example.atmsim.entity.Account;
import com.example.atmsim.service.AuthService;
import com.example.atmsim.service.AccountService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final AccountService accountService;

    public AuthController(AuthService authService, AccountService accountService) {
        this.authService = authService;
        this.accountService = accountService;
    }

    // Endpoint to register a new account
    @PostMapping("/register")
    public ResponseEntity<Account> register(@Valid @RequestBody RegisterRequest req) {
        // Use the AccountService to register a new account
        Account newAccount = accountService.register(
                req.getOwnerName(),
                req.getAccountNumber(),
                req.getPin(),
                req.getInitialDeposit()
        );
        return new ResponseEntity<>(newAccount, HttpStatus.CREATED);
    }

    // Endpoint to login
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest req) {
        // Use the AuthService to authenticate the user
        AuthResponse response = authService.login(req);
        return ResponseEntity.ok(response);
    }
}
