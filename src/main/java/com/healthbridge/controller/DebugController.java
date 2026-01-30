package com.healthbridge.controller;

import com.healthbridge.model.User;
import com.healthbridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/debug")
@CrossOrigin(origins = "*")
public class DebugController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @PostMapping("/create-simple-user")
    public String createSimpleUser() {
        User user = new User();
        user.setName("Test User");
        user.setEmail("test@test.com");
        user.setPassword("test123");
        user.setRole("ROLE_PATIENT");
        userRepository.save(user);
        return "User created: test@test.com / test123";
    }
}