import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './DoctorPortal.css';
import './DoctorPortalPages.css';

const DoctorMessages = () => {
  const [selectedChat, setSelectedChat] = useState(1);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const chats = [
    {
      id: 1,
      patient: 'John Doe',
      lastMessage: 'Thank you for the prescription, Doctor.',
      time: '10:30 AM',
      unread: 2,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 2,
      patient: 'Sarah Wilson',
      lastMessage: 'When should I come for the follow-up?',
      time: '9:15 AM',
      unread: 1,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 3,
      patient: 'Robert Johnson',
      lastMessage: 'The medication is working well.',
      time: 'Yesterday',
      unread: 0,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 4,
      patient: 'Maria Garcia',
      lastMessage: 'I have some questions about the test results.',
      time: 'Yesterday',
      unread: 3,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face'
    }
  ];

  const messages = {
    1: [
      { id: 1, sender: 'patient', message: 'Hello Doctor, I received the prescription.', time: '10:15 AM' },
      { id: 2, sender: 'doctor', message: 'Great! Please take it as directed. How are you feeling today?', time: '10:20 AM' },
      { id: 3, sender: 'patient', message: 'Much better, thank you. The chest pain has reduced significantly.', time: '10:25 AM' },
      { id: 4, sender: 'patient', message: 'Thank you for the prescription, Doctor.', time: '10:30 AM' }
    ],
    2: [
      { id: 1, sender: 'patient', message: 'Good morning Doctor!', time: '9:00 AM' },
      { id: 2, sender: 'doctor', message: 'Good morning Sarah! How are your blood sugar levels?', time: '9:10 AM' },
      { id: 3, sender: 'patient', message: 'They are stable now. When should I come for the follow-up?', time: '9:15 AM' }
    ],
    3: [
      { id: 1, sender: 'patient', message: 'The medication is working well.', time: 'Yesterday' },
      { id: 2, sender: 'doctor', message: 'Excellent! Continue with the current dosage.', time: 'Yesterday' }
    ],
    4: [
      { id: 1, sender: 'patient', message: 'I have some questions about the test results.', time: 'Yesterday' }
    ]
  };

  const filteredChats = chats.filter(chat =>
    chat.patient.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedChatData = chats.find(chat => chat.id === selectedChat);
  const chatMessages = messages[selectedChat] || [];

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      console.log('Sending message:', newMessage);
      // Add message sending logic here
      setNewMessage('');
    }
  };

  const handleFileAttachment = () => {
    console.log('File attachment clicked');
    // Add file attachment logic here
  };

  return (
    <div className="messages-page">
      <div className="messages-container">
        {/* Chat Sidebar */}
        <div className="chat-sidebar">
          <div className="sidebar-header">
            <h2>💬 Messages</h2>
            <div className="chat-search">
              <input
                type="text"
                placeholder="Search patients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
          </div>
          
          <div className="chat-list">
            {filteredChats.map(chat => (
              <div
                key={chat.id}
                className={`chat-item ${selectedChat === chat.id ? 'active' : ''}`}
                onClick={() => setSelectedChat(chat.id)}
              >
                <img src={chat.avatar} alt={chat.patient} className="chat-avatar" />
                <div className="chat-info">
                  <div className="chat-header">
                    <h4>{chat.patient}</h4>
                    <span className="chat-time">{chat.time}</span>
                  </div>
                  <p className="last-message">{chat.lastMessage}</p>
                </div>
                {chat.unread > 0 && (
                  <div className="unread-badge">{chat.unread}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="chat-window">
          {selectedChatData ? (
            <>
              <div className="chat-header">
                <div className="chat-patient-info">
                  <img 
                    src={selectedChatData.avatar} 
                    alt={selectedChatData.patient} 
                    className="patient-avatar"
                  />
                  <div>
                    <h3>{selectedChatData.patient}</h3>
                    <span className="online-status">Online</span>
                  </div>
                </div>
                <div className="chat-actions">
                  <button className="action-btn" title="Video Call">📹</button>
                  <button className="action-btn" title="Voice Call">📞</button>
                  <button className="action-btn" title="Patient Info">ℹ️</button>
                </div>
              </div>

              <div className="messages-container">
                <div className="messages-list">
                  {chatMessages.map(message => (
                    <div
                      key={message.id}
                      className={`message ${message.sender === 'doctor' ? 'sent' : 'received'}`}
                    >
                      <div className="message-content">
                        <p>{message.message}</p>
                        <span className="message-time">{message.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="message-input-container">
                <div className="message-input">
                  <button 
                    className="attachment-btn"
                    onClick={handleFileAttachment}
                    title="Attach File"
                  >
                    📎
                  </button>
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="text-input"
                  />
                  <button 
                    className="send-btn"
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                  >
                    Send
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="no-chat-selected">
              <div className="no-chat-icon">💬</div>
              <h3>Select a conversation</h3>
              <p>Choose a patient from the sidebar to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorMessages;