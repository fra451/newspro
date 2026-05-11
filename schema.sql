-- News Pro Database Schema
-- Run this SQL to create the necessary tables in MySQL

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS news_pro;
USE news_pro;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Articles table
CREATE TABLE IF NOT EXISTS articles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  summary TEXT,
  content TEXT,
  category VARCHAR(100),
  author VARCHAR(255),
  image_url TEXT,
  date_published DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category) REFERENCES categories(name) ON DELETE SET NULL
);

-- Sample categories
INSERT INTO categories (name, slug, description) VALUES
  ('Politics', 'politics', 'Political news and government updates'),
  ('Sports', 'sports', 'Sports news and athletic events'),
  ('Entertainment', 'entertainment', 'Entertainment, movies, music, and celebrity news'),
  ('Technology', 'technology', 'Technology and innovation news'),
  ('Business', 'business', 'Business and finance news'),
  ('Health', 'health', 'Health and wellness news');

-- Indexes for better performance
CREATE INDEX idx_articles_category ON articles(category);
CREATE INDEX idx_articles_date ON articles(date_published);
CREATE INDEX idx_users_email ON users(email);
