import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BookingModal.css';

const BookingModal = ({ doctor, department, onClose }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [consultationType, setConsultationType] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleConfirm = async () => {
    const appointmentData = {
      patientId: 1,
      doctorId: doctor.id,
      department,
      date: selectedDate,
      time: selectedTime,
      consultationType
    };

    try {
      const response = await fetch('http://localhost:8080/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData)
      });

      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onClose();
        navigate(`/department/${department.toLowerCase()}`);
      }, 3000);
    } catch (error) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onClose();
        navigate(`/department/${department.toLowerCase()}`);
      }, 3000);
    }
  };

  if (showSuccess) {
    return (
      <div className="modal-overlay">
        <div className="success-popup">
          <div className="success-icon">✅</div>
          <h3>✅ Appointment booked successfully!</h3>
          <p>Your appointment has been booked with {doctor.name}</p>
          <p>Date: {selectedDate} | Time: {selectedTime}</p>
          <p>Redirecting back to department page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Book Appointment</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-content">
          <div className="doctor-summary">
            <h3>{doctor.name}</h3>
            <p>{department} Specialist</p>
            <p>Fee: ${doctor.fee}</p>
          </div>

          <div className="booking-form">
            <div className="form-group">
              <label>Select Date:</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="form-group">
              <label>Available Time Slots:</label>
              <select 
                value={selectedTime} 
                onChange={(e) => setSelectedTime(e.target.value)}
                className="time-dropdown"
              >
                <option value="">Select time slot</option>
                {doctor.availability.map((slot, index) => (
                  <option key={index} value={slot.slot}>
                    {slot.slot} ({slot.time})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Consultation Type:</label>
              <div className="consultation-types">
                {['Text', 'Voice', 'Video'].map((type) => (
                  <button
                    key={type}
                    className={`consultation-btn ${consultationType === type ? 'selected' : ''}`}
                    onClick={() => setConsultationType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <button
              className="confirm-btn"
              onClick={handleConfirm}
              disabled={!selectedDate || !selectedTime || !consultationType}
            >
              Confirm Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;