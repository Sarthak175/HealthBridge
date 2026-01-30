package com.healthbridge.repository;

import com.healthbridge.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByUserEmail(String userEmail);
    List<Appointment> findByDoctorEmail(String doctorEmail);
}
