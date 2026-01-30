import React from 'react';
import { useNavigate } from 'react-router-dom';
import './SpecialtiesGrid.css';

const SpecialtiesGrid = () => {
  const navigate = useNavigate();

  const specialties = [
    {
      name: 'Orthopedics',
      icon: '🦴',
      color: '#FDE68A',
      description: 'Bone, Joint & Muscle Care'
    },
    {
      name: 'Oncology',
      icon: '🎗️',
      color: '#A7F3D0',
      description: 'Cancer Treatment & Care'
    },
    {
      name: 'Cardiology',
      icon: '❤️',
      color: '#FECACA',
      description: 'Heart & Cardiovascular Care'
    },
    {
      name: 'Gastroenterology',
      icon: '🫁',
      color: '#BAE6FD',
      description: 'Digestive System Care'
    },
    {
      name: 'Neurology',
      icon: '🧠',
      color: '#DDD6FE',
      description: 'Brain & Nervous System'
    },
    {
      name: 'Nephrology',
      icon: '👨‍⚕️',
      color: '#BFDBFE',
      description: 'Kidney & Urinary Care'
    }
  ];

  const handleSpecialtyClick = (specialty) => {
    const userRole = localStorage.getItem('role');
    if (userRole === 'ROLE_USER') {
      navigate('/book-appointment', { state: { specialty: specialty.name } });
    } else {
      alert(`${specialty.name} department - Learn more about our services`);
    }
  };

  return (
    <section className="specialties-section">
      <div className="specialties-container">
        <div className="section-header">
          <h2 className="section-title">Centres of Excellence</h2>
          <p className="section-subtitle">
            World-class medical care across multiple specialties with experienced healthcare professionals
          </p>
        </div>
        
        <div className="specialties-grid">
          {specialties.map((specialty, index) => (
            <div
              key={specialty.name}
              className="specialty-card"
              style={{ backgroundColor: specialty.color }}
              onClick={() => handleSpecialtyClick(specialty)}
            >
              <div className="specialty-icon">{specialty.icon}</div>
              <h3 className="specialty-name">{specialty.name}</h3>
              <p className="specialty-description">{specialty.description}</p>
              <div className="card-hover-indicator">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialtiesGrid;