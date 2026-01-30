import React from 'react';
import './DoctorCard.css';

const DoctorCard = ({ doctor, onViewProfile }) => {
  return (
    <div className="doctor-card">
      <div className="doctor-image-container">
        <img src={doctor.image} alt={doctor.name} className="doctor-image" />
        <div className={`status-indicator ${doctor.isOnline ? 'online' : 'offline'}`}>
          <span className="status-dot"></span>
          {doctor.isOnline ? 'Online' : 'Offline'}
        </div>
      </div>
      
      <div className="doctor-info">
        <h3 className="doctor-name">{doctor.name}</h3>
        <p className="doctor-specialization">{doctor.specialization}</p>
        <p className="doctor-experience">{doctor.experience}</p>
        
        <div className="doctor-rating">
          <span className="rating-stars">⭐</span>
          <span className="rating-value">{doctor.rating}</span>
        </div>
        
        <div className="consultation-fee">
          <span className="fee-label">Consultation Fee:</span>
          <span className="fee-amount">₹{doctor.consultationFee}</span>
        </div>
      </div>
      
      <button 
        className="view-profile-btn"
        onClick={onViewProfile}
      >
        View Profile
      </button>
    </div>
  );
};

export default DoctorCard;