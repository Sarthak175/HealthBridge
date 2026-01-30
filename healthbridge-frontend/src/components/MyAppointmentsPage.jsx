import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { appointmentAPI } from '../services/api';
import './MyAppointmentsPage.css';

const MyAppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user || !user.id) {
        console.error('No user found in localStorage');
        setLoading(false);
        return;
      }
      
      const response = await appointmentAPI.getPatientAppointments(user.id);
      if (response.data.success) {
        setAppointments(response.data.appointments);
      }
    } catch (error) {
      console.error('Failed to fetch appointments:', error);
    }
    setLoading(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed': return 'status-confirmed';
      case 'scheduled': return 'status-scheduled';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-pending';
    }
  };

  if (loading) {
    return (
      <div className="appointments-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your appointments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="appointments-page">
      <div className="appointments-header">
        <button onClick={() => navigate('/patient/dashboard')} className="back-btn">
          ← Back to Dashboard
        </button>
        <h1>My Appointments</h1>
        <button onClick={() => navigate('/book-appointment')} className="book-btn">
          + Book New Appointment
        </button>
      </div>

      <div className="appointments-container">
        {appointments.length > 0 ? (
          <div className="appointments-grid">
            {appointments.map(appointment => (
              <div key={appointment.appointmentId} className="appointment-card">
                <div className="appointment-header">
                  <div className="doctor-info">
                    <img 
                      src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=60&h=60&fit=crop&crop=face"
                      alt={appointment.doctorName}
                      className="doctor-avatar"
                    />
                    <div>
                      <h3>{appointment.doctorName}</h3>
                      <p className="department">{appointment.department}</p>
                      <p className="specialization">{appointment.specialization}</p>
                    </div>
                  </div>
                  <span className={`status-badge ${getStatusColor(appointment.status)}`}>
                    {appointment.status}
                  </span>
                </div>

                <div className="appointment-details">
                  <div className="detail-item">
                    <span className="detail-label">📅 Date:</span>
                    <span className="detail-value">{formatDate(appointment.date)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">🕒 Time:</span>
                    <span className="detail-value">{appointment.time}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">💻 Type:</span>
                    <span className="detail-value">{appointment.consultationType}</span>
                  </div>
                </div>

                <div className="appointment-actions">
                  {appointment.status === 'Confirmed' && (
                    <button className="join-meeting-btn">
                      🎥 Join Meeting
                    </button>
                  )}
                  <button className="chat-doctor-btn">
                    💬 Chat with Doctor
                  </button>
                  {appointment.status !== 'Completed' && appointment.status !== 'Cancelled' && (
                    <button className="cancel-btn">
                      ❌ Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-appointments">
            <div className="no-appointments-icon">📅</div>
            <h2>No Appointments Found</h2>
            <p>You haven't booked any appointments yet. Start your healthcare journey today!</p>
            <button 
              onClick={() => navigate('/book-appointment')} 
              className="book-first-appointment-btn"
            >
              Book Your First Appointment
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyAppointmentsPage;