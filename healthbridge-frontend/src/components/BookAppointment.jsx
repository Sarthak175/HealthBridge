import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { appointmentAPI } from '../services/api';
import './BookAppointment.css';

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    specialization: '',
    dateTime: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const specializations = [
    'Cardiology', 'Neurology', 'Orthopedics', 
    'Gastroenterology', 'Oncology', 'Nephrology',
    'Dermatology', 'Pediatrics', 'Psychiatry'
  ];

  useEffect(() => {
    // Pre-fill specialization if coming from specialty card click
    if (location.state?.specialty) {
      setFormData(prev => ({ ...prev, specialization: location.state.specialty }));
    }
  }, [location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await appointmentAPI.bookBySpecialization({
        specialization: formData.specialization,
        dateTime: formData.dateTime
      });
      
      alert('Appointment booked successfully! You will receive a confirmation email shortly.');
      navigate('/my-appointments');
    } catch (error) {
      alert('Booking failed: ' + (error.response?.data?.message || 'Please try again'));
    }
    
    setLoading(false);
  };



  // Get minimum date (today)
  const today = new Date();
  const minDate = today.toISOString().slice(0, 16);

  return (
    <div className="book-appointment-container">
      <div className="appointment-card">
        <div className="appointment-header">
          <h1>Book Your Appointment</h1>
        </div>

        <form onSubmit={handleSubmit} className="appointment-form">
          <div className="form-field">
            <label className="form-label">
              Medical Specialization *
            </label>
            <select
              value={formData.specialization}
              onChange={(e) => setFormData({...formData, specialization: e.target.value})}
              className="form-select"
              required
            >
              <option value="">Select a specialization</option>
              {specializations.map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label">
              Preferred Date & Time *
            </label>
            <input
              type="datetime-local"
              value={formData.dateTime}
              onChange={(e) => setFormData({...formData, dateTime: e.target.value})}
              min={minDate}
              className="form-input datetime-input"
              required
            />
            <p className="help-text">
              Please select your preferred appointment time. Our team will confirm availability.
            </p>
          </div>

          <div className="form-field">
            <label className="form-label">
              Additional Notes (Optional)
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
              className="form-textarea"
              placeholder="Please describe your symptoms or reason for consultation..."
            />
          </div>

          <div className="info-box">
            <h4>Important Information</h4>
            <ul className="info-list">
              <li>Appointments are subject to doctor availability</li>
              <li>You will receive a confirmation email within 24 hours</li>
              <li>Please arrive 15 minutes before your scheduled time</li>
              <li>Bring a valid ID and insurance information</li>
            </ul>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="confirm-button"
          >
            {loading ? 'Booking Appointment...' : 'Confirm Appointment'}
          </button>
        </form>

        <div className="help-section">
          <p className="help-title">Need help booking your appointment?</p>
          <div className="help-contacts">
            <div className="help-contact">
              <span>📞</span>
              <span>1-800-HEALTH</span>
            </div>
            <div className="help-contact">
              <span>✉️</span>
              <span>support@healthbridge.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;