import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { appointmentAPI } from '../services/api';

const AppointmentDetails = () => {
  const { id } = useParams();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAppointmentDetails();
  }, [id]);

  const fetchAppointmentDetails = async () => {
    try {
      const response = await appointmentAPI.getUserAppointments();
      const appointmentData = response.data.find(apt => apt.id.toString() === id);
      setAppointment(appointmentData);
    } catch (error) {
      console.error('Failed to fetch appointment details:', error);
    }
    setLoading(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading appointment details...</p>
        </div>
      </div>
    );
  }

  if (!appointment) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Appointment Not Found</h2>
          <button
            onClick={() => navigate('/my-appointments')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Back to Appointments
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={() => navigate('/my-appointments')}
              className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              ← Back to Appointments
            </button>
            <h1 className="text-xl font-bold text-gray-800">Appointment Details</h1>
            <div></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="py-8 px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Status Banner */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {appointment.specialization || 'General Consultation'}
                </h2>
                <p className="text-gray-600">Appointment #{appointment.id}</p>
              </div>
              <span className={`px-4 py-2 rounded-full text-lg font-medium ${getStatusColor(appointment.status)}`}>
                {appointment.status || 'Pending'}
              </span>
            </div>
          </div>

          {/* Appointment Information */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">📅 Appointment Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Date & Time</p>
                  <p className="text-lg font-semibold">{formatDate(appointment.appointmentTime)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Specialty</p>
                  <p className="text-lg font-semibold">{appointment.specialization || 'General Medicine'}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Consultation Type</p>
                  <p className="text-lg font-semibold">In-Person Visit</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Duration</p>
                  <p className="text-lg font-semibold">30 minutes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Doctor Information */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">👨⚕️ Doctor Information</h3>
            <div className="flex items-start space-x-4">
              <div className="w-20 h-20 bg-blue-200 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold text-2xl">Dr</span>
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-semibold text-gray-800">Dr. {appointment.doctorEmail}</h4>
                <p className="text-gray-600 mb-2">{appointment.specialization} Specialist</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div>
                    <p className="text-sm text-gray-600">Experience</p>
                    <p className="font-semibold">10+ Years</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Rating</p>
                    <p className="font-semibold">⭐ 4.8/5</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Patients Treated</p>
                    <p className="font-semibold">2,500+</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hospital Information */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">🏥 Hospital Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-lg mb-2">HealthBridge Medical Center</h4>
                <div className="space-y-2">
                  <p className="flex items-center text-gray-600">
                    <span className="mr-2">📍</span>
                    123 Medical Plaza, Healthcare District
                  </p>
                  <p className="flex items-center text-gray-600">
                    <span className="mr-2">📞</span>
                    1-800-HEALTH (1-800-432-584)
                  </p>
                  <p className="flex items-center text-gray-600">
                    <span className="mr-2">✉️</span>
                    info@healthbridge.com
                  </p>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Facilities Available</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• 24/7 Emergency Services</li>
                  <li>• Free Parking Available</li>
                  <li>• Wheelchair Accessible</li>
                  <li>• Pharmacy On-Site</li>
                  <li>• Laboratory Services</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Pre-Appointment Instructions */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">📋 Pre-Appointment Instructions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">What to Bring:</h4>
                <ul className="space-y-1 text-gray-700">
                  <li>• Valid government-issued ID</li>
                  <li>• Insurance card</li>
                  <li>• Previous medical records</li>
                  <li>• Current medications list</li>
                  <li>• Payment method</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Preparation:</h4>
                <ul className="space-y-1 text-gray-700">
                  <li>• Arrive 15 minutes early</li>
                  <li>• Wear comfortable clothing</li>
                  <li>• Avoid heavy meals 2 hours before</li>
                  <li>• Prepare list of symptoms</li>
                  <li>• Bring a companion if needed</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="bg-green-600 text-white py-4 rounded-lg hover:bg-green-700 transition-colors font-semibold">
              📞 Call Hospital
            </button>
            <button className="bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              📍 Get Directions
            </button>
            <button className="bg-purple-600 text-white py-4 rounded-lg hover:bg-purple-700 transition-colors font-semibold">
              📄 Download Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentDetails;