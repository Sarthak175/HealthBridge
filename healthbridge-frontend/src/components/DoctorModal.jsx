import React from 'react';
import './DoctorModal.css';

const DoctorModal = ({ department, doctors, onClose, onBookAppointment }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{department.name} Doctors</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="doctors-list">
          {doctors.length > 0 ? (
            doctors.map((doctor) => (
              <div key={doctor.id} className="doctor-card">
                <div className="doctor-info">
                  <h3>{doctor.name}</h3>
                  <p className="qualification">{doctor.qualification}</p>
                  <p className="fee">Consultation Fee: {doctor.fee}</p>
                  <p className="availability">Available: {doctor.availability}</p>
                </div>
                <button 
                  className="book-appointment-btn"
                  onClick={() => onBookAppointment(doctor)}
                >
                  Book Appointment
                </button>
              </div>
            ))
          ) : (
            <div className="no-doctors">
              <p>No doctors available in this department currently.</p>
              <p>Please check back later or contact support.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorModal;