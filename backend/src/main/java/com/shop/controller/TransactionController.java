package com.shop.controller;

import com.shop.dto.BuyRequest;
import com.shop.entity.Transaction;
import com.shop.service.TransactionService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @PostMapping("/buy")
    public Transaction buy(@RequestBody BuyRequest req, Authentication auth) {
        return transactionService.buy(auth.getName(), req);
    }

    @GetMapping("/history")
    public List<Transaction> history(Authentication auth) {
        return transactionService.history(auth.getName());
    }
}