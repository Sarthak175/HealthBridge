import React, { useState } from 'react';
import './AppointmentsTable.css';

const AppointmentsTable = () => {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctor: 'Dr. Arjun Mehta',
      date: '17 Oct 2024',
      time: '10:00 AM',
      status: 'Pending',
      specialization: 'Neurologist'
    },
    {
      id: 2,
      doctor: 'Dr. Riya Patel',
      date: '19 Oct 2024',
      time: '2:00 PM',
      status: 'Accepted',
      specialization: 'Dermatologist'
    },
    {
      id: 3,
      doctor: 'Dr. Ananya Sharma',
      date: '15 Oct 2024',
      time: '11:00 AM',
      status: 'Completed',
      specialization: 'Cardiologist'
    },
    {
      id: 4,
      doctor: 'Dr. Vikram Singh',
      date: '12 Oct 2024',
      time: '3:00 PM',
      status: 'Rejected',
      specialization: 'Orthopedist'
    }
  ]);

  const handleCancelAppointment = (appointmentId) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      setAppointments(appointments.filter(apt => apt.id !== appointmentId));
    }
  };

  const handleChatClick = (doctor) => {
    alert(`Opening chat with ${doctor}...`);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Accepted': return '🟢';
      case 'Pending': return '🟡';
      case 'Rejected': return '🔴';
      case 'Completed': return '✅';
      default: return '⚪';
    }
  };

  const getActionButton = (appointment) => {
    switch (appointment.status) {
      case 'Pending':
        return (
          <button 
            className="action-btn cancel"
            onClick={() => handleCancelAppointment(appointment.id)}
          >
            Cancel
          </button>
        );
      case 'Accepted':
        return (
          <button 
            className="action-btn chat"
            onClick={() => handleChatClick(appointment.doctor)}
          >
            Chat
          </button>
        );
      case 'Completed':
        return (
          <button className="action-btn completed" disabled>
            Completed
          </button>
        );
      case 'Rejected':
        return (
          <button className="action-btn rejected" disabled>
            Rejected
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="appointments-table">
      <div className="section-header">
        <h2 className="section-title">My Appointments</h2>
        <p className="section-subtitle">Track and manage your healthcare appointments</p>
      </div>
      
      {appointments.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📅</div>
          <h3>No appointments yet</h3>
          <p>Book your first appointment with our expert doctors</p>
          <button className="book-now-btn">Book Appointment</button>
        </div>
      ) : (
        <div className="table-container">
          <div className="appointments-grid">
            {appointments.map((appointment) => (
              <div key={appointment.id} className="appointment-card">
                <div className="appointment-header">
                  <h3 className="doctor-name">{appointment.doctor}</h3>
                  <div className="status-badge">
                    <span className="status-icon">{getStatusIcon(appointment.status)}</span>
                    <span className="status-text">{appointment.status}</span>
                  </div>
                </div>
                
                <div className="appointment-details">
                  <div className="detail-item">
                    <span className="detail-icon">🏥</span>
                    <span className="detail-text">{appointment.specialization}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📅</span>
                    <span className="detail-text">{appointment.date}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">⏰</span>
                    <span className="detail-text">{appointment.time}</span>
                  </div>
                </div>
                
                <div className="appointment-actions">
                  {getActionButton(appointment)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentsTable;