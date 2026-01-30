import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { appointmentAPI } from '../services/api';

const Dashboard = () => {
  const [userRole, setUserRole] = useState('');
  const [appointments, setAppointments] = useState([]);
  const [bookingData, setBookingData] = useState({
    specialization: '',
    dateTime: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    
    if (!token) {
      navigate('/');
      return;
    }
    
    setUserRole(role);
    fetchAppointments(role);
  }, [navigate]);

  const fetchAppointments = async (role) => {
    try {
      let response;
      if (role === 'ROLE_USER') {
        response = await appointmentAPI.getUserAppointments();
      } else if (role === 'ROLE_DOCTOR') {
        response = await appointmentAPI.getDoctorAppointments();
      } else if (role === 'ROLE_ADMIN') {
        response = await appointmentAPI.getAllAppointments();
      }
      setAppointments(response.data);
    } catch (error) {
      console.error('Failed to fetch appointments:', error);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      await appointmentAPI.bookBySpecialization(bookingData);
      alert('Appointment booked successfully!');
      setBookingData({ specialization: '', dateTime: '' });
      fetchAppointments(userRole);
    } catch (error) {
      alert('Booking failed: ' + (error.response?.data?.message || 'Please try again'));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  const specializations = ['Cardiology', 'Dermatology', 'Neurology', 'Orthopedics', 'Pediatrics'];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">HealthBridge Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span>Role: {userRole?.replace('ROLE_', '')}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="p-6">
        {userRole === 'ROLE_USER' && (
          <div className="bg-white p-6 rounded-lg shadow mb-6">
            <h2 className="text-lg font-bold mb-4">Book Appointment</h2>
            <form onSubmit={handleBooking} className="flex gap-4">
              <select
                value={bookingData.specialization}
                onChange={(e) => setBookingData({...bookingData, specialization: e.target.value})}
                className="p-2 border rounded"
                required
              >
                <option value="">Select Specialization</option>
                {specializations.map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
              <input
                type="datetime-local"
                value={bookingData.dateTime}
                onChange={(e) => setBookingData({...bookingData, dateTime: e.target.value})}
                className="p-2 border rounded"
                required
              />
              <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Book
              </button>
            </form>
          </div>
        )}

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold mb-4">
            {userRole === 'ROLE_USER' ? 'My Appointments' : 
             userRole === 'ROLE_DOCTOR' ? 'Patient Appointments' : 'All Appointments'}
          </h2>
          
          {appointments.length === 0 ? (
            <p className="text-gray-500">No appointments found.</p>
          ) : (
            <div className="space-y-3">
              {appointments.map(appointment => (
                <div key={appointment.id} className="p-4 border rounded">
                  <p><strong>Date:</strong> {new Date(appointment.appointmentTime).toLocaleString()}</p>
                  {userRole === 'ROLE_USER' && <p><strong>Doctor:</strong> {appointment.doctorEmail}</p>}
                  {userRole === 'ROLE_DOCTOR' && <p><strong>Patient:</strong> {appointment.userEmail}</p>}
                  {userRole === 'ROLE_ADMIN' && (
                    <>
                      <p><strong>Patient:</strong> {appointment.userEmail}</p>
                      <p><strong>Doctor:</strong> {appointment.doctorEmail}</p>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;