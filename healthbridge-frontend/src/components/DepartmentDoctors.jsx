import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import BookingModal from './BookingModal';
import './DepartmentDoctors.css';

const DepartmentDoctors = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showTimeSlots, setShowTimeSlots] = useState(null);

  useEffect(() => {
    const mockDoctors = [
      {
        id: 1,
        name: 'Dr. Priya Sharma',
        gender: '👩⚕️',
        qualification: 'MD, MBBS',
        experience: 12,
        fee: 1200,
        photo: '👩⚕️',
        availability: [
          { slot: 'Morning', times: ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM'] },
          { slot: 'Afternoon', times: ['1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM'] }
        ]
      },
      {
        id: 2,
        name: 'Dr. Rajesh Kumar',
        gender: '👨⚕️',
        qualification: 'MD, PhD',
        experience: 8,
        fee: 1000,
        photo: '👨⚕️',
        availability: [
          { slot: 'Afternoon', times: ['2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM'] },
          { slot: 'Evening', times: ['5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM'] }
        ]
      },
      {
        id: 3,
        name: 'Dr. Anita Patel',
        gender: '👩⚕️',
        qualification: 'MBBS, MS',
        experience: 15,
        fee: 1500,
        photo: '👩⚕️',
        availability: [
          { slot: 'Morning', times: ['8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM'] },
          { slot: 'Evening', times: ['6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM'] }
        ]
      }
    ];
    setDoctors(mockDoctors);
  }, [name]);

  const handleBookAppointment = (doctor) => {
    setSelectedDoctor(doctor);
    setShowBookingModal(true);
  };

  const handleTimeSlotClick = (doctorId, slot) => {
    setShowTimeSlots(showTimeSlots === `${doctorId}-${slot}` ? null : `${doctorId}-${slot}`);
  };

  const handleTimeSelection = (doctor, time) => {
    // Show success toast
    const toast = document.createElement('div');
    toast.className = 'success-toast';
    toast.innerHTML = `✅ Appointment successfully booked with ${doctor.name} at ${time}.`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 4000);
    
    setShowTimeSlots(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  return (
    <div className="department-page">

      
      <main className="doctors-main">
        <div className="container">
          <div className="page-header">
            <h1>{name} Department</h1>
            <p>Choose from our qualified specialists</p>
          </div>

          <div className="doctors-grid">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="doctor-card">
                <div className="doctor-photo">
                  <div className="photo-frame">
                    {doctor.photo}
                  </div>
                </div>
                
                <div className="doctor-info">
                  <div className="doctor-header">
                    <span className="doctor-emoji">{doctor.gender}</span>
                    <h3 className="doctor-name">{doctor.name}</h3>
                    <p className="doctor-specialty">{name} Specialist</p>
                  </div>
                  
                  <div className="doctor-details">
                    <div className="detail-item">
                      <span className="detail-icon">🎓</span>
                      <span className="detail-text">{doctor.qualification}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-icon">⏱️</span>
                      <span className="detail-text">{doctor.experience} years experience</span>
                    </div>
                    <div className="detail-item fee-item">
                      <span className="detail-icon">💰</span>
                      <span className="detail-text fee-text">₹{doctor.fee}</span>
                    </div>
                  </div>
                  
                  <div className="availability-section">
                    <h4 className="availability-title">Available Times</h4>
                    <div className="time-slots-grid">
                      {doctor.availability.map((slot, index) => (
                        <button 
                          key={index}
                          className="time-slot-btn"
                          onClick={() => handleTimeSlotClick(doctor.id, slot.slot)}
                        >
                          {slot.slot}
                        </button>
                      ))}
                    </div>
                    {doctor.availability.map((slot, index) => (
                      showTimeSlots === `${doctor.id}-${slot.slot}` && (
                        <div key={index} className="time-dropdown">
                          {slot.times.map((time, timeIndex) => (
                            <button
                              key={timeIndex}
                              className="time-option"
                              onClick={() => handleTimeSelection(doctor, time)}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      )
                    ))}
                  </div>
                </div>
                
                <button 
                  className="book-appointment-btn"
                  onClick={() => handleBookAppointment(doctor)}
                >
                  Book Appointment
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>

      {showBookingModal && (
        <BookingModal
          doctor={selectedDoctor}
          department={name}
          onClose={() => setShowBookingModal(false)}
        />
      )}
    </div>
  );
};

export default DepartmentDoctors;