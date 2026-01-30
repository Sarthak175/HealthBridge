# HealthBridge Frontend

A React + Vite frontend for the HealthBridge application that connects patients and doctors.

## Features

- **Patient Features:**
  - Register and login
  - Book appointments by doctor specialization
  - View personal appointments

- **Doctor Features:**
  - Login to doctor dashboard
  - View patient appointments
  - Manage appointment requests

- **Admin Features:**
  - View all appointments
  - Manage system overview

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Make sure your Spring Boot backend is running on `http://localhost:8080`

## API Integration

The frontend communicates with the Spring Boot backend through:
- JWT authentication
- RESTful API endpoints
- Axios HTTP client

## Project Structure

```
src/
├── components/
│   ├── auth/           # Login & Register
│   ├── appointments/   # Booking & List components
│   └── dashboard/      # Main dashboard
├── services/
│   └── api.js         # API service layer
├── App.jsx            # Main app with routing
└── main.jsx           # Entry point
```