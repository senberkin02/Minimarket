package com.shop.service;

import com.shop.dto.BuyRequest;
import com.shop.entity.Product;
import com.shop.entity.Transaction;
import com.shop.entity.User;
import com.shop.exception.BadRequestException;
import com.shop.exception.NotFoundException;
import com.shop.repository.ProductRepository;
import com.shop.repository.TransactionRepository;
import com.shop.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public TransactionService(TransactionRepository transactionRepository,
                              ProductRepository productRepository,
                              UserRepository userRepository) {
        this.transactionRepository = transactionRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    public Transaction buy(String username, BuyRequest req) {
        if (req.getQuantity() == null || req.getQuantity() <= 0) {
            throw new BadRequestException("The number must be greater than 0");
        }
        final Long productId = req.getProductId();
        if (productId == null) {
            throw new BadRequestException("Product information is required");
        }

        User user = userRepository.findByUsername(username);
        if (user == null) {
            throw new NotFoundException("User not found");
        }

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new NotFoundException("Product not found"));

        if (product.getStock() < req.getQuantity()) {
            throw new BadRequestException("Insufficient inventory");
        }

        product.setStock(product.getStock() - req.getQuantity());
        productRepository.save(product);

        Transaction tx = new Transaction();
        tx.setUser(user);
        tx.setProduct(product);
        tx.setQuantity(req.getQuantity());
        tx.setTotalPrice(product.getPrice() * req.getQuantity());
        tx.setDate(LocalDateTime.now());

        return transactionRepository.save(tx);
    }

    public List<Transaction> history(String username) {
        User user = userRepository.findByUsername(username);
        if (user == null) {
            throw new NotFoundException("User not found");
        }
        return transactionRepository.findByUserIdOrderByDateDesc(user.getId());
    } 
    } 