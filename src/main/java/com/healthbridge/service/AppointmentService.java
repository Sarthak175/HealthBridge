package com.healthbridge.service;

import com.healthbridge.model.Appointment;
import com.healthbridge.model.User;
import com.healthbridge.repository.AppointmentRepository;
import com.healthbridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;
    
    @Autowired
    private UserRepository userRepository;

    // Book appointment by specialization
    public Appointment bookAppointmentBySpecialization(String userEmail, String specialization, LocalDateTime appointmentTime) {
        List<User> doctors = userRepository.findByRoleAndSpecializationIgnoreCase("ROLE_DOCTOR", specialization);
        if (doctors.isEmpty()) {
            throw new RuntimeException("No doctor found with specialization: " + specialization);
        }
        String doctorEmail = doctors.get(0).getEmail(); // Simple assignment to first available doctor
        Appointment appointment = new Appointment(userEmail, doctorEmail, appointmentTime);
        return appointmentRepository.save(appointment);
    }

    // Get appointments for USER
    public List<Appointment> getUserAppointments(String userEmail) {
        return appointmentRepository.findByUserEmail(userEmail);
    }

    // Get appointments for DOCTOR
    public List<Appointment> getDoctorAppointments(String doctorEmail) {
        return appointmentRepository.findByDoctorEmail(doctorEmail);
    }

    // Get all appointments (ADMIN only)
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }
}
