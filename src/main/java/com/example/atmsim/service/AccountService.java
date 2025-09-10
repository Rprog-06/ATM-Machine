package com.example.atmsim.service;

import com.example.atmsim.entity.Account;
import com.example.atmsim.entity.TransactionRecord;
import com.example.atmsim.exception.ApiException;
import com.example.atmsim.repository.AccountRepository;
import com.example.atmsim.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AccountService {

    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;

    public AccountService(AccountRepository accountRepository, TransactionRepository transactionRepository) {
        this.accountRepository = accountRepository;
        this.transactionRepository = transactionRepository;
    }

    public Account register(String ownerName, String accountNumber, String pin, Double initialDeposit) {
        if (accountRepository.existsByAccountNumber(accountNumber)) {
            throw new ApiException("Account number already exists");
        }
        if (initialDeposit == null) initialDeposit = 0.0;
        Account account = Account.builder()
                .ownerName(ownerName)
                .accountNumber(accountNumber)
                .pin(pin)
                .balance(initialDeposit)
                .build();
        Account saved = accountRepository.save(account);

        if (initialDeposit > 0) {
            TransactionRecord tr = TransactionRecord.builder()
                    .fromAccount(null)
                    .toAccount(accountNumber)
                    .amount(initialDeposit)
                    .type("DEPOSIT")
                    .timestamp(LocalDateTime.now())
                    .remarks("Initial deposit")
                    .build();
            transactionRepository.save(tr);
        }

        return saved;
    }

    public Double getBalance(String accountNumber) {
        Account acc = accountRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new ApiException("Account not found"));
        return acc.getBalance();
    }

    @Transactional
    public Double deposit(String accountNumber, Double amount) {
        if (amount <= 0) throw new ApiException("Amount must be positive");
        Account acc = accountRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new ApiException("Account not found"));
        acc.setBalance(acc.getBalance() + amount);
        accountRepository.save(acc);

        TransactionRecord tr = TransactionRecord.builder()
                .fromAccount(null)
                .toAccount(accountNumber)
                .amount(amount)
                .type("DEPOSIT")
                .timestamp(LocalDateTime.now())
                .remarks("Deposit via API")
                .build();
        transactionRepository.save(tr);
        return acc.getBalance();
    }

    @Transactional
    public Double withdraw(String accountNumber, Double amount) {
        if (amount <= 0) throw new ApiException("Amount must be positive");
        Account acc = accountRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new ApiException("Account not found"));
        if (acc.getBalance() < amount) throw new ApiException("Insufficient funds");
        acc.setBalance(acc.getBalance() - amount);
        accountRepository.save(acc);

        TransactionRecord tr = TransactionRecord.builder()
                .fromAccount(accountNumber)
                .toAccount(null)
                .amount(amount)
                .type("WITHDRAW")
                .timestamp(LocalDateTime.now())
                .remarks("Withdraw via API")
                .build();
        transactionRepository.save(tr);
        return acc.getBalance();
    }

    @Transactional
    public Double transfer(String fromAccount, String toAccount, Double amount) {
        if (fromAccount.equals(toAccount)) throw new ApiException("Cannot transfer to same account");
        if (amount <= 0) throw new ApiException("Amount must be positive");

        Account src = accountRepository.findByAccountNumber(fromAccount)
                .orElseThrow(() -> new ApiException("Source account not found"));
        Account dest = accountRepository.findByAccountNumber(toAccount)
                .orElseThrow(() -> new ApiException("Destination account not found"));

        if (src.getBalance() < amount) throw new ApiException("Insufficient funds in source account");

        src.setBalance(src.getBalance() - amount);
        dest.setBalance(dest.getBalance() + amount);

        accountRepository.save(src);
        accountRepository.save(dest);

        TransactionRecord tr = TransactionRecord.builder()
                .fromAccount(fromAccount)
                .toAccount(toAccount)
                .amount(amount)
                .type("TRANSFER")
                .timestamp(LocalDateTime.now())
                .remarks("Transfer via API")
                .build();
        transactionRepository.save(tr);

        return src.getBalance();
    }

    public List<TransactionRecord> getTransactions(String accountNumber) {
        return transactionRepository.findByFromAccountOrToAccountOrderByTimestampDesc(accountNumber, accountNumber);
    }
}

