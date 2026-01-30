import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './DoctorPortal.css';
import './DoctorPortalPages.css';

const DoctorPrescriptions = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newPrescription, setNewPrescription] = useState({
    patientName: '',
    medicine: '',
    dosage: '',
    frequency: '',
    duration: '',
    notes: ''
  });
  const navigate = useNavigate();

  const prescriptions = [
    {
      id: 1,
      patient: 'John Doe',
      medicine: 'Lisinopril',
      dosage: '10mg',
      frequency: 'Once daily',
      duration: '30 days',
      date: '2025-01-20',
      status: 'Active'
    },
    {
      id: 2,
      patient: 'Sarah Wilson',
      medicine: 'Metformin',
      dosage: '500mg',
      frequency: 'Twice daily',
      duration: '90 days',
      date: '2025-01-20',
      status: 'Active'
    },
    {
      id: 3,
      patient: 'Robert Johnson',
      medicine: 'Amlodipine',
      dosage: '5mg',
      frequency: 'Once daily',
      duration: '30 days',
      date: '2025-01-19',
      status: 'Active'
    },
    {
      id: 4,
      patient: 'Maria Garcia',
      medicine: 'Sumatriptan',
      dosage: '50mg',
      frequency: 'As needed',
      duration: '10 tablets',
      date: '2025-01-18',
      status: 'Completed'
    },
    {
      id: 5,
      patient: 'David Lee',
      medicine: 'Ibuprofen',
      dosage: '400mg',
      frequency: 'Three times daily',
      duration: '7 days',
      date: '2025-01-17',
      status: 'Completed'
    }
  ];

  const filteredPrescriptions = prescriptions.filter(prescription =>
    prescription.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
    prescription.medicine.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddPrescription = () => {
    console.log('Adding prescription:', newPrescription);
    setShowAddModal(false);
    setNewPrescription({
      patientName: '',
      medicine: '',
      dosage: '',
      frequency: '',
      duration: '',
      notes: ''
    });
  };

  const handleViewPrescription = (prescriptionId) => {
    console.log('View prescription:', prescriptionId);
    // Add view logic here
  };

  const handlePrintPrescription = (prescriptionId) => {
    console.log('Print prescription:', prescriptionId);
    // Add print logic here
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active': return '#38a169';
      case 'completed': return '#718096';
      case 'cancelled': return '#e53e3e';
      default: return '#718096';
    }
  };

  return (
    <div className="prescriptions-page">
      <div className="page-header">
        <h1>💊 Prescriptions</h1>
        <button className="add-prescription-btn" onClick={() => setShowAddModal(true)}>
          + Add Prescription
        </button>
      </div>

      <div className="prescriptions-controls">
        <div className="search-section">
          <input
            type="text"
            placeholder="Search by patient name or medicine..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="prescriptions-search"
          />
        </div>
        <div className="prescriptions-stats">
          <span>Total Prescriptions: {prescriptions.length}</span>
          <span>Active: {prescriptions.filter(p => p.status === 'Active').length}</span>
        </div>
      </div>

      <div className="prescriptions-table-container">
        <table className="prescriptions-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Medicine</th>
              <th>Dosage</th>
              <th>Frequency</th>
              <th>Duration</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPrescriptions.map(prescription => (
              <tr key={prescription.id}>
                <td>
                  <div className="patient-name">{prescription.patient}</div>
                </td>
                <td>
                  <div className="medicine-name">{prescription.medicine}</div>
                </td>
                <td>{prescription.dosage}</td>
                <td>{prescription.frequency}</td>
                <td>{prescription.duration}</td>
                <td>{prescription.date}</td>
                <td>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(prescription.status) }}
                  >
                    {prescription.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button 
                      className="action-btn view-btn"
                      onClick={() => handleViewPrescription(prescription.id)}
                    >
                      View
                    </button>
                    <button 
                      className="action-btn print-btn"
                      onClick={() => handlePrintPrescription(prescription.id)}
                    >
                      Print
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Prescription Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content large-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Prescription</h2>
              <button className="close-btn" onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group">
                  <label>Patient Name</label>
                  <input
                    type="text"
                    value={newPrescription.patientName}
                    onChange={(e) => setNewPrescription({...newPrescription, patientName: e.target.value})}
                    placeholder="Enter patient name"
                  />
                </div>
                <div className="form-group">
                  <label>Medicine</label>
                  <input
                    type="text"
                    value={newPrescription.medicine}
                    onChange={(e) => setNewPrescription({...newPrescription, medicine: e.target.value})}
                    placeholder="Enter medicine name"
                  />
                </div>
                <div className="form-group">
                  <label>Dosage</label>
                  <input
                    type="text"
                    value={newPrescription.dosage}
                    onChange={(e) => setNewPrescription({...newPrescription, dosage: e.target.value})}
                    placeholder="e.g., 10mg, 500mg"
                  />
                </div>
                <div className="form-group">
                  <label>Frequency</label>
                  <select
                    value={newPrescription.frequency}
                    onChange={(e) => setNewPrescription({...newPrescription, frequency: e.target.value})}
                  >
                    <option value="">Select frequency</option>
                    <option value="Once daily">Once daily</option>
                    <option value="Twice daily">Twice daily</option>
                    <option value="Three times daily">Three times daily</option>
                    <option value="Four times daily">Four times daily</option>
                    <option value="As needed">As needed</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Duration</label>
                  <input
                    type="text"
                    value={newPrescription.duration}
                    onChange={(e) => setNewPrescription({...newPrescription, duration: e.target.value})}
                    placeholder="e.g., 7 days, 30 days"
                  />
                </div>
                <div className="form-group full-width">
                  <label>Notes</label>
                  <textarea
                    value={newPrescription.notes}
                    onChange={(e) => setNewPrescription({...newPrescription, notes: e.target.value})}
                    placeholder="Additional instructions or notes"
                    rows="3"
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowAddModal(false)}>
                Cancel
              </button>
              <button className="btn-primary" onClick={handleAddPrescription}>
                Add Prescription
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorPrescriptions;