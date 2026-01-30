package com.healthbridge.controller;
import com.healthbridge.model.Prescription;
import com.healthbridge.service.PrescriptionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
@RestController
@RequestMapping("/prescriptions")
public class PrescriptionController {
    @Autowired
    private PrescriptionService prescriptionService;
    @PreAuthorize("hasRole('DOCTOR')")
    @PostMapping("/create")
    public ResponseEntity<Prescription> createPrescription(
            @RequestBody Map<String, String> request,
            Authentication auth) {

        String doctorEmail = auth.getName(); 
        String patientEmail = request.get("patientEmail");
        String medicine = request.get("medicine");
        String notes = request.get("notes");

        Prescription prescription =
                prescriptionService.createPrescription(patientEmail, doctorEmail, medicine, notes);

        return ResponseEntity.ok(prescription);
    }
    @PreAuthorize("hasRole('USER')")
    @GetMapping("/my")
    public ResponseEntity<List<Prescription>> getMyPrescriptions(Authentication auth) {
        return ResponseEntity.ok(
                prescriptionService.getPrescriptionsForUser(auth.getName())
        );
    }
    @PreAuthorize("hasRole('DOCTOR')")
    @GetMapping("/doctor")
    public ResponseEntity<List<Prescription>> getDoctorPrescriptions(Authentication auth) {
        return ResponseEntity.ok(
                prescriptionService.getPrescriptionsForDoctor(auth.getName())
        );
    }
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/all")
    public ResponseEntity<List<Prescription>> getAllPrescriptions() {
        return ResponseEntity.ok(prescriptionService.getAllPrescriptions());
    }
}
