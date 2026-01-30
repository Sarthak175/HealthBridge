import React from 'react';
import './DashboardNavbar.css';

const DashboardNavbar = ({ activeSection, setActiveSection, onLogout }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'doctors', label: 'Doctors', icon: '👨⚕️' },
    { id: 'appointments', label: 'My Appointments', icon: '📅' },
    { id: 'prescriptions', label: 'Prescriptions', icon: '💊' },
    { id: 'chat', label: 'Chat', icon: '💬' }
  ];

  return (
    <nav className="dashboard-navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <div className="logo-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L12 22M2 12L22 12" stroke="#008C95" strokeWidth="3" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="logo-text">HealthBridge</span>
        </div>
        
        <div className="navbar-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </div>
        
        <button onClick={onLogout} className="logout-btn">
          <span>🚪</span>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default DashboardNavbar;