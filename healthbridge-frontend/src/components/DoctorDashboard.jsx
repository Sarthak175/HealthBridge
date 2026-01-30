import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DoctorDashboard.css';

const DoctorDashboard = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [doctorName] = useState('Dr. Michael Chen');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/landing');
      return;
    }
  }, [navigate]);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠', path: '/doctor/dashboard' },
    { id: 'patients', label: 'My Patients', icon: '👨⚕️', path: '/doctor/patients' },
    { id: 'appointments', label: 'Appointments', icon: '📅', path: '/doctor/appointments' },
    { id: 'prescriptions', label: 'Prescriptions', icon: '💊', path: '/doctor/prescriptions' },
    { id: 'messages', label: 'Messages', icon: '💬', path: '/doctor/messages' },
    { id: 'reports', label: 'Reports', icon: '📈', path: '/doctor/reports' },
    { id: 'settings', label: 'Settings', icon: '⚙️', path: '/doctor/settings' }
  ];

  const overviewStats = [
    { title: 'Patients Today', value: 24, icon: '👥', color: '#007bff', trend: '+12%' },
    { title: 'Appointments', value: 12, icon: '📅', color: '#28a745', trend: '+5%' },
    { title: 'Prescriptions', value: 18, icon: '💊', color: '#ffc107', trend: '+8%' },
    { title: 'New Messages', value: 7, icon: '💬', color: '#dc3545', trend: '+3' }
  ];

  const upcomingAppointments = [
    { id: 1, patient: 'John Doe', age: 45, time: '10:00 AM', concern: 'Chest Pain', status: 'Confirmed', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face' },
    { id: 2, patient: 'Priya Sharma', age: 32, time: '10:30 AM', concern: 'Diabetes Checkup', status: 'Confirmed', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face' },
    { id: 3, patient: 'Robert Johnson', age: 58, time: '11:00 AM', concern: 'Hypertension', status: 'Pending', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face' },
    { id: 4, patient: 'Maria Garcia', age: 28, time: '11:30 AM', concern: 'Migraine', status: 'Confirmed', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face' }
  ];

  const recentPatients = [
    { id: 1, name: 'Sarah Wilson', age: 34, lastVisit: '2025-01-20', diagnosis: 'Hypertension', status: 'Stable', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face' },
    { id: 2, name: 'David Lee', age: 42, lastVisit: '2025-01-19', diagnosis: 'Diabetes Type 2', status: 'Improving', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face' },
    { id: 3, name: 'Emma Brown', age: 29, lastVisit: '2025-01-18', diagnosis: 'Anxiety', status: 'Recovered', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face' },
    { id: 4, name: 'James Miller', age: 51, lastVisit: '2025-01-17', diagnosis: 'Back Pain', status: 'Follow-up', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face' }
  ];

  const recentPrescriptions = [
    { id: 1, patient: 'John Doe', medicine: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', date: '2025-01-20' },
    { id: 2, patient: 'Priya Sharma', medicine: 'Metformin', dosage: '500mg', frequency: 'Twice daily', date: '2025-01-20' },
    { id: 3, patient: 'Robert Johnson', medicine: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', date: '2025-01-19' }
  ];

  const recentMessages = [
    { id: 1, patient: 'Sarah Wilson', message: 'How are my test results?', time: '10 min ago', unread: true },
    { id: 2, patient: 'David Lee', message: 'Thank you for the prescription', time: '1 hour ago', unread: false },
    { id: 3, patient: 'Emma Brown', message: 'Feeling much better now', time: '2 hours ago', unread: true }
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/landing');
  };

  const handleMenuClick = (item) => {
    setActiveMenu(item.id);
    if (item.path) {
      navigate(item.path);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed': return '#28a745';
      case 'pending': return '#ffc107';
      case 'cancelled': return '#dc3545';
      case 'stable': return '#28a745';
      case 'improving': return '#17a2b8';
      case 'recovered': return '#6f42c1';
      case 'follow-up': return '#fd7e14';
      default: return '#6c757d';
    }
  };

  return (
    <div className="doctor-dashboard">
      {/* Top Navigation */}
      <div className="top-nav">
        <div className="nav-left">
          <h2>HealthBridge</h2>
        </div>
        <div className="nav-right">
          <div className="doctor-info">
            <span>Welcome, {doctorName}</span>
            <img 
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=40&h=40&fit=crop&crop=face"
              alt="Doctor Profile"
              className="doctor-avatar"
            />
          </div>
          <button className="notification-btn">
            🔔 <span className="notification-badge">5</span>
          </button>
          <button onClick={handleLogout} className="logout-btn">
            🚪 Logout
          </button>
        </div>
      </div>

      <div className="dashboard-container">
        {/* Sidebar */}
        <div className="sidebar">
          <nav className="sidebar-nav">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={`nav-item ${activeMenu === item.id ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Overview Cards */}
          <div className="overview-section">
            <h3>Today's Overview</h3>
            <div className="stats-grid">
              {overviewStats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-icon" style={{ color: stat.color }}>
                    {stat.icon}
                  </div>
                  <div className="stat-info">
                    <h4>{stat.value}</h4>
                    <p>{stat.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-grid">
            {/* Upcoming Appointments */}
            <div className="dashboard-card appointments-card">
              <div className="card-header">
                <h3>📅 Upcoming Appointments</h3>
                <button className="view-all-btn">View All</button>
              </div>
              <div className="appointments-table">
                <table>
                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Time</th>
                      <th>Concern</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {upcomingAppointments.map(appointment => (
                      <tr key={appointment.id}>
                        <td>
                          <div className="patient-info">
                            <img 
                              src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=30&h=30&fit=crop&crop=face"
                              alt={appointment.patient}
                              className="patient-avatar"
                            />
                            {appointment.patient}
                          </div>
                        </td>
                        <td>{appointment.time}</td>
                        <td>{appointment.concern}</td>
                        <td>
                          <span 
                            className="status-badge"
                            style={{ backgroundColor: getStatusColor(appointment.status) }}
                          >
                            {appointment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Patients */}
            <div className="dashboard-card patients-card">
              <div className="card-header">
                <h3>👥 Recent Patients</h3>
                <button className="view-all-btn">View All</button>
              </div>
              <div className="patients-list">
                {recentPatients.map(patient => (
                  <div key={patient.id} className="patient-item">
                    <img 
                      src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face"
                      alt={patient.name}
                      className="patient-photo"
                    />
                    <div className="patient-details">
                      <h4>{patient.name}</h4>
                      <p>Last visit: {patient.lastVisit}</p>
                      <span className="condition-badge">{patient.condition}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prescription Summary */}
            <div className="dashboard-card prescriptions-card">
              <div className="card-header">
                <h3>💊 Recent Prescriptions</h3>
                <button className="view-all-btn">View All</button>
              </div>
              <div className="prescriptions-list">
                {recentPrescriptions.map(prescription => (
                  <div key={prescription.id} className="prescription-item">
                    <div className="prescription-info">
                      <h4>{prescription.medicine}</h4>
                      <p>Patient: {prescription.patient}</p>
                      <span className="prescription-date">{prescription.date}</span>
                    </div>
                    <button className="view-prescription-btn">View</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Contact */}
            <div className="dashboard-card chat-card">
              <div className="card-header">
                <h3>💬 Quick Contact</h3>
              </div>
              <div className="chat-widget">
                <div className="active-chats">
                  <div className="chat-item">
                    <img 
                      src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=30&h=30&fit=crop&crop=face"
                      alt="Patient"
                      className="chat-avatar"
                    />
                    <div className="chat-info">
                      <h5>Sarah Wilson</h5>
                      <p>How are the test results?</p>
                    </div>
                    <span className="unread-badge">2</span>
                  </div>
                  <div className="chat-item">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=30&h=30&fit=crop&crop=face"
                      alt="Patient"
                      className="chat-avatar"
                    />
                    <div className="chat-info">
                      <h5>David Lee</h5>
                      <p>Thank you for the prescription</p>
                    </div>
                  </div>
                </div>
                <button className="open-chat-btn">Open Messages</button>
              </div>
            </div>

            {/* Analytics Chart */}
            <div className="dashboard-card analytics-card">
              <div className="card-header">
                <h3>📊 Weekly Patient Visits</h3>
              </div>
              <div className="chart-container">
                <div className="simple-chart">
                  <div className="chart-bar" style={{ height: '60%' }}>
                    <span className="bar-value">12</span>
                  </div>
                  <div className="chart-bar" style={{ height: '80%' }}>
                    <span className="bar-value">16</span>
                  </div>
                  <div className="chart-bar" style={{ height: '45%' }}>
                    <span className="bar-value">9</span>
                  </div>
                  <div className="chart-bar" style={{ height: '90%' }}>
                    <span className="bar-value">18</span>
                  </div>
                  <div className="chart-bar" style={{ height: '70%' }}>
                    <span className="bar-value">14</span>
                  </div>
                  <div className="chart-bar" style={{ height: '55%' }}>
                    <span className="bar-value">11</span>
                  </div>
                  <div className="chart-bar" style={{ height: '85%' }}>
                    <span className="bar-value">17</span>
                  </div>
                </div>
                <div className="chart-labels">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;