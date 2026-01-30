import React from 'react';
import LoginTabs from './LoginTabs';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Consult Our Trusted Doctors, Book Appointments Instantly
            </h1>
            <p className="hero-subtitle">
              Connecting Patients, Doctors, and Admins Seamlessly — Because Every Health Journey Matters.
            </p>
          </div>
          
          <div className="hero-login">
            <LoginTabs />
          </div>
        </div>
        
        <div className="hero-image">
          <img
            src="https://media.istockphoto.com/id/1410975274/vector/doctor-and-patient.jpg?s=612x612&w=0&k=20&c=2c-bAJXv9DEPSG7Z48qCeeMGA3TvmH0RHKKlhQ-YDds="
            alt="Healthcare professionals providing medical care"
            className="doctor-illustration"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;