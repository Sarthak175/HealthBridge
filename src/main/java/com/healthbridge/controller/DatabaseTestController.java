package com.healthbridge.controller;
import com.healthbridge.model.User;
import com.healthbridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import javax.sql.DataSource;
import java.sql.Connection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/test")
@CrossOrigin(origins = "*")
public class DatabaseTestController {

    @Autowired
    private DataSource dataSource;
    @Autowired
    private UserRepository userRepository;

    @GetMapping("/connection")
    public ResponseEntity<Map<String, Object>> testConnection() {
        Map<String, Object> result = new HashMap<>();
        try {
            Connection connection = dataSource.getConnection();
            result.put("status", "SUCCESS");
            result.put("database", connection.getCatalog());
            result.put("url", connection.getMetaData().getURL());
            connection.close();
        } catch (Exception e) {
            result.put("status", "FAILED");
            result.put("error", e.getMessage());
        }
        return ResponseEntity.ok(result);
    }
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }
    @GetMapping("/count")
    public ResponseEntity<Map<String, Long>> getUserCounts() {
        Map<String, Long> counts = new HashMap<>();
        counts.put("total", userRepository.count());
        counts.put("doctors", (long) userRepository.findByRole("ROLE_DOCTOR").size());
        counts.put("patients", (long) userRepository.findByRole("ROLE_USER").size());
        counts.put("admins", (long) userRepository.findByRole("ROLE_ADMIN").size());
        return ResponseEntity.ok(counts);
    }
}