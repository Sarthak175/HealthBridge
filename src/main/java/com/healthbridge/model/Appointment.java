package com.healthbridge.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;

@Entity
@Table(name = "appointments")
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false)
    private String userEmail; // who booked (from JWT)

    @NotBlank
    @Column(nullable = false)
    private String doctorEmail; // with which doctor

    @Column(nullable = false)
    private LocalDateTime appointmentTime;

    public Appointment() {}

    public Appointment(String userEmail, String doctorEmail, LocalDateTime appointmentTime) {
        this.userEmail = userEmail;
        this.doctorEmail = doctorEmail;
        this.appointmentTime = appointmentTime;
    }

    // Getters & Setters
    public Long getId() { return id; }

    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

    public String getDoctorEmail() { return doctorEmail; }
    public void setDoctorEmail(String doctorEmail) { this.doctorEmail = doctorEmail; }

    public LocalDateTime getAppointmentTime() { return appointmentTime; }
    public void setAppointmentTime(LocalDateTime appointmentTime) { this.appointmentTime = appointmentTime; }
}
