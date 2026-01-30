import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './LoginTabs.css';

const LoginTabs = () => {
  const [activeTab, setActiveTab] = useState('USER');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const navigate = useNavigate();

  const tabs = [
    { id: 'USER', label: 'User' },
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
        navigate('/patient-dashboard');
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
    <div className="login-card">
      <div className="login-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleLogin} className="login-form">
        <div className="form-group">
          <label htmlFor="email" className="form-label">Email</label>
          <input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="form-input"
            placeholder="Enter your email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            id="password"
            type="password"
            required
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            className="form-input"
            placeholder="Enter your password"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="login-button"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <div className="register-link">
        <p>
          New here?{' '}
          <button
            type="button"
            onClick={() => setShowRegister(true)}
            className="link-button"
          >
            Register now
          </button>
        </p>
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
      const response = await authAPI.register(formData);
      console.log('Registration response:', response);
      
      // Auto-login after successful registration
      const loginResponse = await authAPI.login({
        email: formData.email,
        password: formData.password
      });
      
      localStorage.setItem('token', loginResponse.data.token);
      localStorage.setItem('role', loginResponse.data.role);
      
      // Navigate based on role
      const role = loginResponse.data.role;
      if (role === 'ROLE_USER') {
        navigate('/patient-dashboard');
      } else if (role === 'ROLE_DOCTOR') {
        navigate('/doctor-dashboard');
      } else if (role === 'ROLE_ADMIN') {
        navigate('/admin-dashboard');
      } else {
        navigate('/home');
      }
    } catch (error) {
      console.error('Registration error:', error);
      alert('Registration failed: ' + (error.response?.data || error.message || 'Please try again'));
    }
    setLoading(false);
  };

  return (
    <div className="login-card">
      <div className="register-header">
        <h3>Create Account</h3>
      </div>

      <form onSubmit={handleRegister} className="login-form">
        <div className="form-group">
          <label htmlFor="name" className="form-label">Full Name</label>
          <input
            id="name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="form-input"
            placeholder="Enter your full name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">Email</label>
          <input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="form-input"
            placeholder="Enter your email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            id="password"
            type="password"
            required
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            className="form-input"
            placeholder="Create a password"
          />
        </div>

        <div className="form-group">
          <label htmlFor="role" className="form-label">Role</label>
          <select
            id="role"
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
            className="form-input"
          >
            <option value="ROLE_USER">Patient</option>
            <option value="ROLE_DOCTOR">Doctor</option>
            <option value="ROLE_ADMIN">Admin</option>
          </select>
        </div>

        {formData.role === 'ROLE_DOCTOR' && (
          <div className="form-group">
            <label htmlFor="specialization" className="form-label">Specialization</label>
            <input
              id="specialization"
              type="text"
              required
              value={formData.specialization}
              onChange={(e) => setFormData({...formData, specialization: e.target.value})}
              className="form-input"
              placeholder="Enter your specialization"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="login-button"
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <div className="register-link">
        <p>
          Already have an account?{' '}
          <button
            type="button"
            onClick={onBack}
            className="link-button"
          >
            Sign in here
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginTabs;