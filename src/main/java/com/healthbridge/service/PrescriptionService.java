package com.healthbridge.service;

import com.healthbridge.model.Prescription;
import com.healthbridge.model.User;
import com.healthbridge.repository.PrescriptionRepository;
import com.healthbridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PrescriptionService {

    @Autowired
    private PrescriptionRepository prescriptionRepository;

    @Autowired
    private UserRepository userRepository;

    // ✅ Create prescription
    public Prescription createPrescription(String patientEmail, String doctorEmail,
                                           String medicine, String notes) {

        User doctor = userRepository.findByEmail(doctorEmail)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        User patient = userRepository.findByEmail(patientEmail)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        Prescription prescription = new Prescription();
        prescription.setDoctor(doctor);
        prescription.setUser(patient);
        prescription.setMedicines(medicine);
        prescription.setNotes(notes);

        return prescriptionRepository.save(prescription);
    }

    // ✅ Prescriptions for a patient
    public List<Prescription> getPrescriptionsForUser(String email) {
        return prescriptionRepository.findByUserEmail(email);
    }

    // ✅ Prescriptions issued by a doctor
    public List<Prescription> getPrescriptionsForDoctor(String email) {
        return prescriptionRepository.findByDoctorEmail(email);
    }

    // ✅ Admin can view all
    public List<Prescription> getAllPrescriptions() {
        return prescriptionRepository.findAll();
    }
}
