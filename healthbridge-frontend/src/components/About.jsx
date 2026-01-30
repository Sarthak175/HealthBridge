import { Link, useLocation, useNavigate } from 'react-router-dom';
import './About.css';

const About = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  const teamMembers = [
    {
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      experience: '12 years',
      image: '👩⚕️'
    },
    {
      name: 'Dr. Michael Chen',
      specialty: 'Neurology',
      experience: '8 years',
      image: '👨⚕️'
    },
    {
      name: 'Dr. Emily Davis',
      specialty: 'Pediatrics',
      experience: '15 years',
      image: '👩⚕️'
    }
  ];

  return (
    <div className="about-page">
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

      <main className="about-main">
        <section className="hero-section">
          <div className="hero-content">
            <h1>About HealthBridge</h1>
            <p>Connecting patients with trusted healthcare professionals</p>
          </div>
        </section>

        <section className="mission-section">
          <div className="container">
            <div className="mission-content">
              <h2>Our Mission</h2>
              <p>
                HealthBridge is dedicated to revolutionizing healthcare by creating seamless connections 
                between patients and medical professionals. We believe that quality healthcare should be 
                accessible, convenient, and personalized for everyone.
              </p>
              
              <div className="values-grid">
                <div className="value-card">
                  <div className="value-icon">🎯</div>
                  <h3>Excellence</h3>
                  <p>Committed to providing the highest quality healthcare services</p>
                </div>
                <div className="value-card">
                  <div className="value-icon">🤝</div>
                  <h3>Trust</h3>
                  <p>Building lasting relationships through transparency and reliability</p>
                </div>
                <div className="value-card">
                  <div className="value-icon">💡</div>
                  <h3>Innovation</h3>
                  <p>Leveraging technology to improve healthcare accessibility</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="team-section">
          <div className="container">
            <h2>Meet Our Team</h2>
            <div className="team-grid">
              {teamMembers.map((member, index) => (
                <div key={index} className="team-card">
                  <div className="member-photo">{member.image}</div>
                  <h3>{member.name}</h3>
                  <p className="specialty">{member.specialty}</p>
                  <p className="experience">{member.experience} experience</p>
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

export default About;