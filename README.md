## 18. Version History

| Version | Description |
|---------|-------------|
| Version 1.0 | Initial Sunrise Dental Clinic system uploaded to GitHub |
| Version 1.1 | Project README and documentation improved |
| Version 1.2 | Further project updates and improvements will be recorded using Git commits |

Git commit history is maintained to demonstrate the development and version-control process.
# Sunrise Dental Clinic — Appointment & Patient Management System

## 1. Project Overview

The **Sunrise Dental Clinic Appointment and Patient Management System** is a Java-based web application developed to support the daily activities of a dental clinic.

The system allows authorized staff members to manage patient appointments, search appointment information, manage dentists and treatments, calculate bills, and securely access the system.

The application uses **Java Servlets, JDBC and DAO architecture** for the backend, **HTML, CSS and JavaScript** for the frontend, and **MySQL** for database management.

The project is developed using **IntelliJ IDEA** and **Maven**.

---

## 2. Main Features

The system provides the following main functions:

1. **User Authentication**
    - Secure username and password login
    - Role-based access control
    - Session management

2. **Appointment Management**
    - Register new appointments
    - Store patient information
    - Select dentist and treatment
    - Record appointment date and time
    - Prevent double booking
    - Cancel appointments

3. **Appointment Search**
    - Search appointments using appointment number
    - Display appointment details

4. **Billing**
    - Calculate consultation charges
    - Calculate treatment charges
    - Generate total bill
    - Display printable billing information

5. **Dashboard**
    - Display system statistics
    - Provide access to major system functions

6. **Security**
    - Authentication
    - Authorization
    - Protected system functions
    - Password handling
    - Session management

7. **Validation**
    - Required field validation
    - Appointment validation
    - Telephone number validation
    - Duplicate appointment prevention

8. **Audit Logging**
    - Records important system activities

9. **Help Section**
    - Provides instructions for system users

10. **Logout**
- Safely terminates the current user session

---

## 3. Technologies Used

| Technology | Purpose |
|------------|---------|
| Java | Backend application development |
| Java Servlets | Web request processing |
| JDBC | Database connectivity |
| MySQL | Database management |
| HTML | Web page structure |
| CSS | User interface styling |
| JavaScript | Client-side functionality |
| Maven | Project and dependency management |
| IntelliJ IDEA | Development environment |
| XAMPP | Local MySQL environment |
| Git | Version control |
| GitHub | Source-code repository |

---

## 4. System Architecture

The application follows a structured architecture consisting of:

- **Model Layer**
- **DAO Layer**
- **Servlet Layer**
- **Filter Layer**
- **Utility Layer**
- **Web Interface**
- **Database Layer**

### Main Structure

```text
Sunrise Dental Clinic
│
├── Model
│   ├── User
│   ├── Appointment
│   ├── Dentist
│   ├── Treatment
│   └── Bill
│
├── DAO
│   ├── UserDAO
│   ├── AppointmentDAO
│   ├── DentistDAO
│   ├── TreatmentDAO
│   ├── BillDAO
│   └── DBConnection
│
├── Servlets
│   ├── LoginServlet
│   ├── LogoutServlet
│   ├── AppointmentServlet
│   ├── DashboardServlet
│   ├── DentistServlet
│   ├── TreatmentServlet
│   └── BillServlet
│
├── Filter
│   └── AuthFilter
│
├── Utilities
│   ├── PasswordUtil
│   ├── ValidationUtil
│   ├── JsonResponse
│   └── AuditLog
│
└── Web Interface
    ├── index.html
    ├── dashboard.html
    ├── register.html
    ├── search.html
    ├── bill.html
    └── help.html