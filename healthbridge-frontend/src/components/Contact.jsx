import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Contact.css';

const Contact = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setShowSuccess(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const clinics = [
    {
      name: 'HealthBridge Main Campus',
      address: '123 Healthcare Avenue, Medical City, MC 12345',
      phone: '+1 (800) 123-4567',
      hours: 'Mon-Fri: 8:00 AM - 8:00 PM'
    },
    {
      name: 'HealthBridge Downtown',
      address: '456 Medical Plaza, Downtown, MC 12346',
      phone: '+1 (800) 123-4568',
      hours: 'Mon-Sun: 24/7 Emergency'
    },
    {
      name: 'HealthBridge Suburban',
      address: '789 Wellness Drive, Suburbs, MC 12347',
      phone: '+1 (800) 123-4569',
      hours: 'Mon-Sat: 9:00 AM - 6:00 PM'
    }
  ];

  return (
    <div className="contact-page">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <div className="brand-icon">🏥</div>
            <span className="brand-text">HealthBridge</span>
          </div>
          
          <div className="nav-links">
            <Link to="/" className={`nav-link ${location.pathname === '/' || location.pathname === '/home' ? 'active' : ''}`}>Home</Link>
            <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>About</Link>
            <Link to="/services" className={`nav-link ${location.pathname === '/services' ? 'active' : ''}`}>Services</Link>
            <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>Contact</Link>
          </div>
          
          <div className="nav-actions">
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="contact-main">
        <section className="hero-section">
          <div className="hero-content">
            <h1>Contact Us</h1>
            <p>Get in touch with our healthcare team</p>
          </div>
        </section>

        <section className="contact-section">
          <div className="container">
            <div className="contact-grid">
              <div className="contact-form-container">
                <h2>Send us a Message</h2>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    ></textarea>
                  </div>
                  
                  <button type="submit" className="submit-btn">
                    Send Message
                  </button>
                </form>
                
                {showSuccess && (
                  <div className="success-message">
                    ✅ Message sent successfully! We'll get back to you soon.
                  </div>
                )}
              </div>

              <div className="contact-info">
                <h2>Get in Touch</h2>
                <div className="info-item">
                  <div className="info-icon">📞</div>
                  <div>
                    <h3>Phone</h3>
                    <p>+1 (800) HEALTH-1</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon">✉️</div>
                  <div>
                    <h3>Email</h3>
                    <p>info@healthbridge.com</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon">🕒</div>
                  <div>
                    <h3>Support Hours</h3>
                    <p>24/7 Emergency Support</p>
                  </div>
                </div>

                <div className="map-placeholder">
                  <div className="map-content">
                    <h3>📍 Find Us</h3>
                    <p>Interactive map coming soon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="clinics-section">
          <div className="container">
            <h2>Our Clinic Locations</h2>
            <div className="clinics-grid">
              {clinics.map((clinic, index) => (
                <div key={index} className="clinic-card">
                  <h3>{clinic.name}</h3>
                  <div className="clinic-info">
                    <p><span className="info-label">📍 Address:</span> {clinic.address}</p>
                    <p><span className="info-label">📞 Phone:</span> {clinic.phone}</p>
                    <p><span className="info-label">🕒 Hours:</span> {clinic.hours}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <div className="brand-icon">🏥</div>
            <span className="brand-text">HealthBridge</span>
          </div>
          <p className="footer-text">Your trusted healthcare companion</p>
          <p>&copy; 2024 HealthBridge. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Contact;