package com.shop.service;

import com.shop.dto.ProductRequest;
import com.shop.entity.Product;
import com.shop.exception.BadRequestException;
import com.shop.exception.NotFoundException;
import com.shop.repository.ProductRepository;
import com.shop.repository.QuestionRepository;
import com.shop.repository.TransactionRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

private final ProductRepository productRepository;
private final TransactionRepository transactionRepository;
private final QuestionRepository questionRepository;

public ProductService(ProductRepository productRepository,
                      TransactionRepository transactionRepository,
                      QuestionRepository questionRepository) {
    this.productRepository = productRepository;
    this.transactionRepository = transactionRepository;
    this.questionRepository = questionRepository;
}

    public List<Product> getAll() {
        return productRepository.findAll();
    }

    public Product getById(@NonNull Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Product not found"));
    }

    public Product add(ProductRequest req) {
        if (req.getName() == null || req.getName().isBlank()) {
            throw new BadRequestException("Product name cannot be empty");
        }
        if (req.getPrice() == null || req.getPrice() <= 0) {
            throw new BadRequestException("Price must be a positive number");
        }
        if (req.getStock() == null || req.getStock() < 0) {
            throw new BadRequestException("Stock cannot be negative");
        }

        Product p = new Product();
        p.setName(req.getName());
        p.setDescription(req.getDescription());
        p.setPrice(req.getPrice());
        p.setStock(req.getStock());
        p.setImageUrl(req.getImageUrl());
        return productRepository.save(p);
    }

    public Product updateStock(@NonNull Long id, Integer stock) {
        if (stock == null || stock < 0) {
            throw new BadRequestException("Stock cannot be negative");
        }
        Product p = getById(id);
        p.setStock(stock);
        return productRepository.save(p);
    }
    @Transactional
public void delete(Long id) {
    getById(id);
    transactionRepository.deleteByProductId(id);
    questionRepository.deleteByProductId(id);
    productRepository.deleteById(id);
}
    
}