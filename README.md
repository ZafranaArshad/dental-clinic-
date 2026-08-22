# Sunrise Dental Clinic — Appointment & Patient Management System

Menu-driven Java web application for **Sunrise Dental Clinic, Colombo**. Staff can log in, register appointments, search patient records, calculate bills, and print receipts.

The system uses **MySQL (XAMPP)** for data storage. The user interface is developed using **HTML, CSS, and JavaScript**, while the backend uses **Java Servlets, DAO, and JDBC**. The project is built with **Maven** and developed using **IntelliJ IDEA**.

## What the System Does

The Sunrise Dental Clinic system provides the following main functions:

1. **User Authentication** — username and password authentication for authorized staff.
2. **Register New Appointment** — records patient details, dentist, treatment, appointment date and time.
3. **Display Appointment Details** — searches appointment information using the appointment number.
4. **Calculate and Print Bill** — calculates consultation and treatment charges and provides a printable receipt.
5. **Help Section** — provides instructions for staff members.
6. **Logout** — safely ends the current user session.

### Additional Features

- Dashboard statistics
- Double-booking prevention
- Appointment cancellation
- Audit logging
- Sri Lankan telephone number validation
- Role-based access control
- Password protection
- Appointment status management

## Default Staff Accounts

| Username | Password | Role |
|----------|----------|------|
| `admin` | `Admin@123` | ADMIN |
| `staff` | `Staff@123` | STAFF |

> For security reasons, default credentials should be changed before production deployment.

## Software Requirements

The following software is required to run the project:

- JDK 17 or newer
- IntelliJ IDEA Community or Ultimate Edition
- Apache Maven
- XAMPP
- MySQL
- Modern web browser

The project uses Maven for dependency management and build configuration.

## Database Setup

The system uses **MySQL** as its database.

### Steps

1. Open the XAMPP Control Panel.
2. Start **Apache** and **MySQL**.
3. Open phpMyAdmin.
4. Create/import the required database using:

```text
database/sunrise_dental.sql