import React, { useState } from 'react';
import './ModernPatientDashboard.css';

const ModernPatientDashboard = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard');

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
    { id: 'appointment', label: 'Appointment', icon: '📅' },
    { id: 'appointmentPage', label: 'Appointment Page', icon: '📋' },
    { id: 'payment', label: 'Payment', icon: '💳' },
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
    { id: 'logout', label: 'Logout', icon: '🚪' }
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="doctor-profile">
            <img 
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=60&h=60&fit=crop&crop=face" 
              alt="Dr. Martin Deo" 
              className="profile-avatar"
            />
            <div className="profile-info">
              <h3>Dr. Martin Deo</h3>
              <p>MBBS, FCPS</p>
            </div>
          </div>
        </div>
        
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
        {/* Top Bar */}
        <div className="top-bar">
          <h1 className="page-title">Dashboard</h1>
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
              <h3>Total Patients</h3>
              <p className="stat-number">2000+</p>
              <span className="stat-subtitle">Till Today</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">🏥</div>
            <div className="stat-content">
              <h3>Today's Patients</h3>
              <p className="stat-number">68</p>
              <span className="stat-subtitle">21 Dec 2021</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-content">
              <h3>Today's Appointments</h3>
              <p className="stat-number">85</p>
              <span className="stat-subtitle">21 Dec 2021</span>
            </div>
          </div>
        </div>

        {/* Middle Section */}
        <div className="middle-section">
          {/* Patient Summary Chart */}
          <div className="chart-card">
            <h3>Patient Summary</h3>
            <div className="css-pie-chart">
              <div className="pie-segment pie-new" style={{transform: 'rotate(0deg)'}}></div>
              <div className="pie-segment pie-old" style={{transform: 'rotate(126deg)'}}></div>
              <div className="pie-segment pie-total" style={{transform: 'rotate(288deg)'}}></div>
              <div className="pie-center">Patients</div>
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

          {/* Today's Appointments */}
          <div className="appointments-card">
            <h3>Today's Appointments</h3>
            <div className="appointments-list">
              {todayAppointments.map(appointment => (
                <div key={appointment.id} className="appointment-item">
                  <img src={appointment.avatar} alt={appointment.name} className="patient-avatar" />
                  <div className="appointment-info">
                    <h4>{appointment.name}</h4>
                    <p>{appointment.diagnosis}</p>
                  </div>
                  <span className="appointment-time">{appointment.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Next Patient Details */}
          <div className="patient-details-card">
            <h3>Next Patient Details</h3>
            <div className="patient-info">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face" 
                alt="Patient" 
                className="patient-photo"
              />
              <div className="patient-data">
                <h4>John Smith</h4>
                <p><strong>ID:</strong> P001234</p>
                <p><strong>DOB:</strong> 15/03/1985</p>
                <p><strong>Sex:</strong> Male</p>
                <p><strong>Weight:</strong> 75kg</p>
                <p><strong>Height:</strong> 5'10"</p>
                <p><strong>Appointment:</strong> 21 Dec 2021, 9:00 AM</p>
              </div>
            </div>
            <div className="patient-actions">
              <button className="btn-primary">View Documents</button>
              <button className="btn-secondary">Start Chat</button>
            </div>
            <div className="patient-conditions">
              <span className="condition-pill">Asthma</span>
              <span className="condition-pill">Hypertension</span>
              <span className="condition-pill">Fever</span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bottom-section">
          {/* Patient Review */}
          <div className="review-card">
            <h3>Patient Review</h3>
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

          {/* Appointment Requests */}
          <div className="requests-card">
            <h3>Appointment Requests</h3>
            {appointmentRequests.map((request, index) => (
              <div key={index} className="request-item">
                <div className="request-avatar">👤</div>
                <div className="request-info">
                  <h4>{request.name}</h4>
                  <p>{request.issue}</p>
                </div>
                <button className="btn-small">Accept</button>
              </div>
            ))}
          </div>

          {/* Calendar */}
          <div className="calendar-card">
            <h3>December 2021</h3>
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

export default ModernPatientDashboard;