# MiniMarket

A simple e-commerce web application built for the Web Design and Programming course project.

## Features

- User registration and login with JWT
- Product listing, search and category filter
- Product detail page with image, description, price and stock
- Buy product (decreases stock) and purchase history
- Questions and answers for products
- Admin panel: add product, update stock, delete product, answer questions

## Technologies

- Frontend: React 18, Vite, Material UI, axios, react-router-dom
- Backend: Java 17, Spring Boot 3, Spring Security (JWT), Spring Data JPA, Maven
- Database: PostgreSQL

## Project Structure

SourceCode/
├── backend/ Spring Boot REST API
├── frontend/ React + Material UI
└── database/ PostgreSQL dump (ecommdb_backup.dump)

## Setup

### Database

1. Create a PostgreSQL database named `ecommdb`.
2. Check `backend/src/main/resources/application.properties` and set your PostgreSQL port, username and password.

Default values used on my machine:
spring.datasource.url=jdbc:postgresql://localhost:5432/ecommdb
spring.datasource.username=postgres
spring.datasource.password=postgres


### Backend

```bash
cd SourceCode/backend
mvn clean spring-boot:run

### Frontend

cd SourceCode/frontend
npm install
npm run dev

### Default Accounts

Admin: admin / admin123

Normal users can be created from the Register page.