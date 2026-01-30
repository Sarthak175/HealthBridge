import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add JWT token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

// User API
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  getDoctors: () => api.get('/users/doctors'),
  getDoctorsBySpecialization: (specialization) => api.get(`/users/doctors?specialization=${specialization}`),
};

// Appointment API
export const appointmentAPI = {
  bookBySpecialization: (data) => api.post('/api/appointments', data),
  bookAppointment: (data) => {
    const user = JSON.parse(localStorage.getItem('user'));
    return api.post('/api/appointments', {
      patientId: user?.id,
      ...data
    });
  },
  getPatientAppointments: (patientId) => api.get(`/api/appointments/patient/${patientId}`),
  getUserAppointments: () => api.get('/appointments/my'),
  getDoctorAppointments: () => api.get('/appointments/doctor'),
  getAllAppointments: () => api.get('/appointments/all'),
};

export default api;