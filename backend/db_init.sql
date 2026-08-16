-- Database initialization for MotivasiApp
CREATE DATABASE IF NOT EXISTS database_sederhana;
USE database_sederhana;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

-- Sample user matching frontend defaults
INSERT INTO users (email, password) VALUES ('siswa@gmail.com', '123456')
  ON DUPLICATE KEY UPDATE email = email;

-- Run this file with MySQL CLI or via phpMyAdmin / Adminer