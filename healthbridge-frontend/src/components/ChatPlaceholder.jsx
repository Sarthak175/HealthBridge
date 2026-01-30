import React from 'react';
import './ChatPlaceholder.css';

const ChatPlaceholder = () => {
  return (
    <div className="chat-placeholder">
      <div className="section-header">
        <h2 className="section-title">Chat with Doctors</h2>
        <p className="section-subtitle">Communicate with your healthcare providers</p>
      </div>
      
      <div className="chat-content">
        <div className="placeholder-card">
          <div className="placeholder-icon">💬</div>
          <h3>Chat Feature Coming Soon</h3>
          <p>Chat with your doctor after appointment acceptance.</p>
          <p>This feature will allow you to:</p>
          
          <ul className="feature-list">
            <li>
              <span className="feature-icon">✅</span>
              Send messages to your assigned doctors
            </li>
            <li>
              <span className="feature-icon">✅</span>
              Share medical reports and images
            </li>
            <li>
              <span className="feature-icon">✅</span>
              Get quick medical advice
            </li>
            <li>
              <span className="feature-icon">✅</span>
              Schedule follow-up appointments
            </li>
          </ul>
          
          <div className="placeholder-actions">
            <button className="notify-btn">
              <span className="btn-icon">🔔</span>
              Notify Me When Available
            </button>
          </div>
        </div>
        
        <div className="chat-preview">
          <div className="preview-header">
            <h4>Chat Preview</h4>
          </div>
          <div className="preview-messages">
            <div className="message doctor-message">
              <div className="message-avatar">👨⚕️</div>
              <div className="message-content">
                <div className="message-header">
                  <span className="sender-name">Dr. Ananya Sharma</span>
                  <span className="message-time">2:30 PM</span>
                </div>
                <p>Hello! How are you feeling today?</p>
              </div>
            </div>
            
            <div className="message patient-message">
              <div className="message-content">
                <div className="message-header">
                  <span className="sender-name">You</span>
                  <span className="message-time">2:32 PM</span>
                </div>
                <p>Much better, thank you doctor!</p>
              </div>
              <div className="message-avatar">👤</div>
            </div>
            
            <div className="message doctor-message">
              <div className="message-avatar">👨⚕️</div>
              <div className="message-content">
                <div className="message-header">
                  <span className="sender-name">Dr. Ananya Sharma</span>
                  <span className="message-time">2:35 PM</span>
                </div>
                <p>Great! Continue with the prescribed medication.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPlaceholder;