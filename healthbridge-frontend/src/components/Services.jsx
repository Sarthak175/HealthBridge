import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Services.css';

const Services = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  const services = [
    {
      name: 'Cardiology',
      icon: '❤️',
      description: 'Comprehensive heart and cardiovascular care with advanced diagnostic tools and treatments.'
    },
    {
      name: 'Neurology',
      icon: '🧠',
      description: 'Expert care for brain, spine, and nervous system disorders with cutting-edge technology.'
    },
    {
      name: 'Dermatology',
      icon: '🧴',
      description: 'Complete skin, hair, and nail care including cosmetic and medical dermatology.'
    },
    {
      name: 'Orthopedics',
      icon: '🦴',
      description: 'Specialized treatment for bones, joints, muscles, and sports-related injuries.'
    },
    {
      name: 'Pediatrics',
      icon: '👶',
      description: 'Dedicated healthcare services for infants, children, and adolescents.'
    },
    {
      name: 'General Medicine',
      icon: '🩺',
      description: 'Primary healthcare services for routine check-ups and general medical conditions.'
    }
  ];

  const handleViewSpecialists = (serviceName) => {
    navigate(`/department/${serviceName.toLowerCase()}`);
  };

  return (
    <div className="services-page">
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

      <main className="services-main">
        <section className="hero-section">
          <div className="hero-content">
            <h1>Our Medical Services</h1>
            <p>Comprehensive healthcare across multiple specialties</p>
          </div>
        </section>

        <section className="services-section">
          <div className="container">
            <div className="section-header">
              <h2>Departments & Specialties</h2>
              <p>Expert care across various medical fields with state-of-the-art facilities</p>
            </div>
            
            <div className="services-grid">
              {services.map((service, index) => (
                <div key={index} className="service-card">
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <button 
                    className="view-specialists-btn"
                    onClick={() => handleViewSpecialists(service.name)}
                  >
                    View Specialists
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="features-section">
          <div className="container">
            <h2>Why Choose HealthBridge?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🏆</div>
                <h3>Expert Doctors</h3>
                <p>Board-certified specialists with years of experience</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">⚡</div>
                <h3>Quick Appointments</h3>
                <p>Easy online booking with same-day availability</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🔒</div>
                <h3>Secure & Private</h3>
                <p>Your health data is protected with advanced security</p>
              </div>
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

export default Services;