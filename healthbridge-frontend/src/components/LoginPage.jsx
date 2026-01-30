import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './LoginPage.css';

const LoginPage = () => {
  const [activeTab, setActiveTab] = useState('USER');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const navigate = useNavigate();

  const tabs = [
    { id: 'USER', label: 'User (Patient)', icon: '' },
    { id: 'DOCTOR', label: 'Doctor', icon: '' },
  ];

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await authAPI.login(formData);
      const { token, role } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);

      if (role === 'ROLE_DOCTOR' || role === 'doctor') {
        navigate('/doctor/dashboard');
      } else if (role === 'ROLE_USER' || role === 'user' || role === 'patient') {
        navigate('/user/dashboard');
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
    <div className="page-wrapper">
      <div className="login-card">
        <div className="left-section">
          <div className="brand">
            <div className="logo-icon">🏥</div>
            <h1>HealthBridge</h1>
          </div>
          <h2 className="headline">The Best <span>Medical Services</span></h2>
          <p className="subtext">
            Welcome back! Please sign in to continue your healthcare journey.
          </p>

          <div className="tab-container">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab ${activeTab === tab.id ? 'active' : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="form">
            <label>Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Enter your email"
              required
            />

            <label>Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Enter your password"
              required
            />

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Signing In...' : 'Login'}
            </button>
          </form>

          <p className="switch">
            New here?{' '}
            <button className="link" onClick={() => setShowRegister(true)}>
              Register now
            </button>
          </p>
        </div>

        <div className="right-section">
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            alt="Doctors reviewing patient X-ray"
          />
          <div className="overlay">
            <h3>Professional Healthcare at Your Fingertips</h3>
            <p>Connect with trusted doctors and manage your health journey with confidence.</p>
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
    specialization: '',
  });
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authAPI.register(formData);
      alert('Registration successful! Please login with your credentials.');
      onBack();
    } catch (error) {
      alert('Registration failed: ' + (error.response?.data?.message || 'Please try again'));
    }
    setLoading(false);
  };

  return (
    <div className="page-wrapper">
      <div className="register-card">
        <div className="brand">
          <div className="logo-icon">🏥</div>
          <h1>HealthBridge</h1>
        </div>
        <h2 className="headline">Create Your Account</h2>

        <form onSubmit={handleRegister} className="form">
          <label>Full Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            placeholder="Create a strong password"
            required
          />

          <label>Role</label>
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          >
            <option value="ROLE_USER">Patient</option>
            <option value="ROLE_DOCTOR">Doctor</option>
          </select>

          {formData.role === 'ROLE_DOCTOR' && (
            <>
              <label>Specialization</label>
              <input
                type="text"
                value={formData.specialization}
                onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                placeholder="Enter your specialization"
                required
              />
            </>
          )}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="switch">
          Already have an account?{' '}
          <button className="link" onClick={onBack}>
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
