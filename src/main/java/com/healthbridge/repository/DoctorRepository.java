package com.healthbridge.repository;

import com.healthbridge.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    
    // 🔹 Custom finder method
    Optional<Doctor> findByEmail(String email);
}
