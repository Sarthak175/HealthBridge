USE healthbridge_db;

INSERT INTO users (name, email, password, role) VALUES 
('Test User', 'test@test.com', 'test123', 'ROLE_PATIENT');

SELECT * FROM users WHERE email = 'test@test.com';