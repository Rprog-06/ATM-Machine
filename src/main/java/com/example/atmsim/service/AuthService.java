package com.example.atmsim.service;

import com.example.atmsim.dto.AuthRequest;
import com.example.atmsim.dto.AuthResponse;
import com.example.atmsim.entity.Account;
import com.example.atmsim.exception.ApiException;
import com.example.atmsim.repository.AccountRepository;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class AuthService {

    private final AccountRepository accountRepository;
    // In-memory token store: token -> accountNumber
    private final Map<String, String> tokens = new ConcurrentHashMap<>();

    public AuthService(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    public AuthResponse login(AuthRequest req) {
        Optional<Account> opt = accountRepository.findByAccountNumber(req.getAccountNumber());
        if (opt.isEmpty()) throw new ApiException("Account not found");
        Account acc = opt.get();
        if (!acc.getPin().equals(req.getPin())) {
            throw new ApiException("Invalid PIN");
        }
        String token = UUID.randomUUID().toString();
        tokens.put(token, acc.getAccountNumber());
        return new AuthResponse(token, "login successful");
    }

    public String getAccountNumberByToken(String token) {
        String acc = tokens.get(token);
        if (acc == null) throw new ApiException("Invalid or expired token");
        return acc;
    }

    // For tests/dev: clear tokens
    public void logout(String token) {
        tokens.remove(token);
    }
}
