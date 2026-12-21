package com.shop;

import com.shop.entity.Product;
import com.shop.entity.User;
import com.shop.repository.ProductRepository;
import com.shop.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class ShopApplication {

    public static void main(String[] args) {
        SpringApplication.run(ShopApplication.class, args);
    }

    @Bean
    CommandLineRunner init(UserRepository userRepository,
                           ProductRepository productRepository,
                           PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.findByUsername("admin") == null) {
                User admin = new User();
                admin.setUsername("admin");
                admin.setPassword(passwordEncoder.encode("admin3452"));
                admin.setRole("ADMIN");
                userRepository.save(admin);
            }

            if (productRepository.count() == 0) {
                addProduct(productRepository, "Valentino Born in Roma Intense",
        "Intense eau de parfum for women with notes of vanilla, jasmine and amber. Long-lasting scent in a signature studded bottle, 100 ml.",
        450.0, 15, "/images/valentino.jpg");
                addProduct(productRepository, "Keyboard", "Mechanical keyboard", 450.0, 20, "/images/keyboard.jpg");
                addProduct(productRepository, "Mouse", "Wireless mouse", 180.0, 30, "/images/mouse.jpg");
                addProduct(productRepository, "Headphones", "Over-ear headphones", 900.0, 10, "/images/headphones.jpg");
                addProduct(productRepository, "Monitor", "24-inch IPS monitor", 3200.0, 15, "/images/monitor.jpg");
                addProduct(productRepository, "USB Hub", "4-port USB 3.0 hub", 220.0, 40, "/images/usb-hub.jpg");
                addProduct(productRepository, "Webcam", "1080p HD webcam", 650.0, 12, "/images/webcam.jpg");
                addProduct(productRepository, "Mouse Pad", "Large gaming mouse pad", 90.0, 50, "/images/mouse-pad.jpg");
                addProduct(productRepository, "Laptop Stand", "Aluminum laptop stand", 350.0, 18, "/images/laptop-stand.jpg");
                addProduct(productRepository, "Desk Lamp", "LED desk lamp with dimmer", 280.0, 25, "/images/desk-lamp.jpg");
            }
        };
    }

    private void addProduct(ProductRepository repo, String name, String description,
                        Double price, Integer stock, String imageUrl) {
    Product p = new Product();
    p.setName(name);
    p.setDescription(description);
    p.setPrice(price);
    p.setStock(stock);
    p.setImageUrl(imageUrl);
    repo.save(p);
}
    }

