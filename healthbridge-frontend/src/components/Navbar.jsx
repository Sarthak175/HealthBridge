import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const userRole = localStorage.getItem('role');
  const isLoggedIn = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/landing');
  };

  const getDashboardLink = () => {
    const normalizedRole = userRole?.replace('ROLE_', '').toLowerCase();
    if (normalizedRole === 'doctor') {
      return '/doctor/dashboard';
    } else if (normalizedRole === 'user' || normalizedRole === 'patient') {
      return '/user/dashboard';
    }
    return '/home';
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          <div className="brand-icon">🏥</div>
          <span className="brand-text">HealthBridge</span>
        </Link>
        
        <div className="nav-links">
          {isLoggedIn ? (
            <>
              <Link to={getDashboardLink()} className={`nav-link ${location.pathname.includes('dashboard') ? 'active' : ''}`}>
                Dashboard
              </Link>
              <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>About</Link>
              <Link to="/services" className={`nav-link ${location.pathname === '/services' ? 'active' : ''}`}>Services</Link>
              <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>Contact</Link>
            </>
          ) : (
            <>
              <Link to="/" className={`nav-link ${location.pathname === '/' || location.pathname === '/home' ? 'active' : ''}`}>Home</Link>
              <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>About</Link>
              <Link to="/services" className={`nav-link ${location.pathname === '/services' ? 'active' : ''}`}>Services</Link>
              <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>Contact</Link>
            </>
          )}
        </div>
        
        <div className="nav-actions">
          {isLoggedIn ? (
            <>
              <span className="user-info">
                Welcome, {userRole?.replace('ROLE_', '').replace('doctor', 'Dr.').replace('patient', 'Patient')}
              </span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <Link to="/landing" className="login-link">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;