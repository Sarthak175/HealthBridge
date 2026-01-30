# HealthBridge

A comprehensive healthcare management system that connects patients with healthcare providers through a modern web platform.

## 🏥 Features

- **Patient Portal**: Book appointments, view medical history, manage prescriptions
- **Doctor Dashboard**: Manage appointments, patient records, and prescriptions  
- **Appointment Management**: Real-time scheduling and booking system
- **Secure Authentication**: JWT-based authentication with role-based access
- **Responsive Design**: Modern UI built with React and Tailwind CSS

## 🛠️ Tech Stack

### Backend
- **Java 17** with Spring Boot 3.2.5
- **Spring Security** for authentication & authorization
- **Spring Data JPA** for database operations
- **MySQL** database
- **JWT** for secure token-based authentication
- **Maven** for dependency management

### Frontend
- **React 19** with modern hooks
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API communication

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8.0+
- Maven 3.6+

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd com.healthbridge
   ```

2. **Configure Database**
   - Create MySQL database: `healthbridge`
   - Update `src/main/resources/application.properties` with your database credentials

3. **Run Database Scripts**
   ```bash
   mysql -u root -p healthbridge < database/create_tables.sql
   mysql -u root -p healthbridge < database/demo_users.sql
   ```

4. **Start Backend Server**
   ```bash
   mvn spring-boot:run
   ```
   Backend runs on `http://localhost:8080`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd healthbridge-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Frontend runs on `http://localhost:5173`

## 📁 Project Structure

```
com.healthbridge/
├── src/main/java/com/healthbridge/    # Spring Boot backend
│   ├── controller/                    # REST API controllers
│   ├── model/                        # JPA entities
│   ├── repository/                   # Data access layer
│   ├── service/                      # Business logic
│   └── security/                     # Authentication & authorization
├── healthbridge-frontend/            # React frontend
│   ├── src/components/              # React components
│   └── src/services/                # API service layer
├── database/                        # SQL scripts
└── .github/workflows/               # CI/CD pipelines
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Appointments
- `GET /api/appointments` - Get user appointments
- `POST /api/appointments` - Book new appointment
- `PUT /api/appointments/{id}` - Update appointment

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/department/{dept}` - Get doctors by department

## 🧪 Testing

### Backend Tests
```bash
mvn test
```

### Frontend Tests
```bash
cd healthbridge-frontend
npm run test
```

## 🚀 Deployment

### Production Build
```bash
# Backend
mvn clean package

# Frontend
cd healthbridge-frontend
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## 👥 Team

Built with ❤️ for better healthcare management.