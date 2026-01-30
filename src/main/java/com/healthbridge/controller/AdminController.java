package com.healthbridge.controller;

import com.healthbridge.model.User;
import com.healthbridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/admin")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    // ✅ Promote a user to doctor
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/promote/{email}")
    public ResponseEntity<User> promoteToDoctor(@PathVariable String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setRole("ROLE_DOCTOR");
        userRepository.save(user);

        return ResponseEntity.ok(user);
    }
}
