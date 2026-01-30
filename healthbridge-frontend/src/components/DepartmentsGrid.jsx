import React, { useState } from 'react';
import './DepartmentsGrid.css';
import DoctorModal from './DoctorModal';
import AppointmentBooking from './AppointmentBooking';

const DepartmentsGrid = () => {
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showBooking, setShowBooking] = useState(false);

  const departments = [
    { name: 'Orthopedics', icon: '🦴', description: 'Bone, joint and muscle care' },
    { name: 'Oncology', icon: '🎗️', description: 'Cancer treatment and care' },
    { name: 'Cardiology', icon: '❤️', description: 'Heart and cardiovascular health' },
    { name: 'Gastroenterology', icon: '🫁', description: 'Digestive system disorders' },
    { name: 'Neurology', icon: '🧠', description: 'Brain and nervous system' },
    { name: 'Nephrology', icon: '🫘', description: 'Kidney and urinary disorders' },
    { name: 'Dentistry', icon: '🦷', description: 'Oral and dental health' },
    { name: 'Ophthalmology', icon: '👁️', description: 'Eye care and vision' },
    { name: 'ENT', icon: '👂', description: 'Ear, nose and throat' },
    { name: 'Gynecology', icon: '👩‍⚕️', description: 'Women\'s health and wellness' },
    { name: 'Pediatrics', icon: '👶', description: 'Children\'s healthcare' },
    { name: 'Pulmonology', icon: '🫁', description: 'Lung and respiratory care' },
    { name: 'General Medicine', icon: '🩺', description: 'Primary healthcare services' },
    { name: 'Dermatology', icon: '🧴', description: 'Skin, hair and nail care' },
    { name: 'Endocrinology', icon: '⚖️', description: 'Hormone and metabolism' },
    { name: 'Psychiatry', icon: '🧘', description: 'Mental health and wellness' }
  ];

  const mockDoctors = {
    'Cardiology': [
      { id: 1, name: 'Dr. Sarah Johnson', qualification: 'MD Cardiology, 15 years exp', fee: '₹800', availability: 'Morning, Evening' },
      { id: 2, name: 'Dr. Michael Chen', qualification: 'MD Cardiology, 12 years exp', fee: '₹750', availability: 'Afternoon, Evening' }
    ],
    'Orthopedics': [
      { id: 3, name: 'Dr. Robert Smith', qualification: 'MS Orthopedics, 18 years exp', fee: '₹900', availability: 'Morning, Afternoon' },
      { id: 4, name: 'Dr. Lisa Brown', qualification: 'MS Orthopedics, 10 years exp', fee: '₹700', availability: 'Evening' }
    ],
    'General Medicine': [
      { id: 5, name: 'Dr. John Davis', qualification: 'MBBS, MD, 20 years exp', fee: '₹500', availability: 'Morning, Afternoon, Evening' },
      { id: 6, name: 'Dr. Emily Wilson', qualification: 'MBBS, MD, 8 years exp', fee: '₹450', availability: 'Morning, Evening' }
    ]
  };

  const handleViewDoctors = (department) => {
    setSelectedDepartment(department);
  };

  const handleBookAppointment = (doctor) => {
    setSelectedDoctor(doctor);
    setShowBooking(true);
    setSelectedDepartment(null);
  };

  const handleCloseModal = () => {
    setSelectedDepartment(null);
    setSelectedDoctor(null);
    setShowBooking(false);
  };

  return (
    <div className="departments-container">
      <h2>Our Departments</h2>
      <div className="departments-grid">
        {departments.map((dept, index) => (
          <div key={index} className="department-card">
            <div className="department-icon">{dept.icon}</div>
            <h3>{dept.name}</h3>
            <p>{dept.description}</p>
            <button 
              className="view-doctors-btn"
              onClick={() => handleViewDoctors(dept)}
            >
              View Doctors
            </button>
          </div>
        ))}
      </div>

      {selectedDepartment && (
        <DoctorModal 
          department={selectedDepartment}
          doctors={mockDoctors[selectedDepartment.name] || []}
          onClose={handleCloseModal}
          onBookAppointment={handleBookAppointment}
        />
      )}

      {showBooking && selectedDoctor && (
        <AppointmentBooking 
          doctor={selectedDoctor}
          department={selectedDepartment?.name}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default DepartmentsGrid;