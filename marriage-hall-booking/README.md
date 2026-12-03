
# Marriage Hall Booking Management System

## 🚀 Live Deployment

**Live Website:** https://marriage-hall-booking-system-196.onrender.com/





# Marriage Hall Booking Management System

A beginner-friendly full-stack mini-project: HTML5 + Bootstrap 5 + Vanilla JavaScript frontend, Spring Boot REST API, Spring Data JPA and MySQL.

## Requirements
- Java 17 or newer (Java 17 recommended for project evaluation)
- Maven 3.8+
- MySQL 8+

## Database setup
1. Start MySQL.
2. Run `src/main/resources/schema.sql` in MySQL Workbench (or create database manually). The app uses `createDatabaseIfNotExist=true` and Hibernate `ddl-auto=update`.
3. Default settings are for local MySQL root password `root`. Override them before startup if needed:
   - Windows CMD: `set DB_USERNAME=root` then `set DB_PASSWORD=your_password`
   - PowerShell: `$env:DB_USERNAME="root"` and `$env:DB_PASSWORD="your_password"`
   - `DB_URL` can also be overridden.

## Run in Eclipse / STS
1. File → Import → Maven → Existing Maven Projects.
2. Select the project folder containing `pom.xml` → Finish. Wait for Maven dependencies to download.
3. Edit `src/main/resources/application.properties` if your MySQL username/password differ.
4. Right-click `MarriageHallBookingApplication.java` → Run As → Spring Boot App.
5. Open `http://localhost:8080`.

Alternatively, from a terminal in this project directory run `mvn spring-boot:run`.

## API
Base URL: `/api/v1/hall-bookings`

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

## Validation and rules
- Event date cannot be in the past.
- Hall capacity must be at least 51.
- Rent must be greater than zero.
- Status must be `CONFIRMED`, `PENDING`, or `CANCELLED`.
- The same hall cannot have two non-cancelled bookings on the same date. Cancelled bookings don't block new bookings.
- Updates ignore the record being updated when checking conflicts.
- Validation errors are returned as JSON with an `error` field (400); missing records return 404; booking conflicts return 409.

## Frontend features
- Create and edit booking form
- Records table with edit/delete actions and delete confirmation
- Status, capacity, and date range reports/filters
- CSV export of the currently displayed table
- Responsive layout and summary counts


