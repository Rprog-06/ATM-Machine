package com.example.atmsim.repository;

import com.example.atmsim.entity.TransactionRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TransactionRepository extends JpaRepository<TransactionRecord, Long> {
    List<TransactionRecord> findByFromAccountOrToAccountOrderByTimestampDesc(String fromAccount, String toAccount);
}

