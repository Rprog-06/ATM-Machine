package com.example.atmsim.config;

import com.example.atmsim.entity.Account;
import com.example.atmsim.repository.AccountRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final AccountRepository accountRepository;

    public DataSeeder(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (accountRepository.count() == 0) {
            Account a1 = Account.builder()
                    .accountNumber("100001")
                    .ownerName("Rizwan Vahora")
                    .pin("1234")
                    .balance(5000.0)
                    .build();

            Account a2 = Account.builder()
                    .accountNumber("100002")
                    .ownerName("Test User")
                    .pin("4321")
                    .balance(3000.0)
                    .build();

            accountRepository.save(a1);
            accountRepository.save(a2);

            System.out.println("Seeded sample accounts: 100001 (pin 1234), 100002 (pin 4321)");
        }
    }
}

