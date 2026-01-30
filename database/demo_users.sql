-- Demo Users for HealthBridge
-- Password for all users: "password"

USE healthbridge_db;

-- Clear existing data
DELETE FROM prescriptions;
DELETE FROM medical_records;
DELETE FROM appointments;
DELETE FROM users;

-- Admin User
INSERT INTO users (name, email, password, role) VALUES 
('Admin User', 'admin@healthbridge.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ROLE_ADMIN');

-- Doctors
INSERT INTO users (name, email, password, role, specialization) VALUES 
('Dr. Sarah Johnson', 'sarah@healthbridge.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ROLE_DOCTOR', 'Cardiology'),
('Dr. Michael Chen', 'michael@healthbridge.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ROLE_DOCTOR', 'Neurology'),
('Dr. Emily Davis', 'emily@healthbridge.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ROLE_DOCTOR', 'Pediatrics'),
('Dr. Robert Wilson', 'robert@healthbridge.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ROLE_DOCTOR', 'Orthopedics'),
('Dr. Lisa Anderson', 'lisa@healthbridge.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ROLE_DOCTOR', 'Dermatology');

-- Patients
INSERT INTO users (name, email, password, role) VALUES 
('John Doe', 'john@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ROLE_USER'),
('Jane Smith', 'jane@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ROLE_USER'),
('Bob Johnson', 'bob@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ROLE_USER');

SELECT 'Demo users created successfully' as message;
SELECT * FROM users;