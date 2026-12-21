package com.shop.service;

import com.shop.dto.AnswerRequest;
import com.shop.dto.QuestionRequest;
import com.shop.entity.Product;
import com.shop.entity.Question;
import com.shop.entity.User;
import com.shop.exception.BadRequestException;
import com.shop.exception.NotFoundException;
import com.shop.repository.ProductRepository;
import com.shop.repository.QuestionRepository;
import com.shop.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class QuestionService {

    private final QuestionRepository questionRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public QuestionService(QuestionRepository questionRepository,
                           ProductRepository productRepository,
                           UserRepository userRepository) {
        this.questionRepository = questionRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    public Question ask(String username, QuestionRequest req) {
        if (req.getQuestionText() == null || req.getQuestionText().isBlank()) {
            throw new BadRequestException("Question text cannot be empty");
        }

        User user = userRepository.findByUsername(username);
        if (user == null) {
            throw new NotFoundException("User not found");
        }

        Product product = productRepository.findById(req.getProductId())
                .orElseThrow(() -> new NotFoundException("Product not found"));

        Question q = new Question();
        q.setUser(user);
        q.setProduct(product);
        q.setQuestionText(req.getQuestionText());
        q.setDate(LocalDateTime.now());

        return questionRepository.save(q);
    }

    public List<Question> byProduct(Long productId) {
        return questionRepository.findByProductId(productId);
    }

    public List<Question> all() {
        return questionRepository.findAll();
    }

    public Question answer(AnswerRequest req) {
        if (req.getAnswerText() == null || req.getAnswerText().isBlank()) {
            throw new BadRequestException("Answer text cannot be empty");
        }

        Question q = questionRepository.findById(req.getQuestionId())
                .orElseThrow(() -> new NotFoundException("Question not found"));

        q.setAnswerText(req.getAnswerText());
        return questionRepository.save(q);
    }
}