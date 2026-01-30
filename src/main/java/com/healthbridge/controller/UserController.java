package com.healthbridge.controller;

import com.healthbridge.model.User;
import com.healthbridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/all")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/test-login/{email}")
    public User testUserLogin(@PathVariable String email) {
        return userRepository.findByEmail(email).orElse(null);
    }
}