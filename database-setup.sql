-- MySQL Database Setup for ATM Simulation
-- Run these commands in MySQL Workbench or MySQL Command Line

-- Create database
CREATE DATABASE IF NOT EXISTS atm_db;

-- Use the database
USE atm_db;

-- Create accounts table (will be auto-created by Hibernate, but here for reference)
-- CREATE TABLE accounts (
--     id BIGINT AUTO_INCREMENT PRIMARY KEY,
--     account_number VARCHAR(255) NOT NULL UNIQUE,
--     owner_name VARCHAR(255) NOT NULL,
--     pin VARCHAR(255) NOT NULL,
--     balance DOUBLE NOT NULL
-- );

-- Create transaction_record table (will be auto-created by Hibernate, but here for reference)
-- CREATE TABLE transaction_record (
--     id BIGINT AUTO_INCREMENT PRIMARY KEY,
--     type VARCHAR(255),
--     amount DOUBLE NOT NULL,
--     from_account VARCHAR(255),
--     to_account VARCHAR(255),
--     remarks VARCHAR(255),
--     timestamp TIMESTAMP
-- );

-- Insert sample data (optional - the DataSeeder will handle this)
-- INSERT INTO accounts (account_number, owner_name, pin, balance) VALUES
-- ('100001', 'Rizwan Vahora', '1234', 5000.0),
-- ('100002', 'Test User', '4321', 3000.0);

-- Show tables
SHOW TABLES;

-- Show accounts data
SELECT * FROM accounts;

-- Show transaction records
SELECT * FROM transaction_record;
