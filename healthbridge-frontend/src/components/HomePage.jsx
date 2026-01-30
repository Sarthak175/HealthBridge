import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const [userRole, setUserRole] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    
    if (!token) {
      navigate('/');
      return;
    }
    
    setUserRole(role);
  }, [navigate]);



  const medicalDepartments = [
    { name: 'Cardiology', icon: '❤️', description: 'Heart & Cardiovascular Care' },
    { name: 'Neurology', icon: '🧠', description: 'Brain & Nervous System' },
    { name: 'Orthopedics', icon: '🦴', description: 'Bone & Joint Care' },
    { name: 'Pediatrics', icon: '👶', description: 'Children Healthcare' },
    { name: 'Dermatology', icon: '🧴', description: 'Skin & Hair Care' },
    { name: 'Ophthalmology', icon: '👁️', description: 'Eye Care Specialists' },
    { name: 'ENT', icon: '👂', description: 'Ear, Nose & Throat' },
    { name: 'Gastroenterology', icon: '🫁', description: 'Digestive System' },
    { name: 'Oncology', icon: '🎗️', description: 'Cancer Treatment' },
    { name: 'Psychiatry', icon: '🧘', description: 'Mental Health' },
    { name: 'Gynecology', icon: '🤱', description: 'Women Health' },
    { name: 'Pulmonology', icon: '🫁', description: 'Lung & Respiratory' }
  ];

  const handleDepartmentClick = (departmentName) => {
    navigate(`/department/${departmentName.toLowerCase()}`);
  };

  return (
    <div className="homepage">


      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Your Health, Our Priority
            </h1>
            <p className="hero-subtitle">
              Connect with trusted doctors and book appointments instantly
            </p>
            <button 
              className="cta-button"
              onClick={() => navigate('/book-appointment')}
            >
              Book Appointment
            </button>
            
            {userRole === 'ROLE_USER' && (
              <div className="hero-actions">
                <button 
                  onClick={() => navigate('/book-appointment')}
                  className="cta-button primary"
                >
                  Book Appointment Now
                </button>
                <button 
                  onClick={() => navigate('/my-appointments')}
                  className="cta-button secondary"
                >
                  View My Appointments
                </button>
              </div>
            )}
          </div>
          
          <div className="hero-image">
            <div className="floating-card card-1">
              <div className="card-icon">👨⚕️</div>
              <div className="card-text">Expert Doctors</div>
            </div>
            <div className="floating-card card-2">
              <div className="card-icon">📅</div>
              <div className="card-text">Easy Booking</div>
            </div>
            <div className="floating-card card-3">
              <div className="card-icon">🏥</div>
              <div className="card-text">Quality Care</div>
            </div>
          </div>
        </div>
      </section>

      {/* Centres of Excellence */}
      <section className="specialties-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Medical Departments</h2>
            <p className="section-subtitle">
              Click on any department to view available doctors and book appointments
            </p>
          </div>
          
          <div className="departments-grid">
            {medicalDepartments.map((dept) => (
              <div
                key={dept.name}
                className="department-card"
                onClick={() => handleDepartmentClick(dept.name)}
              >
                <div className="department-header">
                  <div className="department-icon">{dept.icon}</div>
                  <h3 className="department-name">{dept.name}</h3>
                  <p className="department-description">{dept.description}</p>
                </div>
                <button className="view-doctors-btn">View Doctors</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="section-container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Expert Doctors</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50k+</div>
              <div className="stat-label">Happy Patients</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support Available</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <div className="brand-icon">🏥</div>
            <span className="brand-text">HealthBridge</span>
          </div>
          <p className="footer-text">
            Your trusted healthcare companion for a better tomorrow
          </p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#contact">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;