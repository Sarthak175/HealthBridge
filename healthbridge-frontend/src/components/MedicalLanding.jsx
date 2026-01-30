import React, { useState } from 'react';
import './MedicalLanding.css';

const MedicalLanding = () => {
  const [appointmentForm, setAppointmentForm] = useState({
    department: '',
    doctor: '',
    name: '',
    phone: ''
  });

  const departments = [
    'Cardiology',
    'Neurology', 
    'Orthopedics',
    'Pediatrics',
    'Dermatology'
  ];

  const doctors = {
    'Cardiology': ['Dr. Priya Sharma', 'Dr. Rajesh Kumar'],
    'Neurology': ['Dr. Anita Patel', 'Dr. Vikram Singh'],
    'Orthopedics': ['Dr. Meera Joshi', 'Dr. Arjun Reddy'],
    'Pediatrics': ['Dr. Kavya Nair', 'Dr. Rohit Gupta'],
    'Dermatology': ['Dr. Sneha Iyer', 'Dr. Amit Verma']
  };

  const handleFormChange = (field, value) => {
    setAppointmentForm(prev => ({
      ...prev,
      [field]: value,
      ...(field === 'department' && { doctor: '' })
    }));
  };

  const handleBookAppointment = (e) => {
    e.preventDefault();
    alert('Appointment booked successfully!');
  };

  return (
    <div className="medical-landing">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-icon">🏥</span>
            <span className="logo-text">HealthBridge</span>
          </div>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#news">News</a>
            <a href="#contact">Contact</a>
          </div>
          <button className="emergency-btn">
            📞 Emergency: +91 1800-HEALTH
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">The Best Medical Services</h1>
            <p className="hero-description">
              We provide world-class healthcare services with experienced doctors, 
              modern facilities, and compassionate care. Your health is our priority, 
              and we're committed to delivering excellence in every aspect of medical treatment.
            </p>
            <button className="read-more-btn">Read More</button>
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              alt="Medical team of professional doctors"
              className="doctor-team-image"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="services-container">
          <div className="service-box">
            <h3>Opening Hours</h3>
            <table className="hours-table">
              <tbody>
                <tr>
                  <td>Monday - Friday</td>
                  <td>8:00 AM - 8:00 PM</td>
                </tr>
                <tr>
                  <td>Saturday</td>
                  <td>9:00 AM - 6:00 PM</td>
                </tr>
                <tr>
                  <td>Sunday</td>
                  <td>10:00 AM - 4:00 PM</td>
                </tr>
                <tr>
                  <td>Emergency</td>
                  <td>24/7 Available</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="service-box emergency-box">
            <h3>Emergency</h3>
            <p>
              Our emergency department is available 24/7 to provide immediate 
              medical care when you need it most. Don't hesitate to contact us 
              in case of any medical emergency.
            </p>
            <div className="emergency-contact">
              <strong>📞 +91 1800-HEALTH</strong>
            </div>
          </div>

          <div className="service-box">
            <h3>Make an Appointment</h3>
            <form onSubmit={handleBookAppointment} className="appointment-form">
              <select 
                value={appointmentForm.department}
                onChange={(e) => handleFormChange('department', e.target.value)}
                required
              >
                <option value="">Select Department</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>

              <select 
                value={appointmentForm.doctor}
                onChange={(e) => handleFormChange('doctor', e.target.value)}
                disabled={!appointmentForm.department}
                required
              >
                <option value="">Select Doctor</option>
                {appointmentForm.department && doctors[appointmentForm.department]?.map(doctor => (
                  <option key={doctor} value={doctor}>{doctor}</option>
                ))}
              </select>

              <input 
                type="text"
                placeholder="Name"
                value={appointmentForm.name}
                onChange={(e) => handleFormChange('name', e.target.value)}
                required
              />

              <input 
                type="tel"
                placeholder="Phone No"
                value={appointmentForm.phone}
                onChange={(e) => handleFormChange('phone', e.target.value)}
                required
              />

              <button type="submit" className="book-btn">
                Book Appointment
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MedicalLanding;