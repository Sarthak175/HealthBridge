import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './DoctorPortal.css';

const DoctorPortal = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [doctorName] = useState('Dr. Michael Chen');
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [notes, setNotes] = useState(localStorage.getItem('doctorNotes') || '');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/landing');
      return;
    }
    
    // Set active menu based on current path
    const path = location.pathname;
    if (path.includes('/patients')) setActiveMenu('patients');
    else if (path.includes('/appointments')) setActiveMenu('appointments');
    else if (path.includes('/prescriptions')) setActiveMenu('prescriptions');
    else if (path.includes('/messages')) setActiveMenu('messages');
    else if (path.includes('/records')) setActiveMenu('records');
    else if (path.includes('/settings')) setActiveMenu('settings');
    else setActiveMenu('dashboard');
  }, [navigate, location]);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠', path: '/doctor/dashboard' },
    { id: 'patients', label: 'My Patients', icon: '👨⚕️', path: '/doctor/patients' },
    { id: 'appointments', label: 'Appointments', icon: '📅', path: '/doctor/appointments' },
    { id: 'prescriptions', label: 'Prescriptions', icon: '💊', path: '/doctor/prescriptions' },
    { id: 'messages', label: 'Messages', icon: '💬', path: '/doctor/messages' },
    { id: 'records', label: 'Medical Records', icon: '📂', path: '/doctor/records' },
    { id: 'settings', label: 'Settings', icon: '⚙️', path: '/doctor/settings' }
  ];

  const todaysAppointments = [
    { id: 1, patient: 'John Doe', time: '09:00 AM', concern: 'Chest Pain', status: 'Confirmed', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face' },
    { id: 2, patient: 'Sarah Wilson', time: '10:30 AM', concern: 'Diabetes Checkup', status: 'Confirmed', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face' },
    { id: 3, patient: 'Robert Johnson', time: '02:00 PM', concern: 'Hypertension', status: 'Pending', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face' },
    { id: 4, patient: 'Maria Garcia', time: '03:30 PM', concern: 'Migraine', status: 'Confirmed', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face' }
  ];

  const myPatients = [
    { id: 1, name: 'Emma Brown', age: 29, lastVisit: '2025-01-18', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face' },
    { id: 2, name: 'David Lee', age: 42, lastVisit: '2025-01-19', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face' },
    { id: 3, name: 'Lisa Chen', age: 35, lastVisit: '2025-01-20', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face' }
  ];

  const recentPrescriptions = [
    { id: 1, patient: 'John Doe', medicine: 'Lisinopril 10mg', date: '2025-01-20' },
    { id: 2, patient: 'Sarah Wilson', medicine: 'Metformin 500mg', date: '2025-01-20' },
    { id: 3, patient: 'Robert Johnson', medicine: 'Amlodipine 5mg', date: '2025-01-19' }
  ];

  const reminders = [
    { id: 1, type: 'follow-up', message: 'Follow-up with John Doe in 2 days', priority: 'high' },
    { id: 2, type: 'lab', message: 'Lab results pending for Sarah Wilson', priority: 'medium' },
    { id: 3, type: 'review', message: 'Review medication for Robert Johnson', priority: 'low' }
  ];

  const handleMenuClick = (item) => {
    setActiveMenu(item.id);
    navigate(item.path);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/landing');
  };

  const saveNotes = () => {
    localStorage.setItem('doctorNotes', notes);
    alert('Notes saved successfully!');
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="doctor-portal">
      {/* Top Navigation */}
      <div className="top-nav">
        <div className="nav-left">
          <h2 className="brand-logo">HealthBridge</h2>
          <div className="search-container">
            <input 
              type="text" 
              placeholder="Search by patient name, ID, or appointment..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button className="search-btn">🔍</button>
          </div>
        </div>
        <div className="nav-right">
          <button className="nav-icon-btn" title="Notifications">
            🔔 <span className="badge">3</span>
          </button>
          <button className="nav-icon-btn" onClick={() => navigate('/doctor/messages')} title="Messages">
            💬 <span className="badge">5</span>
          </button>
          <button className="nav-icon-btn" onClick={() => navigate('/doctor/settings')} title="Settings">
            ⚙️
          </button>
          <div className="profile-dropdown">
            <button 
              className="profile-btn"
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            >
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=40&h=40&fit=crop&crop=face"
                alt="Doctor Profile"
                className="profile-avatar"
              />
            </button>
            {showProfileDropdown && (
              <div className="dropdown-menu">
                <button onClick={() => navigate('/doctor/settings')}>Profile</button>
                <button onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="portal-container">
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
          {/* Dashboard Content */}
          <div className="dashboard-header">
            <h1>{getGreeting()}, {doctorName}</h1>
            <p className="date-info">{getCurrentDate()} • HealthBridge Medical Center</p>
          </div>

          <div className="dashboard-grid">
            {/* Today's Appointments */}
            <div className="dashboard-card appointments-section">
              <div className="card-header">
                <h3>📅 Today's Appointments</h3>
                <button className="view-all-btn" onClick={() => navigate('/doctor/appointments')}>
                  View All
                </button>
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
                    {todaysAppointments.map(appointment => (
                      <tr key={appointment.id}>
                        <td>
                          <div className="patient-info">
                            <img src={appointment.avatar} alt={appointment.patient} className="patient-avatar" />
                            <span>{appointment.patient}</span>
                          </div>
                        </td>
                        <td>{appointment.time}</td>
                        <td>{appointment.concern}</td>
                        <td>
                          <span className={`status-badge ${appointment.status.toLowerCase()}`}>
                            {appointment.status}
                          </span>
                        </td>
                        <td>
                          <button className="action-btn view-btn" onClick={() => navigate(`/doctor/patients/${appointment.id}`)}>
                            View
                          </button>
                          <button className="action-btn consult-btn">
                            Start
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* My Patients Quick Access */}
            <div className="dashboard-card patients-section">
              <div className="card-header">
                <h3>👨⚕️ My Patients</h3>
                <button className="view-all-btn" onClick={() => navigate('/doctor/patients')}>
                  View All
                </button>
              </div>
              <div className="patients-quick-search">
                <input type="text" placeholder="Search patients..." className="patient-search" />
              </div>
              <div className="patients-list">
                {myPatients.map(patient => (
                  <div key={patient.id} className="patient-item">
                    <img src={patient.avatar} alt={patient.name} className="patient-photo" />
                    <div className="patient-details">
                      <h4>{patient.name}</h4>
                      <p>Age: {patient.age}</p>
                      <p>Last visit: {patient.lastVisit}</p>
                    </div>
                    <button className="view-record-btn" onClick={() => navigate(`/doctor/patients/${patient.id}`)}>
                      View Record
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Prescription Center */}
            <div className="dashboard-card prescriptions-section">
              <div className="card-header">
                <h3>💊 Prescription Center</h3>
                <button className="new-prescription-btn" onClick={() => navigate('/doctor/prescriptions/new')}>
                  + New Prescription
                </button>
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

            {/* Reminders & Alerts */}
            <div className="dashboard-card reminders-section">
              <div className="card-header">
                <h3>🔔 Reminders & Alerts</h3>
              </div>
              <div className="reminders-list">
                {reminders.map(reminder => (
                  <div key={reminder.id} className={`reminder-item ${reminder.priority}`}>
                    <div className="reminder-icon">
                      {reminder.type === 'follow-up' && '📅'}
                      {reminder.type === 'lab' && '🧪'}
                      {reminder.type === 'review' && '📋'}
                    </div>
                    <div className="reminder-content">
                      <p>{reminder.message}</p>
                      <span className={`priority-badge ${reminder.priority}`}>
                        {reminder.priority.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes Panel */}
            <div className="dashboard-card notes-section">
              <div className="card-header">
                <h3>📝 Personal Notes</h3>
                <button className="save-notes-btn" onClick={saveNotes}>Save</button>
              </div>
              <div className="notes-content">
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Type your personal reminders here..."
                  className="notes-textarea"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorPortal;