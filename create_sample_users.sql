USE healthbridge;

INSERT INTO users (name, email, password, role) VALUES 
('Admin User', 'admin@test.com', 'admin123', 'ROLE_ADMIN'),
('Patient User', 'patient@test.com', 'patient123', 'ROLE_PATIENT'),
('Doctor User', 'doctor@test.com', 'doctor123', 'ROLE_DOCTOR');

SELECT email, password, role FROM users WHERE email LIKE '%@test.com';