import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './DoctorPortal.css';
import './DoctorPortalPages.css';

const DoctorAppointments = () => {
  const [viewMode, setViewMode] = useState('day');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [filterStatus, setFilterStatus] = useState('all');
  const navigate = useNavigate();

  const appointments = [
    {
      id: 1,
      patient: 'John Doe',
      time: '09:00 AM',
      date: '2025-01-22',
      reason: 'Chest Pain Consultation',
      status: 'Confirmed',
      type: 'In-Person',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 2,
      patient: 'Sarah Wilson',
      time: '10:30 AM',
      date: '2025-01-22',
      reason: 'Diabetes Follow-up',
      status: 'Confirmed',
      type: 'Video Call',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 3,
      patient: 'Robert Johnson',
      time: '02:00 PM',
      date: '2025-01-22',
      reason: 'Hypertension Check',
      status: 'Pending',
      type: 'In-Person',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 4,
      patient: 'Maria Garcia',
      time: '03:30 PM',
      date: '2025-01-22',
      reason: 'Migraine Treatment',
      status: 'Confirmed',
      type: 'Video Call',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 5,
      patient: 'David Lee',
      time: '11:00 AM',
      date: '2025-01-23',
      reason: 'Back Pain Assessment',
      status: 'Cancelled',
      type: 'In-Person',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
    }
  ];

  const filteredAppointments = appointments.filter(appointment => {
    const matchesDate = viewMode === 'day' ? appointment.date === selectedDate : true;
    const matchesStatus = filterStatus === 'all' || appointment.status.toLowerCase() === filterStatus;
    return matchesDate && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'confirmed': return '#38a169';
      case 'pending': return '#dd6b20';
      case 'cancelled': return '#e53e3e';
      default: return '#718096';
    }
  };

  const handleReschedule = (appointmentId) => {
    console.log('Reschedule appointment:', appointmentId);
    // Add reschedule logic here
  };

  const handleCancel = (appointmentId) => {
    console.log('Cancel appointment:', appointmentId);
    // Add cancel logic here
  };

  const handleStartConsultation = (appointmentId) => {
    console.log('Start consultation:', appointmentId);
    // Add consultation logic here
  };

  return (
    <div className="appointments-page">
      <div className="page-header">
        <h1>📅 Appointments</h1>
        <button className="add-appointment-btn">+ Schedule New</button>
      </div>

      <div className="appointments-controls">
        <div className="view-controls">
          <div className="view-toggle">
            <button 
              className={`toggle-btn ${viewMode === 'day' ? 'active' : ''}`}
              onClick={() => setViewMode('day')}
            >
              Day
            </button>
            <button 
              className={`toggle-btn ${viewMode === 'week' ? 'active' : ''}`}
              onClick={() => setViewMode('week')}
            >
              Week
            </button>
          </div>
          
          {viewMode === 'day' && (
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="date-picker"
            />
          )}
        </div>

        <div className="filter-controls">
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
            className="status-filter"
          >
            <option value="all">All Status</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="appointments-summary">
        <div className="summary-card">
          <span className="summary-number">{filteredAppointments.length}</span>
          <span className="summary-label">Total Appointments</span>
        </div>
        <div className="summary-card">
          <span className="summary-number">
            {filteredAppointments.filter(a => a.status === 'Confirmed').length}
          </span>
          <span className="summary-label">Confirmed</span>
        </div>
        <div className="summary-card">
          <span className="summary-number">
            {filteredAppointments.filter(a => a.status === 'Pending').length}
          </span>
          <span className="summary-label">Pending</span>
        </div>
      </div>

      <div className="appointments-list">
        {filteredAppointments.length > 0 ? (
          filteredAppointments.map(appointment => (
            <div key={appointment.id} className="appointment-card">
              <div className="appointment-time">
                <div className="time">{appointment.time}</div>
                <div className="date">{appointment.date}</div>
              </div>
              
              <div className="appointment-patient">
                <img 
                  src={appointment.avatar} 
                  alt={appointment.patient} 
                  className="patient-avatar"
                />
                <div className="patient-info">
                  <h4>{appointment.patient}</h4>
                  <p>{appointment.reason}</p>
                  <span className="appointment-type">{appointment.type}</span>
                </div>
              </div>

              <div className="appointment-status">
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(appointment.status) }}
                >
                  {appointment.status}
                </span>
              </div>

              <div className="appointment-actions">
                {appointment.status !== 'Cancelled' && (
                  <>
                    <button 
                      className="action-btn start-btn"
                      onClick={() => handleStartConsultation(appointment.id)}
                    >
                      Start
                    </button>
                    <button 
                      className="action-btn reschedule-btn"
                      onClick={() => handleReschedule(appointment.id)}
                    >
                      Reschedule
                    </button>
                    <button 
                      className="action-btn cancel-btn"
                      onClick={() => handleCancel(appointment.id)}
                    >
                      Cancel
                    </button>
                  </>
                )}
                {appointment.status === 'Cancelled' && (
                  <span className="cancelled-text">Cancelled</span>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="no-appointments">
            <div className="no-appointments-icon">📅</div>
            <h3>No appointments found</h3>
            <p>No appointments scheduled for the selected criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorAppointments;