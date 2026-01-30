package com.healthbridge.repository;

import com.healthbridge.model.Prescription;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PrescriptionRepository extends JpaRepository<Prescription, Long> {
    List<Prescription> findByUserEmail(String email);
    List<Prescription> findByDoctorEmail(String email);
}
