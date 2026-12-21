package com.shop.controller;

import com.shop.dto.AnswerRequest;
import com.shop.dto.QuestionRequest;
import com.shop.entity.Question;
import com.shop.service.QuestionService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    private final QuestionService questionService;

    public QuestionController(QuestionService questionService) {
        this.questionService = questionService;
    }

    @GetMapping("/product/{productId}")
    public List<Question> byProduct(@PathVariable Long productId) {
        return questionService.byProduct(productId);
    }

    @GetMapping("/all")
    public List<Question> all() {
        return questionService.all();
    }

    @PostMapping
    public Question ask(@RequestBody QuestionRequest req, Authentication auth) {
        return questionService.ask(auth.getName(), req);
    }

    @PostMapping("/answer")
    public Question answer(@RequestBody AnswerRequest req) {
        return questionService.answer(req);
    }
}