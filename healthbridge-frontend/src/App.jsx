import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import RoleRedirect from './components/RoleRedirect';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import HomePage from './components/HomePage';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import BookAppointment from './components/BookAppointment';
import MyAppointments from './components/MyAppointments';
import AppointmentDetails from './components/AppointmentDetails';
import MyAppointmentsPage from './components/MyAppointmentsPage';
import ElegantLogin from './components/ElegantLogin';
import ModernPatientDashboard from './components/ModernPatientDashboard';
import Dashboard from './components/Dashboard';
import PatientDashboard from './components/PatientDashboard';
import DoctorDashboard from './components/DoctorDashboardNew';
import DoctorPortal from './components/DoctorPortal';
import DoctorPatients from './components/DoctorPatients';
import DoctorAppointments from './components/DoctorAppointments';
import DoctorPrescriptions from './components/DoctorPrescriptions';
import DoctorMessages from './components/DoctorMessages';
import UserDashboard from './components/UserDashboard';
import DepartmentDoctors from './components/DepartmentDoctors';

function AppContent() {
  const location = useLocation();
  const showNavbar = location.pathname !== '/landing' && location.pathname !== '/login';

  return (
    <div className="App">
      {showNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<PatientDashboard />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/login" element={<ElegantLogin />} />
        <Route path="/modern-dashboard" element={<ModernPatientDashboard />} />
        <Route path="/login" element={<LoginPage />} />
        
        {/* Protected Doctor Routes */}
        <Route path="/doctor/dashboard" element={
          <ProtectedRoute allowedRoles={['ROLE_DOCTOR', 'doctor']}>
            <DoctorPortal />
          </ProtectedRoute>
        } />
        <Route path="/doctor/patients" element={
          <ProtectedRoute allowedRoles={['ROLE_DOCTOR', 'doctor']}>
            <DoctorPatients />
          </ProtectedRoute>
        } />
        <Route path="/doctor/appointments" element={
          <ProtectedRoute allowedRoles={['ROLE_DOCTOR', 'doctor']}>
            <DoctorAppointments />
          </ProtectedRoute>
        } />
        <Route path="/doctor/prescriptions" element={
          <ProtectedRoute allowedRoles={['ROLE_DOCTOR', 'doctor']}>
            <DoctorPrescriptions />
          </ProtectedRoute>
        } />
        <Route path="/doctor/messages" element={
          <ProtectedRoute allowedRoles={['ROLE_DOCTOR', 'doctor']}>
            <DoctorMessages />
          </ProtectedRoute>
        } />
        
        {/* Protected Patient Routes */}
        <Route path="/user/dashboard" element={
          <ProtectedRoute allowedRoles={['patient', 'user', 'ROLE_USER']}>
            <PatientDashboard />
          </ProtectedRoute>
        } />
        <Route path="/patient/dashboard" element={
          <ProtectedRoute allowedRoles={['patient', 'user', 'ROLE_USER']}>
            <PatientDashboard />
          </ProtectedRoute>
        } />
        <Route path="/patient/appointments" element={
          <ProtectedRoute allowedRoles={['patient', 'user', 'ROLE_USER']}>
            <MyAppointmentsPage />
          </ProtectedRoute>
        } />
        
        {/* Legacy routes for backward compatibility */}
        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        
        {/* Test route for doctor dashboard */}
        <Route path="/test-doctor" element={<DoctorDashboard />} />
        
        {/* General protected routes */}
        <Route path="/book-appointment" element={
          <ProtectedRoute>
            <BookAppointment />
          </ProtectedRoute>
        } />
        <Route path="/my-appointments" element={
          <ProtectedRoute>
            <MyAppointments />
          </ProtectedRoute>
        } />
        <Route path="/appointment/:id" element={
          <ProtectedRoute>
            <AppointmentDetails />
          </ProtectedRoute>
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <PatientDashboard />
          </ProtectedRoute>
        } />
        <Route path="/department/:name" element={
          <ProtectedRoute>
            <DepartmentDoctors />
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;