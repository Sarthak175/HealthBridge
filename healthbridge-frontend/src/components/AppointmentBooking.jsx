import React, { useState } from 'react';
import './AppointmentBooking.css';
import { appointmentAPI } from '../services/api';

const AppointmentBooking = ({ doctor, department, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [issueDescription, setIssueDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);

  const getAvailableSlots = () => {
    if (!selectedDate) return [];
    return [
      '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
      '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
      '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM'
    ];
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleConfirmAppointment = async () => {
    setIsLoading(true);
    try {
      const appointmentData = {
        doctorId: doctor.id,
        date: selectedDate,
        time: selectedTime,
        issueDescription: issueDescription
      };

      await appointmentAPI.bookBySpecialization(appointmentData);
      setShowSuccess(true);
      
      setTimeout(() => {
        setShowSuccess(false);
        onClose();
      }, 3000);
    } catch (error) {
      console.error('Booking failed:', error);
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1: return selectedDate !== '';
      case 2: return selectedTime !== '';
      case 3: return issueDescription.trim().length >= 10;
      default: return false;
    }
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="modal-overlay">
      <div className="booking-modal">
        <div className="modal-header">
          <h2>Book Appointment</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="booking-content">
          <div className="progress-bar">
            <div className="progress-steps">
              {[1, 2, 3].map((step) => (
                <div key={step} className={`progress-step ${currentStep >= step ? 'active' : ''}`}>
                  <div className="step-number">{step}</div>
                  <div className="step-label">
                    {step === 1 ? 'Date' : step === 2 ? 'Time' : 'Details'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="doctor-summary">
            <h3>{doctor.name}</h3>
            <p className="specialization">{department} Specialist</p>
            <p className="fee">Consultation Fee: ₹{doctor.fee}</p>
          </div>

          <div className="step-content">
            {currentStep === 1 && (
              <div className="step-form">
                <h4>Select Appointment Date</h4>
                <input 
                  type="date" 
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={getTomorrowDate()}
                  className="date-input"
                />
              </div>
            )}

            {currentStep === 2 && (
              <div className="step-form">
                <h4>Choose Time Slot</h4>
                <p className="selected-date">📅 {formatDate(selectedDate)}</p>
                <div className="time-slots">
                  {getAvailableSlots().map((time) => (
                    <button
                      key={time}
                      className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="step-form">
                <h4>Describe Your Issue</h4>
                <p className="appointment-summary">
                  📅 {formatDate(selectedDate)} at {selectedTime}
                </p>
                <textarea
                  value={issueDescription}
                  onChange={(e) => setIssueDescription(e.target.value)}
                  placeholder="Please describe your symptoms or reason for consultation..."
                  className="issue-textarea"
                  rows={4}
                />
                <p className="char-count">
                  {issueDescription.length}/10 characters minimum
                </p>
              </div>
            )}
          </div>

          <div className="step-actions">
            {currentStep > 1 && (
              <button className="back-btn" onClick={handleBack}>
                ← Back
              </button>
            )}
            
            {currentStep < 3 ? (
              <button 
                className="next-btn"
                onClick={handleNext}
                disabled={!isStepValid()}
              >
                Next →
              </button>
            ) : (
              <button 
                className="confirm-btn"
                onClick={handleConfirmAppointment}
                disabled={!isStepValid() || isLoading}
              >
                {isLoading ? 'Booking...' : 'Book Appointment'}
              </button>
            )}
          </div>
        </div>
        
        {showSuccess && (
          <div className="success-toast">
            <span className="success-icon">✅</span>
            <div>
              <div className="success-text">Appointment Confirmed!</div>
              <div className="success-details">
                Appointment booked with {doctor.name} on {formatDate(selectedDate)} at {selectedTime}. We'll send you a confirmation email soon.
              </div>
            </div>
          </div>
        )}
        
        {showError && (
          <div className="error-toast">
            <span className="error-icon">❌</span>
            <div>
              <div className="error-text">Booking Failed</div>
              <div className="error-details">
                Please try again or contact support if the problem persists.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentBooking;