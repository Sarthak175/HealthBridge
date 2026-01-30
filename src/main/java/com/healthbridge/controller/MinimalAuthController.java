package com.healthbridge.controller;

import com.healthbridge.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class MinimalAuthController {

    @Autowired
    private JdbcTemplate jdbcTemplate;
    
    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String password = request.get("password");
        
        if (email == null || password == null || email.trim().isEmpty() || password.trim().isEmpty()) {
            return Map.of("error", "Email and password are required");
        }
        
        try {
            List<Map<String, Object>> users = jdbcTemplate.queryForList(
                "SELECT * FROM users WHERE email = ?", 
                email.trim()
            );
            
            if (!users.isEmpty()) {
                Map<String, Object> user = users.get(0);
                String storedPassword = (String) user.get("password");
                
                if (storedPassword != null && storedPassword.equals(password)) {
                    String role = (String) user.getOrDefault("role", "ROLE_PATIENT");
                    String token = jwtUtil.generateToken(email, role);
                    
                    return Map.of(
                        "token", token,
                        "type", "Bearer",
                        "user", user.get("email"),
                        "role", role
                    );
                }
            }
            
            return Map.of("error", "Invalid login credentials");
        } catch (Exception e) {
            return Map.of("error", "Login failed: " + e.getMessage());
        }
    }

    @PostMapping("/register")
    public Map<String, Object> register(@RequestBody Map<String, String> request) {
        try {
            String name = request.get("name");
            String email = request.get("email");
            String password = request.get("password");
            String role = request.getOrDefault("role", "ROLE_PATIENT");
            
            jdbcTemplate.update(
                "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
                name, email, password, role
            );
            
            return Map.of("message", "Registration successful");
        } catch (Exception e) {
            return Map.of("error", "Registration failed: " + e.getMessage());
        }
    }

    @GetMapping("/users")
    public List<Map<String, Object>> getUsers() {
        return jdbcTemplate.queryForList("SELECT email, role, name FROM users LIMIT 10");
    }
    
    @GetMapping("/debug/{email}")
    public Map<String, Object> debugUser(@PathVariable String email) {
        try {
            List<Map<String, Object>> users = jdbcTemplate.queryForList(
                "SELECT email, password, role FROM users WHERE email = ?", 
                email
            );
            
            if (!users.isEmpty()) {
                Map<String, Object> user = users.get(0);
                return Map.of(
                    "found", true,
                    "email", user.get("email"),
                    "passwordLength", user.get("password") != null ? ((String)user.get("password")).length() : 0,
                    "role", user.get("role")
                );
            }
            
            return Map.of("found", false, "message", "User not found");
        } catch (Exception e) {
            return Map.of("error", e.getMessage());
        }
    }
}