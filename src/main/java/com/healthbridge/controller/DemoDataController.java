package com.healthbridge.controller;

import com.healthbridge.model.User;
import com.healthbridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/demo")
@CrossOrigin(origins = "*")
public class DemoDataController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/create-users")
    public ResponseEntity<String> createDemoUsers() {
        try {
            // Admin
            createUser("Admin User", "admin@healthbridge.com", "ROLE_ADMIN", null);
            
            // Doctors
            createUser("Dr. Sarah Johnson", "sarah@healthbridge.com", "ROLE_DOCTOR", "Cardiology");
            createUser("Dr. Michael Chen", "michael@healthbridge.com", "ROLE_DOCTOR", "Neurology");
            createUser("Dr. Emily Davis", "emily@healthbridge.com", "ROLE_DOCTOR", "Pediatrics");
            createUser("Dr. Robert Wilson", "robert@healthbridge.com", "ROLE_DOCTOR", "Orthopedics");
            createUser("Dr. Lisa Anderson", "lisa@healthbridge.com", "ROLE_DOCTOR", "Dermatology");
            
            // Patients
            createUser("John Doe", "john@email.com", "ROLE_USER", null);
            createUser("Jane Smith", "jane@email.com", "ROLE_USER", null);
            createUser("Bob Johnson", "bob@email.com", "ROLE_USER", null);

            return ResponseEntity.ok("Demo users created successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    private void createUser(String name, String email, String role, String specialization) {
        if (!userRepository.findByEmail(email).isPresent()) {
            User user = new User();
            user.setName(name);
            user.setEmail(email);
            user.setPassword(passwordEncoder.encode("password"));
            user.setRole(role);
            user.setSpecialization(specialization);
            userRepository.save(user);
        }
    }
}