import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const services = [
    { icon: '🩺', title: 'General Medicine', description: 'Comprehensive primary healthcare services' },
    { icon: '❤️', title: 'Cardiology', description: 'Heart and cardiovascular care' },
    { icon: '🧠', title: 'Neurology', description: 'Brain and nervous system treatment' },
    { icon: '👶', title: 'Pediatrics', description: 'Specialized care for children' },
    { icon: '🦴', title: 'Orthopedics', description: 'Bone and joint specialists' }
  ];

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-brand">
            <div className="brand-icon">🏥</div>
            <span className="brand-text">HealthBridge</span>
          </Link>
          
          <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/services" className="nav-link">Services</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </div>
          
          <div className="nav-actions">
            <Link to="/login" className="login-btn">
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Your Partner In<br />
              Health and Wellness
            </h1>
            <p className="hero-subtitle">
              We provide comprehensive healthcare services with experienced medical professionals dedicated to your wellbeing and recovery.
            </p>
            <button className="cta-button">
              BOOK AN APPOINTMENT
            </button>
          </div>
          <div className="hero-image">
            <div className="decorative-shapes">
              <div className="shape circle-1"></div>
              <div className="shape circle-2"></div>
              <div className="shape plus-1">+</div>
              <div className="shape plus-2">+</div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Smiling medical professional"
              className="hero-img"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="services-container">
          <div className="section-header">
            <h2 className="section-title">Our Healthcare Service</h2>
            <p className="section-subtitle">Comprehensive medical care tailored to your needs</p>
          </div>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <div className="service-content">
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;