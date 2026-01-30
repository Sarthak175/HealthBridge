import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DoctorDashboardNew.css';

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
          <h2 className="brand-logo">HealthBridge</h2>
          <div className="search-container">
            <input 
              type="text" 
              placeholder="Search patients, appointments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button className="search-btn">🔍</button>
          </div>
        </div>
        <div className="nav-right">
          <div className="welcome-section">
            <span className="welcome-text">👋 Welcome back, {doctorName}</span>
            <div className="doctor-profile">
              <div className="online-status"></div>
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=45&h=45&fit=crop&crop=face"
                alt="Doctor Profile"
                className="doctor-avatar"
              />
            </div>
          </div>
          <button className="notification-btn">
            🔔 <span className="notification-badge">7</span>
          </button>
          <button onClick={handleLogout} className="logout-btn">
            Logout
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
                onClick={() => handleMenuClick(item)}
                className={`nav-item ${activeMenu === item.id ? 'active' : ''}`}
                title={item.label}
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
                <div key={index} className="stat-card" style={{ borderLeft: `4px solid ${stat.color}` }}>
                  <div className="stat-content">
                    <div className="stat-icon" style={{ color: stat.color }}>
                      {stat.icon}
                    </div>
                    <div className="stat-info">
                      <h4>{stat.value}</h4>
                      <p>{stat.title}</p>
                      <span className="trend" style={{ color: stat.color }}>{stat.trend}</span>
                    </div>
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
                <button className="view-all-btn" onClick={() => navigate('/doctor/appointments')}>View All</button>
              </div>
              <div className="appointments-table">
                <table>
                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Time</th>
                      <th>Concern</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {upcomingAppointments.map(appointment => (
                      <tr key={appointment.id}>
                        <td>
                          <div className="patient-info">
                            <img 
                              src={appointment.avatar}
                              alt={appointment.patient}
                              className="patient-avatar"
                            />
                            <div>
                              <div className="patient-name">{appointment.patient}</div>
                              <div className="patient-age">Age: {appointment.age}</div>
                            </div>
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
                        <td>
                          <button className="action-btn">View Profile</button>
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
                <h3>👨⚕️ Recent Patients</h3>
                <button className="view-all-btn" onClick={() => navigate('/doctor/patients')}>View All</button>
              </div>
              <div className="patients-list">
                {recentPatients.map(patient => (
                  <div key={patient.id} className="patient-item">
                    <img 
                      src={patient.avatar}
                      alt={patient.name}
                      className="patient-photo"
                    />
                    <div className="patient-details">
                      <h4>{patient.name} <span className="age">({patient.age})</span></h4>
                      <p className="diagnosis">{patient.diagnosis}</p>
                      <p className="last-visit">Last visit: {patient.lastVisit}</p>
                      <span className="status-badge" style={{ backgroundColor: getStatusColor(patient.status) }}>
                        {patient.status}
                      </span>
                    </div>
                    <button className="view-history-btn">View History</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Prescription Summary */}
            <div className="dashboard-card prescriptions-card">
              <div className="card-header">
                <h3>💊 Recent Prescriptions</h3>
                <button className="new-prescription-btn">+ New Prescription</button>
              </div>
              <div className="prescriptions-list">
                {recentPrescriptions.map(prescription => (
                  <div key={prescription.id} className="prescription-item">
                    <div className="prescription-info">
                      <h4>{prescription.medicine} {prescription.dosage}</h4>
                      <p>Patient: {prescription.patient}</p>
                      <p className="frequency">{prescription.frequency}</p>
                      <span className="prescription-date">{prescription.date}</span>
                    </div>
                    <button className="view-prescription-btn">View Prescription</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Messages Panel */}
            <div className="dashboard-card messages-card">
              <div className="card-header">
                <h3>💬 Recent Messages</h3>
                <button className="open-chat-btn" onClick={() => navigate('/doctor/messages')}>Open Chat</button>
              </div>
              <div className="messages-list">
                {recentMessages.map(message => (
                  <div key={message.id} className={`message-item ${message.unread ? 'unread' : ''}`}>
                    <div className="message-content">
                      <h5>{message.patient}</h5>
                      <p>{message.message}</p>
                      <span className="message-time">{message.time}</span>
                    </div>
                    {message.unread && <div className="unread-dot"></div>}
                  </div>
                ))}
              </div>
            </div>

            {/* Analytics Charts */}
            <div className="dashboard-card analytics-card">
              <div className="card-header">
                <h3>📈 Weekly Patient Visits</h3>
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

            {/* Patient Categories Pie Chart */}
            <div className="dashboard-card pie-chart-card">
              <div className="card-header">
                <h3>📊 Patient Categories</h3>
              </div>
              <div className="pie-chart-container">
                <div className="pie-chart">
                  <div className="pie-segment new" style={{ '--percentage': '40%' }}></div>
                  <div className="pie-segment followup" style={{ '--percentage': '35%' }}></div>
                  <div className="pie-segment emergency" style={{ '--percentage': '25%' }}></div>
                </div>
                <div className="pie-legend">
                  <div className="legend-item">
                    <span className="legend-color new"></span>
                    <span>New Patients (40%)</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-color followup"></span>
                    <span>Follow-up (35%)</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-color emergency"></span>
                    <span>Emergency (25%)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="dashboard-footer">
        <p>© 2025 HealthBridge | Secure Digital Healthcare Platform</p>
      </div>
    </div>
  );
};

export default DoctorDashboard;