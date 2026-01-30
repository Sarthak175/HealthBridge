package com.healthbridge.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class AppointmentController {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @PostMapping("/appointments")
    public Map<String, Object> bookAppointment(@RequestBody Map<String, Object> request) {
        try {
            Integer patientId = (Integer) request.get("patientId");
            String doctorName = (String) request.get("doctor");
            String department = (String) request.get("department");
            String date = (String) request.get("date");
            String time = (String) request.get("time");
            String consultationType = (String) request.get("type");

            // Get doctor ID from name
            String doctorSql = "SELECT id FROM users WHERE name = ? AND role = 'ROLE_DOCTOR'";
            Integer doctorId = jdbcTemplate.queryForObject(doctorSql, Integer.class, doctorName);

            String sql = "INSERT INTO appointments (patient_id, doctor_id, department, appointment_date, appointment_time, consultation_type, status) VALUES (?, ?, ?, ?, ?, ?, 'Confirmed')";
            
            jdbcTemplate.update(sql, patientId, doctorId, department, date, time, consultationType);
            
            return Map.of(
                "success", true,
                "message", "Appointment booked successfully",
                "appointmentDetails", Map.of(
                    "date", date,
                    "time", time,
                    "department", department,
                    "consultationType", consultationType,
                    "doctorName", doctorName
                )
            );
        } catch (Exception e) {
            return Map.of(
                "success", false,
                "error", "Failed to book appointment: " + e.getMessage()
            );
        }
    }

    @GetMapping("/appointments/patient/{patientId}")
    public Map<String, Object> getPatientAppointments(@PathVariable Integer patientId) {
        try {
            String sql = "SELECT a.id as appointmentId, a.department, a.appointment_date as date, " +
                        "a.appointment_time as time, a.consultation_type as consultationType, a.status, " +
                        "u.name as doctorName, COALESCE(u.specialization, a.department) as specialization " +
                        "FROM appointments a " +
                        "LEFT JOIN users u ON a.doctor_id = u.id " +
                        "WHERE a.patient_id = ? " +
                        "ORDER BY a.appointment_date DESC";
            var appointments = jdbcTemplate.queryForList(sql, patientId);
            
            return Map.of(
                "success", true,
                "appointments", appointments
            );
        } catch (Exception e) {
            return Map.of(
                "success", false,
                "error", "Failed to fetch appointments: " + e.getMessage()
            );
        }
    }
}