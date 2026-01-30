import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './PatientDashboard.css';

const UserDashboard = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    
    if (!token) {
      navigate('/landing');
      return;
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/landing');
  };

  const pieData = [
    { name: 'New Patients', value: 35, color: '#1976d2' },
    { name: 'Old Patients', value: 45, color: '#42a5f5' },
    { name: 'Total Patients', value: 20, color: '#90caf9' }
  ];

  const reviewData = [
    { name: 'Excellent', value: 85 },
    { name: 'Great', value: 70 },
    { name: 'Good', value: 60 },
    { name: 'Average', value: 40 }
  ];

  const todayAppointments = [
    { id: 1, name: 'John Smith', diagnosis: 'Regular Checkup', time: '09:00 AM', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face' },
    { id: 2, name: 'Sarah Johnson', diagnosis: 'Cardiology', time: '10:30 AM', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face' },
    { id: 3, name: 'Mike Wilson', diagnosis: 'Orthopedics', time: '02:00 PM', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face' },
    { id: 4, name: 'Emma Davis', diagnosis: 'Dermatology', time: '03:30 PM', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face' }
  ];

  const appointmentRequests = [
    { name: 'Alex Brown', issue: 'Fever & Headache' },
    { name: 'Lisa White', issue: 'Back Pain' },
    { name: 'Tom Green', issue: 'Skin Allergy' }
  ];

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'appointments', label: 'Appointments', icon: '📅' },
    { id: 'payments', label: 'Payments', icon: '💳' },
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
    { id: 'logout', label: 'Logout', icon: '🚪' }
  ];

  const handleMenuClick = (menuId) => {
    if (menuId === 'logout') {
      handleLogout();
    } else if (menuId === 'appointments') {
      navigate('/book-appointment');
    } else {
      setActiveMenu(menuId);
    }
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="doctor-profile">
            <img 
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=60&h=60&fit=crop&crop=face" 
              alt="Patient Profile" 
              className="profile-avatar"
            />
            <div className="profile-info">
              <h3>John Patient</h3>
              <p>Patient ID: P001</p>
            </div>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item.id)}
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
        {/* Top Bar */}
        <div className="top-bar">
          <h1 className="page-title">Patient Dashboard</h1>
          <div className="top-bar-actions">
            <div className="search-bar">
              <input type="text" placeholder="Search..." />
              <span className="search-icon">🔍</span>
            </div>
            <button className="icon-btn">🔔</button>
            <button className="icon-btn">💬</button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3>My Appointments</h3>
              <p className="stat-number">12</p>
              <span className="stat-subtitle">Total Booked</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">🏥</div>
            <div className="stat-content">
              <h3>Completed Visits</h3>
              <p className="stat-number">8</p>
              <span className="stat-subtitle">This Year</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-content">
              <h3>Upcoming</h3>
              <p className="stat-number">2</p>
              <span className="stat-subtitle">Next 30 Days</span>
            </div>
          </div>
        </div>

        {/* Middle Section */}
        <div className="middle-section">
          {/* Health Summary Chart */}
          <div className="chart-card">
            <h3>Health Summary</h3>
            <div className="css-pie-chart">
              <div className="pie-center">Health</div>
            </div>
            <div className="chart-legend">
              {pieData.map((item, index) => (
                <div key={index} className="legend-item">
                  <span className="legend-color" style={{backgroundColor: item.color}}></span>
                  <span>{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
          </div>

          {/* My Appointments */}
          <div className="appointments-card">
            <h3>My Appointments</h3>
            <div className="appointments-list">
              {todayAppointments.map(appointment => (
                <div key={appointment.id} className="appointment-item">
                  <img src={appointment.avatar} alt={appointment.name} className="patient-avatar" />
                  <div className="appointment-info">
                    <h4>Dr. {appointment.name}</h4>
                    <p>{appointment.diagnosis}</p>
                  </div>
                  <span className="appointment-time">{appointment.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="patient-details-card">
            <h3>Quick Actions</h3>
            <div className="patient-info">
              <img 
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=80&h=80&fit=crop&crop=face" 
                alt="Healthcare" 
                className="patient-photo"
              />
              <div className="patient-data">
                <h4>HealthBridge Services</h4>
                <p><strong>Book:</strong> New Appointment</p>
                <p><strong>View:</strong> Medical Records</p>
                <p><strong>Chat:</strong> With Doctors</p>
                <p><strong>Access:</strong> Lab Reports</p>
                <p><strong>Manage:</strong> Prescriptions</p>
              </div>
            </div>
            <div className="patient-actions">
              <button className="btn-primary" onClick={() => navigate('/book-appointment')}>Book Appointment</button>
              <button className="btn-secondary" onClick={() => navigate('/my-appointments')}>View Records</button>
            </div>
            <div className="patient-conditions">
              <span className="condition-pill">Cardiology</span>
              <span className="condition-pill">Neurology</span>
              <span className="condition-pill">General</span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bottom-section">
          {/* Health Metrics */}
          <div className="review-card">
            <h3>Health Metrics</h3>
            {reviewData.map((item, index) => (
              <div key={index} className="review-item">
                <span className="review-label">{item.name}</span>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{width: `${item.value}%`}}
                  ></div>
                </div>
                <span className="review-percentage">{item.value}%</span>
              </div>
            ))}
          </div>

          {/* Recent Activities */}
          <div className="requests-card">
            <h3>Recent Activities</h3>
            {appointmentRequests.map((request, index) => (
              <div key={index} className="request-item">
                <div className="request-avatar">📋</div>
                <div className="request-info">
                  <h4>{request.name}</h4>
                  <p>{request.issue}</p>
                </div>
                <button className="btn-small">View</button>
              </div>
            ))}
          </div>

          {/* Calendar */}
          <div className="calendar-card">
            <h3>January 2025</h3>
            <div className="calendar-grid">
              <div className="calendar-header">
                <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
              </div>
              <div className="calendar-body">
                {Array.from({length: 31}, (_, i) => (
                  <div key={i} className={`calendar-day ${i === 20 ? 'today' : ''}`}>
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;