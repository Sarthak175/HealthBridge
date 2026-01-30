package com.healthbridge.controller;

import com.healthbridge.model.User;
import com.healthbridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/doctors")
public class DoctorController {

    @Autowired
    private UserRepository userRepository;

    // 🔹 Get all doctors
    @GetMapping
    public ResponseEntity<List<User>> getAllDoctors() {
        return ResponseEntity.ok(userRepository.findByRole("ROLE_DOCTOR"));
    }

    // 🔹 Get doctors by specialization
    @GetMapping("/specialization/{specialization}")
    public ResponseEntity<List<User>> getDoctorsBySpecialization(@PathVariable String specialization) {
        return ResponseEntity.ok(
                userRepository.findByRoleAndSpecializationIgnoreCase("ROLE_DOCTOR", specialization)
        );
    }

    // 🔹 Only ADMIN can update doctor
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<User> updateDoctor(@PathVariable Long id, @RequestBody User doctorUpdate) {
        Optional<User> optionalDoctor = userRepository.findById(id);

        if (optionalDoctor.isPresent()) {
            User existing = optionalDoctor.get();
            if ("ROLE_DOCTOR".equals(existing.getRole())) {
                existing.setName(doctorUpdate.getName());
                existing.setEmail(doctorUpdate.getEmail());
                existing.setSpecialization(doctorUpdate.getSpecialization());
                return ResponseEntity.ok(userRepository.save(existing));
            } else {
                return ResponseEntity.badRequest().build(); // not a doctor
            }
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // 🔹 Only ADMIN can delete doctor
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDoctor(@PathVariable Long id) {
        Optional<User> optionalDoctor = userRepository.findById(id);

        if (optionalDoctor.isPresent()) {
            User existing = optionalDoctor.get();
            if ("ROLE_DOCTOR".equals(existing.getRole())) {
                userRepository.delete(existing);
                return ResponseEntity.noContent().build();
            } else {
                return ResponseEntity.badRequest().build(); // not a doctor
            }
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}

