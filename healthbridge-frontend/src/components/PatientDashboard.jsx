import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { appointmentAPI } from '../services/api';
import './PatientDashboard.css';

const PatientDashboard = () => {
  const [activeMenu, setActiveMenu] = useState('home');
  const [patientName] = useState('Sarah Johnson');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showPrescriptionsModal, setShowPrescriptionsModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({ department: '', doctor: '', date: '', time: '', type: 'video' });
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [showToast, setShowToast] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/landing');
      return;
    }
  }, [navigate]);

  const departments = ['Cardiology', 'Dermatology', 'General Medicine', 'Neurology', 'Orthopedics'];
  const doctors = {
    'Cardiology': ['Dr. Michael Chen', 'Dr. Sarah Wilson'],
    'Dermatology': ['Dr. Emily Rodriguez', 'Dr. James Park'],
    'General Medicine': ['Dr. James Wilson', 'Dr. Lisa Brown'],
    'Neurology': ['Dr. Robert Kim', 'Dr. Maria Garcia'],
    'Orthopedics': ['Dr. David Lee', 'Dr. Anna Smith']
  };

  useEffect(() => {
    const path = location.pathname;
    if (path.includes('/appointments')) setActiveMenu('appointments');
    else if (path.includes('/prescriptions')) setActiveMenu('prescriptions');
    else if (path.includes('/chat')) setActiveMenu('chat');
    else if (path.includes('/profile')) setActiveMenu('profile');
    else setActiveMenu('home');
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/landing');
  };

  const [upcomingAppointments, setUpcomingAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const recentPrescriptions = [
    { id: 1, medicine: 'Lisinopril 10mg', doctor: 'Dr. Michael Chen', date: '2025-01-15', status: 'Active' },
    { id: 2, medicine: 'Metformin 500mg', doctor: 'Dr. Emily Rodriguez', date: '2025-01-10', status: 'Active' },
    { id: 3, medicine: 'Vitamin D3', doctor: 'Dr. James Wilson', date: '2025-01-05', status: 'Completed' }
  ];

  const healthNotifications = [
    { id: 1, type: 'appointment', message: 'Appointment confirmed with Dr. Chen for Jan 25', time: '2 hours ago' },
    { id: 2, type: 'prescription', message: 'New prescription available for pickup', time: '1 day ago' },
    { id: 3, type: 'message', message: 'Dr. Rodriguez sent you a message', time: '2 days ago' }
  ];

  const menuItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'book', label: 'Book Appointment', icon: '📅' },
    { id: 'appointments', label: 'My Appointments', icon: '📋' },
    { id: 'prescriptions', label: 'Prescriptions', icon: '💊' },
    { id: 'chat', label: 'Chat with Doctor', icon: '💬' },
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'logout', label: 'Logout', icon: '🚪' }
  ];

  const handleMenuClick = (menuId) => {
    if (menuId === 'logout') {
      handleLogout();
    } else if (menuId === 'book') {
      setShowBookingModal(true);
    } else if (menuId === 'appointments') {
      navigate('/patient/appointments');
    } else if (menuId === 'prescriptions') {
      setShowPrescriptionsModal(true);
    } else if (menuId === 'chat') {
      setShowChatModal(true);
    } else if (menuId === 'profile') {
      navigate('/patient/profile');
    } else {
      setActiveMenu(menuId);
      navigate('/patient/dashboard');
    }
  };

  const handleBookAppointment = async () => {
    if (bookingForm.department && bookingForm.doctor && bookingForm.date && bookingForm.time) {
      try {
        await appointmentAPI.bookAppointment(bookingForm);
        setShowBookingModal(false);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
        setBookingForm({ department: '', doctor: '', date: '', time: '', type: 'video' });
        // Refresh appointments
        fetchAppointments();
      } catch (error) {
        alert('Failed to book appointment: ' + (error.response?.data?.error || 'Please try again'));
      }
    }
  };

  const fetchAppointments = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user || !user.id) {
        console.error('No user found in localStorage');
        return;
      }
      
      const response = await appointmentAPI.getPatientAppointments(user.id);
      if (response.data.success) {
        setUpcomingAppointments(response.data.appointments);
      }
    } catch (error) {
      console.error('Failed to fetch appointments:', error);
    }
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      setChatMessages([...chatMessages, { sender: 'patient', message: chatMessage, time: new Date().toLocaleTimeString() }]);
      setChatMessage('');
      setTimeout(() => {
        setChatMessages(prev => [...prev, { sender: 'doctor', message: 'Thank you for your message. I will get back to you shortly.', time: new Date().toLocaleTimeString() }]);
      }, 1000);
    }
  };

  return (
    <div className="patient-dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="patient-profile">
            <img 
              src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face" 
              alt="Patient Profile" 
              className="profile-avatar"
            />
            <div className="profile-info">
              <h3>{patientName}</h3>
              <p>Patient ID: P12345</p>
            </div>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item.id)}
              className={`nav-item ${activeMenu === item.id ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="dashboard-header">
          <div className="welcome-section">
            <h1>Welcome back, {patientName} 👋</h1>
            <p>Here's your health overview for today</p>
          </div>
          <div className="header-actions">
            <button className="chat-btn" onClick={() => setShowChatModal(true)}>
              💬 Chat with Doctor
            </button>
            <button className="notification-btn">
              🔔 <span className="notification-badge">3</span>
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <div className="action-card" onClick={() => setShowBookingModal(true)}>
            <div className="action-icon">📅</div>
            <h3>Book New Appointment</h3>
            <p>Schedule with your preferred doctor</p>
          </div>
          
          <div className="action-card" onClick={() => navigate('/patient/appointments')}>
            <div className="action-icon">👨⚕️</div>
            <h3>View My Doctors</h3>
            <p>See your healthcare team</p>
          </div>
          
          <div className="action-card" onClick={() => setShowPrescriptionsModal(true)}>
            <div className="action-icon">💊</div>
            <h3>Check Prescriptions</h3>
            <p>View and download prescriptions</p>
          </div>
          
          <div className="action-card" onClick={() => setShowChatModal(true)}>
            <div className="action-icon">💬</div>
            <h3>Message Doctor</h3>
            <p>Get quick medical advice</p>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="dashboard-grid">
          {/* Upcoming Appointments */}
          <div className="dashboard-card appointments-card">
            <div className="card-header">
              <h3>📅 Upcoming Appointments</h3>
              <button className="view-all-btn" onClick={() => navigate('/patient/appointments')}>View All</button>
            </div>
            <div className="appointments-list">
              {upcomingAppointments.length > 0 ? (
                upcomingAppointments.map(appointment => (
                  <div key={appointment.appointmentId} className="appointment-item">
                    <img 
                      src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=50&h=50&fit=crop&crop=face" 
                      alt={appointment.doctorName} 
                      className="doctor-avatar" 
                    />
                    <div className="appointment-details">
                      <h4>{appointment.doctorName}</h4>
                      <p>{appointment.department}</p>
                      <span className="appointment-datetime">{appointment.date} at {appointment.time}</span>
                      <span className="consultation-type">Type: {appointment.consultationType}</span>
                      <span className={`appointment-status ${appointment.status?.toLowerCase()}`}>{appointment.status}</span>
                    </div>
                    <button className="join-btn">Join</button>
                  </div>
                ))
              ) : (
                <div className="no-appointments">
                  <p>No appointments found</p>
                  <button onClick={() => setShowBookingModal(true)} className="book-now-btn">
                    Book Your First Appointment
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Health Notifications */}
          <div className="dashboard-card notifications-card">
            <div className="card-header">
              <h3>🔔 Health Updates</h3>
            </div>
            <div className="notifications-list">
              {healthNotifications.map(notification => (
                <div key={notification.id} className="notification-item">
                  <div className="notification-icon">
                    {notification.type === 'appointment' && '📅'}
                    {notification.type === 'prescription' && '💊'}
                    {notification.type === 'message' && '💬'}
                  </div>
                  <div className="notification-content">
                    <p>{notification.message}</p>
                    <span className="notification-time">{notification.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Prescriptions */}
          <div className="dashboard-card prescriptions-card">
            <div className="card-header">
              <h3>💊 Recent Prescriptions</h3>
              <button className="view-all-btn" onClick={() => setShowPrescriptionsModal(true)}>View All</button>
            </div>
            <div className="prescriptions-list">
              {recentPrescriptions.map(prescription => (
                <div key={prescription.id} className="prescription-item">
                  <div className="prescription-info">
                    <h4>{prescription.medicine}</h4>
                    <p>Prescribed by {prescription.doctor}</p>
                    <span className="prescription-date">{prescription.date}</span>
                  </div>
                  <div className="prescription-actions">
                    <span className={`status-badge ${prescription.status.toLowerCase()}`}>
                      {prescription.status}
                    </span>
                    <button className="download-btn">📎</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Chat */}
          <div className="dashboard-card chat-card">
            <div className="card-header">
              <h3>💬 Quick Chat</h3>
            </div>
            <div className="chat-widget">
              <div className="chat-preview">
                <div className="doctor-info">
                  <img 
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=40&h=40&fit=crop&crop=face" 
                    alt="Dr. Chen" 
                    className="chat-avatar"
                  />
                  <div>
                    <h4>Dr. Michael Chen</h4>
                    <p className="online-status">🟢 Online now</p>
                  </div>
                </div>
                <div className="quick-chat-input">
                  <input 
                    type="text" 
                    placeholder="Type a quick message..." 
                    className="chat-input"
                    onKeyPress={(e) => e.key === 'Enter' && setShowChatModal(true)}
                  />
                  <button className="send-quick-btn" onClick={() => setShowChatModal(true)}>Send</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Toast */}
      {showToast && (
        <div className="toast success-toast">
          <span>✅ Appointment booked successfully!</span>
        </div>
      )}

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="modal-overlay" onClick={() => setShowBookingModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Book New Appointment</h2>
              <button className="close-btn" onClick={() => setShowBookingModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Department</label>
                <select 
                  value={bookingForm.department} 
                  onChange={(e) => setBookingForm({...bookingForm, department: e.target.value, doctor: ''})}
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Doctor</label>
                <select 
                  value={bookingForm.doctor} 
                  onChange={(e) => setBookingForm({...bookingForm, doctor: e.target.value})}
                  disabled={!bookingForm.department}
                >
                  <option value="">Select Doctor</option>
                  {bookingForm.department && doctors[bookingForm.department]?.map(doc => 
                    <option key={doc} value={doc}>{doc}</option>
                  )}
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Date</label>
                  <input 
                    type="date" 
                    value={bookingForm.date}
                    onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="form-group">
                  <label>Time</label>
                  <select 
                    value={bookingForm.time}
                    onChange={(e) => setBookingForm({...bookingForm, time: e.target.value})}
                  >
                    <option value="">Select Time</option>
                    <option value="09:00">09:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="15:00">03:00 PM</option>
                    <option value="16:00">04:00 PM</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Consultation Type</label>
                <div className="radio-group">
                  <label><input type="radio" name="type" value="video" checked={bookingForm.type === 'video'} onChange={(e) => setBookingForm({...bookingForm, type: e.target.value})} /> Video Call</label>
                  <label><input type="radio" name="type" value="voice" checked={bookingForm.type === 'voice'} onChange={(e) => setBookingForm({...bookingForm, type: e.target.value})} /> Voice Call</label>
                  <label><input type="radio" name="type" value="text" checked={bookingForm.type === 'text'} onChange={(e) => setBookingForm({...bookingForm, type: e.target.value})} /> Text Chat</label>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowBookingModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleBookAppointment}>Confirm Booking</button>
            </div>
          </div>
        </div>
      )}

      {/* Prescriptions Modal */}
      {showPrescriptionsModal && (
        <div className="modal-overlay" onClick={() => setShowPrescriptionsModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>My Prescriptions</h2>
              <button className="close-btn" onClick={() => setShowPrescriptionsModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="prescriptions-grid">
                {recentPrescriptions.map(prescription => (
                  <div key={prescription.id} className="prescription-card">
                    <div className="prescription-header">
                      <h4>{prescription.medicine}</h4>
                      <span className={`status-badge ${prescription.status.toLowerCase()}`}>{prescription.status}</span>
                    </div>
                    <p>Prescribed by {prescription.doctor}</p>
                    <p className="prescription-date">Date: {prescription.date}</p>
                    <button className="download-prescription-btn">📄 Download</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chat Modal */}
      {showChatModal && (
        <div className="modal-overlay" onClick={() => setShowChatModal(false)}>
          <div className="modal-content chat-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="chat-header-info">
                <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=40&h=40&fit=crop&crop=face" alt="Dr. Chen" className="chat-avatar" />
                <div>
                  <h2>Dr. Michael Chen</h2>
                  <p className="online-status">🟢 Online</p>
                </div>
              </div>
              <button className="close-btn" onClick={() => setShowChatModal(false)}>×</button>
            </div>
            <div className="chat-messages">
              {chatMessages.map((msg, index) => (
                <div key={index} className={`message ${msg.sender}`}>
                  <div className="message-content">
                    <p>{msg.message}</p>
                    <span className="message-time">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="chat-input-area">
              <input 
                type="text" 
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Type your message..."
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button onClick={handleSendMessage}>Send</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientDashboard;