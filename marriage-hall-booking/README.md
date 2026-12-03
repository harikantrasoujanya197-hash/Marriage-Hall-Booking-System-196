# Marriage Hall Booking Management System

## 🚀 Live Deployment

**Live Website:** [https://marriage-hall-booking-system-196.onrender.com/](https://marriage-hall-booking-system-196.onrender.com/)

## Project Overview

A beginner-friendly full-stack mini-project developed to manage marriage hall bookings efficiently.

The application uses HTML5, Bootstrap 5, and Vanilla JavaScript for the frontend, Spring Boot REST API for the backend, Spring Data JPA for database operations, and MySQL for data storage.

The system allows users to create, view, update, and delete bookings, manage booking information, and generate reports based on event dates, hall capacity, and booking status.

## Features

- Add new hall bookings.
- View all existing bookings.
- Update existing booking details.
- Delete bookings with confirmation.
- Search and filter booking records.
- Generate reports by event date range.
- Generate reports by minimum hall capacity.
- Generate reports by booking status.
- Export the currently displayed table to CSV.
- Validate booking details before saving.
- Prevent duplicate non-cancelled bookings for the same hall and date.
- Responsive user interface.
- Summary counts for booking status.

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS, Bootstrap 5, Vanilla JavaScript |
| Backend | Java, Spring Boot, Spring Web |
| Database | MySQL 8, Spring Data JPA, Hibernate |
| Build Tool | Maven |
| IDE | Eclipse / Spring Tools for Eclipse |
| Database Tool | MySQL Workbench |
| Deployment | Render |

## Requirements

- Java 17 or newer (Java 17 recommended for project evaluation)
- Maven 3.8+
- MySQL 8+

## Database Setup

1. Start MySQL.
2. Run `src/main/resources/schema.sql` in MySQL Workbench, or create the database manually.
3. The application uses `createDatabaseIfNotExist=true` and Hibernate `ddl-auto=update`.
4. Configure your database username and password before starting the application.

The default local settings use the MySQL username `root` and password `root`. Override them if your local MySQL credentials differ.

### Environment Variables

| Variable | Description |
|---|---|
| `DB_URL` | MySQL JDBC connection URL |
| `DB_USERNAME` | MySQL username |
| `DB_PASSWORD` | MySQL password |

**Windows CMD:**

```cmd
set DB_USERNAME=root
set DB_PASSWORD=your_password
```

**PowerShell:**

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_password"
```

Never upload actual database passwords or sensitive credentials to GitHub.

## Run in Eclipse / STS

1. Open Eclipse or Spring Tools for Eclipse.
2. Select **File → Import → Maven → Existing Maven Projects**.
3. Select the project folder containing `pom.xml`.
4. Click **Finish** and wait for Maven dependencies to download.
5. Edit `src/main/resources/application.properties` if your MySQL username or password differs.
6. Right-click `MarriageHallBookingApplication.java`.
7. Select **Run As → Spring Boot App**.
8. Open the application in your browser:

   `http://localhost:8080`

### Run Using Maven

Alternatively, open a terminal in the project directory and run:

```bash
mvn spring-boot:run
```

## API Endpoints

**Base URL:** `/api/v1/hall-bookings`

| Method | Endpoint | Description | Success |
|---|---|---|---|
| POST | `/api/v1/hall-bookings` | Create booking | 201 |
| GET | `/api/v1/hall-bookings` | List bookings | 200 |
| GET | `/api/v1/hall-bookings/{id}` | Get one booking | 200 |
| PUT | `/api/v1/hall-bookings/{id}` | Update booking | 200 |
| DELETE | `/api/v1/hall-bookings/{id}` | Delete booking | 204 |
| GET | `/api/v1/hall-bookings/reports/dates?start=YYYY-MM-DD&end=YYYY-MM-DD` | Date range report | 200 |
| GET | `/api/v1/hall-bookings/reports/capacity?minCapacity=51` | Capacity report | 200 |
| GET | `/api/v1/hall-bookings/reports/status?status=PENDING` | Status report | 200 |

## Validation and Rules

- Event date cannot be in the past.
- Hall capacity must be at least 51.
- Rent must be greater than zero.
- Status must be `CONFIRMED`, `PENDING`, or `CANCELLED`.
- The same hall cannot have two non-cancelled bookings on the same date.
- Cancelled bookings do not block new bookings.
- Updates ignore the record being updated when checking booking conflicts.
- Validation errors are returned as JSON with an `error` field and HTTP status 400.
- Missing records return HTTP status 404.
- Booking conflicts return HTTP status 409.

## Core Modules

| Module | Description |
|---|---|
| Booking Management | Create, view, update, and delete bookings. |
| Booking Validation | Validate dates, capacity, rent, and booking status. |
| Conflict Prevention | Prevent duplicate active bookings for the same hall and date. |
| Reports and Filters | Filter bookings by date range, capacity, and status. |
| CSV Export | Export the currently displayed booking table. |

## Screenshots

Create a folder named `screenshots/` in your GitHub repository and add screenshots of your actual application.

### Home Page

![Home Page](screenshots/home-page.png)

### Booking Management

![Booking Management](screenshots/booking-management.png)

### Booking Reports

![Booking Reports](screenshots/booking-reports.png)

### Booking Reports Results

![Booking Reports Results](screenshots/booking-reports-results.png)

## Author Details

**Name:** Soujanya Suresh Harikantra

**USN / Roll Number:** Add your USN here

**Course:** B.E. Computer Science and Engineering

**Project Type:** Mini Project
