import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './ElegantLogin.css';

const ElegantLogin = () => {
  const [activeTab, setActiveTab] = useState('USER');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const navigate = useNavigate();

  const tabs = [
    { id: 'USER', label: 'Patient' },
    { id: 'DOCTOR', label: 'Doctor' },
    { id: 'ADMIN', label: 'Admin' }
  ];

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await authAPI.login(formData);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', response.data.role);
      
      const role = response.data.role;
      if (role === 'ROLE_USER') {
        navigate('/patient/dashboard');
      } else if (role === 'ROLE_DOCTOR') {
        navigate('/doctor/dashboard');
      } else {
        navigate('/home');
      }
    } catch (error) {
      alert('Login failed: ' + (error.response?.data?.message || 'Please check your credentials'));
    }
    setLoading(false);
  };

  if (showRegister) {
    return <RegisterForm onBack={() => setShowRegister(false)} />;
  }

  return (
    <div className="elegant-login-container">
      <div className="login-wrapper">
        {/* Left Side - Login Form */}
        <div className="login-section">
          <div className="login-card-elegant">
            {/* Logo and Header */}
            <div className="login-header">
              <div className="logo-section">
                <div className="logo-icon">🏥</div>
                <h1 className="brand-title">HealthBridge</h1>
              </div>
              <p className="tagline">The Best Medical Services at Your Fingertips</p>
            </div>

            {/* Role Tabs */}
            <div className="role-tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`role-tab ${activeTab === tab.id ? 'active' : ''}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="elegant-form">
              <div className="input-group">
                <div className="input-wrapper">
                  <div className="input-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2"/>
                      <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="elegant-input"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              <div className="input-group">
                <div className="input-wrapper">
                  <div className="input-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="12" cy="16" r="1" fill="currentColor"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="elegant-input"
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="elegant-login-btn"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>

            {/* Register Link */}
            <div className="register-section">
              <p className="register-text">
                New here?{' '}
                <button
                  type="button"
                  onClick={() => setShowRegister(true)}
                  className="register-link"
                >
                  Register now
                </button>
              </p>
            </div>

            {/* Footer */}
            <div className="login-footer">
              <p>Secure Healthcare Access | © 2025 HealthBridge</p>
            </div>
          </div>
        </div>

        {/* Right Side - Healthcare Image */}
        <div className="image-section">
          <div className="image-container">
            <img
              src="https://thumbs.dreamstime.com/b/doctor-white-coat-stethoscope-talking-to-older-man-senior-patient-sitting-wooden-chair-his-legs-crossed-326255894.jpg"
              alt="Modern healthcare technology and patient care"
              className="healthcare-image"
            />
            <div className="image-overlay">
              <div className="overlay-content">
                {/* <h3>Quality Healthcare</h3>
                <p>Connecting you with trusted medical professionals</p> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const RegisterForm = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'ROLE_USER',
    specialization: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authAPI.register(formData);
      const loginResponse = await authAPI.login({
        email: formData.email,
        password: formData.password
      });
      
      localStorage.setItem('token', loginResponse.data.token);
      localStorage.setItem('role', loginResponse.data.role);
      
      const role = loginResponse.data.role;
      if (role === 'ROLE_USER') {
        navigate('/patient/dashboard');
      } else if (role === 'ROLE_DOCTOR') {
        navigate('/doctor/dashboard');
      } else {
        navigate('/home');
      }
    } catch (error) {
      alert('Registration failed: ' + (error.response?.data || error.message || 'Please try again'));
    }
    setLoading(false);
  };

  return (
    <div className="elegant-login-container">
      <div className="login-wrapper">
        <div className="login-section">
          <div className="login-card-elegant">
            <div className="login-header">
              <div className="logo-section">
                <div className="logo-icon">🏥</div>
                <h1 className="brand-title">HealthBridge</h1>
              </div>
              <p className="tagline">Create Your Healthcare Account</p>
            </div>

            <form onSubmit={handleRegister} className="elegant-form">
              <div className="input-group">
                <div className="input-wrapper">
                  <div className="input-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="elegant-input"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <div className="input-group">
                <div className="input-wrapper">
                  <div className="input-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2"/>
                      <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="elegant-input"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              <div className="input-group">
                <div className="input-wrapper">
                  <div className="input-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="12" cy="16" r="1" fill="currentColor"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="elegant-input"
                    placeholder="Create a secure password"
                  />
                </div>
              </div>

              <div className="input-group">
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="elegant-select"
                >
                  <option value="ROLE_USER">Patient</option>
                  <option value="ROLE_DOCTOR">Doctor</option>
                  <option value="ROLE_ADMIN">Admin</option>
                </select>
              </div>

              {formData.role === 'ROLE_DOCTOR' && (
                <div className="input-group">
                  <div className="input-wrapper">
                    <div className="input-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                    </div>
                    <input
                      type="text"
                      required
                      value={formData.specialization}
                      onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                      className="elegant-input"
                      placeholder="Enter your medical specialization"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="elegant-login-btn"
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            <div className="register-section">
              <p className="register-text">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={onBack}
                  className="register-link"
                >
                  Sign in here
                </button>
              </p>
            </div>

            <div className="login-footer">
              <p>Secure Healthcare Access | © 2025 HealthBridge</p>
            </div>
          </div>
        </div>

        <div className="image-section">
          <div className="image-container">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Modern healthcare facility"
              className="healthcare-image"
            />
            <div className="image-overlay">
              <div className="overlay-content">
                <h3>Join HealthBridge</h3>
                <p>Start your journey to better healthcare today</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ElegantLogin;