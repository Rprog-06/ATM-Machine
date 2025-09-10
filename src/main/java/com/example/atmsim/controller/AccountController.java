package com.example.atmsim.controller;

import com.example.atmsim.dto.*;
import com.example.atmsim.entity.TransactionRecord;
import com.example.atmsim.service.AccountService;
import com.example.atmsim.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/account")
public class AccountController {

    private final AuthService authService;
    private final AccountService accountService;

    public AccountController(AuthService authService, AccountService accountService) {
        this.authService = authService;
        this.accountService = accountService;
    }

    @GetMapping("/balance")
    public ResponseEntity<?> balance(@RequestParam String token) {
        String accNum = authService.getAccountNumberByToken(token);
        Double bal = accountService.getBalance(accNum);
        return ResponseEntity.ok(Map.of("accountNumber", accNum, "balance", bal));
    }

    @PostMapping("/deposit")
    public ResponseEntity<?> deposit(@Valid @RequestBody DepositRequest req) {
        String accNum = authService.getAccountNumberByToken(req.getToken());
        Double bal = accountService.deposit(accNum, req.getAmount());
        return ResponseEntity.ok(Map.of("accountNumber", accNum, "balance", bal));
    }

    @PostMapping("/withdraw")
    public ResponseEntity<?> withdraw(@Valid @RequestBody WithdrawRequest req) {
        String accNum = authService.getAccountNumberByToken(req.getToken());
        Double bal = accountService.withdraw(accNum, req.getAmount());
        return ResponseEntity.ok(Map.of("accountNumber", accNum, "balance", bal));
    }

    @PostMapping("/transfer")
    public ResponseEntity<?> transfer(@Valid @RequestBody TransferRequest req) {
        String fromAcc = authService.getAccountNumberByToken(req.getToken());
        Double bal = accountService.transfer(fromAcc, req.getToAccountNumber(), req.getAmount());
        return ResponseEntity.ok(Map.of("fromAccount", fromAcc, "balance", bal));
    }

    @GetMapping("/transactions")
    public ResponseEntity<List<TransactionRecord>> transactions(@RequestParam String token) {
        String accNum = authService.getAccountNumberByToken(token);
        List<TransactionRecord> list = accountService.getTransactions(accNum);
        return ResponseEntity.ok(list);
    }
}
