import React, { useState } from 'react';
import DoctorCard from './DoctorCard';
import DoctorModal from './DoctorModal';
import './DoctorsList.css';

const DoctorsList = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const doctors = [
    {
      id: 1,
      name: 'Dr. Ananya Sharma',
      specialization: 'Cardiologist',
      experience: '10+ years',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      isOnline: true,
      rating: 4.8,
      consultationFee: 500
    },
    {
      id: 2,
      name: 'Dr. Arjun Mehta',
      specialization: 'Neurologist',
      experience: '8+ years',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      isOnline: false,
      rating: 4.6,
      consultationFee: 600
    },
    {
      id: 3,
      name: 'Dr. Riya Patel',
      specialization: 'Dermatologist',
      experience: '12+ years',
      image: 'https://images.unsplash.com/photo-1594824388853-d0c2d8b8b6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      isOnline: true,
      rating: 4.9,
      consultationFee: 450
    },
    {
      id: 4,
      name: 'Dr. Vikram Singh',
      specialization: 'Orthopedist',
      experience: '15+ years',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      isOnline: true,
      rating: 4.7,
      consultationFee: 550
    },
    {
      id: 5,
      name: 'Dr. Priya Gupta',
      specialization: 'Pediatrician',
      experience: '9+ years',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      isOnline: false,
      rating: 4.8,
      consultationFee: 400
    },
    {
      id: 6,
      name: 'Dr. Rajesh Kumar',
      specialization: 'Gastroenterologist',
      experience: '11+ years',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      isOnline: true,
      rating: 4.5,
      consultationFee: 650
    }
  ];

  const handleViewProfile = (doctor) => {
    setSelectedDoctor(doctor);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedDoctor(null);
  };

  return (
    <div className="doctors-list">
      <div className="section-header">
        <h2 className="section-title">Available Doctors</h2>
        <p className="section-subtitle">Choose from our experienced healthcare professionals</p>
      </div>
      
      <div className="doctors-grid">
        {doctors.map((doctor) => (
          <DoctorCard
            key={doctor.id}
            doctor={doctor}
            onViewProfile={() => handleViewProfile(doctor)}
          />
        ))}
      </div>
      
      {showModal && selectedDoctor && (
        <DoctorModal
          doctor={selectedDoctor}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default DoctorsList;