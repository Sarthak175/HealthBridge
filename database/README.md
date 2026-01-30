# HealthBridge Database Setup

## Prerequisites
1. Install MySQL Server
2. Install MySQL Workbench
3. Start MySQL service

## Setup Instructions

### 1. Open MySQL Workbench
- Connect to your local MySQL server
- Default connection: localhost:3306
- Username: root
- Password: (your MySQL root password)

### 2. Run the Database Schema
1. Open `healthbridge_schema.sql` in MySQL Workbench
2. Execute the entire script (Ctrl+Shift+Enter)
3. This will create:
   - Database: `healthbridge_db`
   - Tables: users, appointments, prescriptions, medical_records
   - Sample data with test users

### 3. Update Application Configuration
Update `src/main/resources/application.properties`:
```properties
spring.datasource.password=YOUR_MYSQL_ROOT_PASSWORD
```

### 4. Test Database Connection
Run the Spring Boot application:
```bash
mvn spring-boot:run
```

## Sample Users (Password: "password" for all)
- **Admin**: admin@healthbridge.com
- **Doctors**: 
  - sarah.johnson@healthbridge.com (Cardiology)
  - michael.chen@healthbridge.com (Neurology)
  - emily.davis@healthbridge.com (Pediatrics)
  - robert.wilson@healthbridge.com (Orthopedics)
  - lisa.anderson@healthbridge.com (Dermatology)
- **Patient**: john.doe@email.com

## Database Structure
- **users**: Stores all users (patients, doctors, admins)
- **appointments**: Patient-doctor appointments
- **prescriptions**: Medical prescriptions
- **medical_records**: Patient medical history