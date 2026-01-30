import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './DoctorPortal.css';
import './DoctorPortalPages.css';

const DoctorPatients = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: '', age: '', contact: '', email: '', address: '', medicalHistory: ''
  });
  const navigate = useNavigate();

  const patients = [
    { 
      id: 1, 
      name: 'John Doe', 
      age: 45, 
      contact: '+1-555-0123', 
      email: 'john.doe@email.com',
      lastVisit: '2025-01-20', 
      condition: 'Hypertension',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face' 
    },
    { 
      id: 2, 
      name: 'Sarah Wilson', 
      age: 34, 
      contact: '+1-555-0124', 
      email: 'sarah.wilson@email.com',
      lastVisit: '2025-01-19', 
      condition: 'Diabetes Type 2',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face' 
    },
    { 
      id: 3, 
      name: 'Robert Johnson', 
      age: 58, 
      contact: '+1-555-0125', 
      email: 'robert.johnson@email.com',
      lastVisit: '2025-01-18', 
      condition: 'Arthritis',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face' 
    },
    { 
      id: 4, 
      name: 'Maria Garcia', 
      age: 28, 
      contact: '+1-555-0126', 
      email: 'maria.garcia@email.com',
      lastVisit: '2025-01-17', 
      condition: 'Migraine',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face' 
    },
    { 
      id: 5, 
      name: 'David Lee', 
      age: 42, 
      contact: '+1-555-0127', 
      email: 'david.lee@email.com',
      lastVisit: '2025-01-16', 
      condition: 'Back Pain',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face' 
    }
  ];

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.condition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddPatient = () => {
    // Add patient logic here
    console.log('Adding patient:', newPatient);
    setShowAddModal(false);
    setNewPatient({ name: '', age: '', contact: '', email: '', address: '', medicalHistory: '' });
  };

  const handleViewPatient = (patientId) => {
    navigate(`/doctor/patients/${patientId}`);
  };

  const handleMessagePatient = (patientId) => {
    navigate(`/doctor/messages?patient=${patientId}`);
  };

  return (
    <div className="patients-page">
      <div className="page-header">
        <h1>👨⚕️ My Patients</h1>
        <button className="add-patient-btn" onClick={() => setShowAddModal(true)}>
          + Add New Patient
        </button>
      </div>

      <div className="patients-controls">
        <div className="search-section">
          <input
            type="text"
            placeholder="Search patients by name or condition..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="patients-search"
          />
        </div>
        <div className="patients-stats">
          <span>Total Patients: {patients.length}</span>
        </div>
      </div>

      <div className="patients-table-container">
        <table className="patients-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Age</th>
              <th>Contact</th>
              <th>Last Visit</th>
              <th>Condition</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map(patient => (
              <tr key={patient.id}>
                <td>
                  <div className="patient-info">
                    <img src={patient.avatar} alt={patient.name} className="patient-avatar" />
                    <div>
                      <div className="patient-name">{patient.name}</div>
                      <div className="patient-email">{patient.email}</div>
                    </div>
                  </div>
                </td>
                <td>{patient.age}</td>
                <td>{patient.contact}</td>
                <td>{patient.lastVisit}</td>
                <td>
                  <span className="condition-badge">{patient.condition}</span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button 
                      className="action-btn view-btn"
                      onClick={() => handleViewPatient(patient.id)}
                    >
                      View
                    </button>
                    <button 
                      className="action-btn message-btn"
                      onClick={() => handleMessagePatient(patient.id)}
                    >
                      Message
                    </button>
                    <button className="action-btn remove-btn">Remove</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Patient Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Patient</h2>
              <button className="close-btn" onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={newPatient.name}
                    onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                    placeholder="Enter patient's full name"
                  />
                </div>
                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    value={newPatient.age}
                    onChange={(e) => setNewPatient({...newPatient, age: e.target.value})}
                    placeholder="Enter age"
                  />
                </div>
                <div className="form-group">
                  <label>Contact Number</label>
                  <input
                    type="tel"
                    value={newPatient.contact}
                    onChange={(e) => setNewPatient({...newPatient, contact: e.target.value})}
                    placeholder="Enter contact number"
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={newPatient.email}
                    onChange={(e) => setNewPatient({...newPatient, email: e.target.value})}
                    placeholder="Enter email address"
                  />
                </div>
                <div className="form-group full-width">
                  <label>Address</label>
                  <input
                    type="text"
                    value={newPatient.address}
                    onChange={(e) => setNewPatient({...newPatient, address: e.target.value})}
                    placeholder="Enter address"
                  />
                </div>
                <div className="form-group full-width">
                  <label>Medical History</label>
                  <textarea
                    value={newPatient.medicalHistory}
                    onChange={(e) => setNewPatient({...newPatient, medicalHistory: e.target.value})}
                    placeholder="Enter medical history and notes"
                    rows="3"
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowAddModal(false)}>
                Cancel
              </button>
              <button className="btn-primary" onClick={handleAddPatient}>
                Add Patient
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorPatients;