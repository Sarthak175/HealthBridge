import React from 'react';
import './PrescriptionsList.css';

const PrescriptionsList = () => {
  const prescriptions = [
    {
      id: 1,
      doctor: 'Dr. Ananya Sharma',
      appointmentDate: '15 Oct 2024',
      prescriptionDate: '15 Oct 2024',
      medicines: ['Aspirin 75mg', 'Metformin 500mg', 'Lisinopril 10mg'],
      diagnosis: 'Hypertension Management'
    },
    {
      id: 2,
      doctor: 'Dr. Riya Patel',
      appointmentDate: '10 Oct 2024',
      prescriptionDate: '10 Oct 2024',
      medicines: ['Tretinoin Cream', 'Clindamycin Gel', 'Sunscreen SPF 30'],
      diagnosis: 'Acne Treatment'
    },
    {
      id: 3,
      doctor: 'Dr. Vikram Singh',
      appointmentDate: '05 Oct 2024',
      prescriptionDate: '05 Oct 2024',
      medicines: ['Ibuprofen 400mg', 'Calcium Tablets', 'Vitamin D3'],
      diagnosis: 'Joint Pain Relief'
    }
  ];

  const handleDownloadPDF = (prescriptionId, doctorName) => {
    // Simulate PDF download
    alert(`Downloading prescription from ${doctorName}...`);
    // In real implementation, this would trigger actual PDF download
  };

  return (
    <div className="prescriptions-list">
      <div className="section-header">
        <h2 className="section-title">My Prescriptions</h2>
        <p className="section-subtitle">Download and manage your medical prescriptions</p>
      </div>
      
      {prescriptions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💊</div>
          <h3>No prescriptions yet</h3>
          <p>Your prescriptions will appear here after doctor consultations</p>
        </div>
      ) : (
        <div className="prescriptions-grid">
          {prescriptions.map((prescription) => (
            <div key={prescription.id} className="prescription-card">
              <div className="prescription-header">
                <div className="prescription-icon">💊</div>
                <div className="prescription-info">
                  <h3 className="doctor-name">{prescription.doctor}</h3>
                  <p className="appointment-date">Appointment: {prescription.appointmentDate}</p>
                </div>
                <button 
                  className="download-btn"
                  onClick={() => handleDownloadPDF(prescription.id, prescription.doctor)}
                >
                  <span className="download-icon">📄</span>
                  Download PDF
                </button>
              </div>
              
              <div className="prescription-content">
                <div className="diagnosis">
                  <h4>Diagnosis</h4>
                  <p>{prescription.diagnosis}</p>
                </div>
                
                <div className="medicines">
                  <h4>Prescribed Medicines</h4>
                  <ul className="medicines-list">
                    {prescription.medicines.map((medicine, index) => (
                      <li key={index} className="medicine-item">
                        <span className="medicine-icon">💊</span>
                        {medicine}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="prescription-date">
                  <span className="date-label">Prescribed on:</span>
                  <span className="date-value">{prescription.prescriptionDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PrescriptionsList;