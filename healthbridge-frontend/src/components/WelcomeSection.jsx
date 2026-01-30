import React from 'react';
import './WelcomeSection.css';

const WelcomeSection = ({ patientName }) => {
  const summaryData = {
    totalAppointments: 5,
    upcomingAppointment: 'Oct 19, 2024 at 2:00 PM',
    prescriptionsAvailable: 3
  };

  return (
    <div className="welcome-section">
      <div className="welcome-header">
        <h1 className="welcome-title">Welcome, {patientName} 👋</h1>
        <p className="welcome-subtitle">
          Your trusted space to connect with doctors and manage your health.
        </p>
      </div>
      
      <div className="summary-cards">
        <div className="summary-card">
          <div className="card-icon">📊</div>
          <div className="card-content">
            <h3 className="card-number">{summaryData.totalAppointments}</h3>
            <p className="card-label">Total Appointments</p>
          </div>
        </div>
        
        <div className="summary-card">
          <div className="card-icon">⏰</div>
          <div className="card-content">
            <h3 className="card-date">{summaryData.upcomingAppointment}</h3>
            <p className="card-label">Upcoming Appointment</p>
          </div>
        </div>
        
        <div className="summary-card clickable">
          <div className="card-icon">📄</div>
          <div className="card-content">
            <h3 className="card-number">{summaryData.prescriptionsAvailable}</h3>
            <p className="card-label">Download Prescriptions</p>
          </div>
          <button className="card-button">View All</button>
        </div>
      </div>
      
      <div className="quick-actions">
        <h2 className="section-title">Quick Actions</h2>
        <div className="action-buttons">
          <button className="action-btn primary">
            <span className="btn-icon">👨⚕️</span>
            Find Doctors
          </button>
          <button className="action-btn secondary">
            <span className="btn-icon">📅</span>
            Book Appointment
          </button>
          <button className="action-btn secondary">
            <span className="btn-icon">💊</span>
            View Prescriptions
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;