# Frontend + Backend Integration Guide

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                  Frontend (d:\test-code\)               │
│              (HTML5 + CSS3 + Vanilla JS)                │
└───────────────────────┬─────────────────────────────────┘
                        │
                    HTTP REST API
                   (CORS enabled)
                        │
        ┌───────────────┴───────────────┐
        ↓                               ↓
┌──────────────────────┐      ┌──────────────────────┐
│  ApiService.js       │      │  Spring Boot API     │
│  (API Client)        │      │  (d:\test-code\      │
│                      │      │   backend\)          │
│ - ApiClient          │      │                      │
│ - BookingApiService  │      │ - REST Controllers   │
└──────────────────────┘      │ - Services           │
                              │ - H2 Database        │
                              └──────────────────────┘
```

## Frontend to Backend Communication

### 1. Frontend Setup (d:\test-code\)

#### API Service (`js/services/ApiService.js`)

```javascript
// Initialize API client
const apiClient = new ApiClient("http://localhost:8080/api");
const bookingApiService = new BookingApiService(apiClient);

// Use in controller
const booking = await bookingApiService.createBooking(formData);
```

#### Controller Usage (`js/controllers/AppController.js`)

```javascript
// When form is submitted
async handleBookingSubmit(formData) {
    try {
        const booking = await this.bookingApiService.createBooking(formData);
        this.bookingFormView.showSuccess('Success!');
    } catch (error) {
        // Fallback to localStorage if API fails
        this.handleBookingSubmitFallback(formData);
    }
}
```

### 2. Backend Setup (d:\test-code\backend\)

#### Spring Boot Configuration

- **Port**: 8080
- **API Base URL**: `http://localhost:8080/api`
- **Database**: H2 (In-memory)
- **CORS**: Enabled for all origins

#### Build & Run

```bash
cd d:\test-code\backend
mvn clean install
mvn spring-boot:run
```

Server will start at: `http://localhost:8080`

## API Endpoints

### Bookings

| Method | Endpoint             | Purpose            |
| ------ | -------------------- | ------------------ |
| GET    | `/api/bookings`      | List all bookings  |
| GET    | `/api/bookings/{id}` | Get booking by ID  |
| POST   | `/api/bookings`      | Create new booking |
| PUT    | `/api/bookings/{id}` | Update booking     |
| DELETE | `/api/bookings/{id}` | Delete booking     |

### Request/Response Examples

#### Create Booking

**Request:**

```javascript
POST /api/bookings
Content-Type: application/json

{
  "name": "Nguyễn Văn A",
  "phone": "0912345678",
  "email": "user@example.com",
  "carType": "medium",
  "date": "2026-05-25",
  "time": "10:00",
  "service": "basic",
  "message": "Làm sạch bên ngoài",
  "status": "pending"
}
```

**Response:**

```json
{
  "id": 1,
  "name": "Nguyễn Văn A",
  "phone": "0912345678",
  "email": "user@example.com",
  "carType": "medium",
  "date": "2026-05-25",
  "time": "10:00",
  "service": "basic",
  "message": "Làm sạch bên ngoài",
  "status": "pending",
  "createdAt": "2026-05-21T10:30:00",
  "updatedAt": "2026-05-21T10:30:00"
}
```

## Frontend Features

### 1. API Integration

- Automatic API calls on booking submission
- Graceful fallback to localStorage if API unavailable
- Error handling and retry logic
- Loading states during API calls

### 2. Automatic API Loading

```javascript
// On app init
loadExistingBookings() {
    this.bookingApiService.getAllBookings()
        .then(bookings => console.log('Loaded:', bookings))
        .catch(error => console.warn('Using localStorage'))
}
```

### 3. Console Debugging

```javascript
// Access from DevTools console
window.app.bookingApiService.getAllBookings();
window.app.bookingApiService.createBooking(data);
window.app.bookingApiService.updateBooking(id, data);
window.app.bookingApiService.deleteBooking(id);
```

## Running Both Frontend & Backend

### Terminal 1 - Start Backend

```bash
cd d:\test-code\backend
mvn spring-boot:run
```

Wait for: `Started BookingApiApplication in X seconds`

### Terminal 2 - Start Frontend

```bash
# In VS Code, right-click index.html
# Select "Open with Live Server"
# Or open directly: file:///d:/test-code/index.html
```

Both should now be running:

- **Frontend**: `http://localhost:5500` (Live Server) or file://
- **Backend**: `http://localhost:8080`

## Testing Integration

### 1. Open DevTools (F12)

```javascript
// Check API connection
window.app.bookingApiService.getAllBookings();
// Should return array or network error
```

### 2. Submit Booking Form

- Fill form and submit
- Watch Network tab in DevTools
- See POST request to `http://localhost:8080/api/bookings`
- Check response data

### 3. H2 Database Console

- Go to: `http://localhost:8080/h2-console`
- Login (sa / empty password)
- Run: `SELECT * FROM bookings;`
- See newly created bookings

## Error Handling

### API Error Responses

#### 400 Bad Request

- Invalid booking data
- Missing required fields
- Fix: Check form validation

#### 404 Not Found

- Booking ID doesn't exist
- Fix: Use correct booking ID

#### 500 Server Error

- Backend error
- Check server logs

### Frontend Error Handling

```javascript
try {
  const booking = await this.bookingApiService.createBooking(data);
} catch (error) {
  if (error.message === "Failed to fetch") {
    // API not running
    this.useLocalStorageFallback();
  } else {
    // Other error
    this.showErrorMessage(error);
  }
}
```

## Switching to Production Database

### Option 1: MySQL

```xml
<!-- pom.xml -->
<dependency>
    <groupId>mysql</groupId>
    <artifactId>mysql-connector-java</artifactId>
    <version>8.0.33</version>
</dependency>
```

```properties
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/ruaxepro
spring.datasource.username=root
spring.datasource.password=password
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
```

### Option 2: PostgreSQL

```xml
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <version>42.6.0</version>
</dependency>
```

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/ruaxepro
spring.datasource.username=postgres
spring.datasource.password=password
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQL10Dialect
```

## Development Workflow

1. **Frontend Changes**
   - Edit HTML/CSS/JS in `d:\test-code\`
   - Live Server auto-reloads
   - No backend restart needed

2. **Backend Changes**
   - Edit Java code in `d:\test-code\backend\`
   - DevTools auto-restarts Spring Boot
   - Database resets (H2 in-memory)

3. **Database Issues**
   - H2 Console: `http://localhost:8080/h2-console`
   - Check tables: `SHOW TABLES;`
   - Clear data: `DELETE FROM bookings;`

## Debugging Tips

### Network Issues

```javascript
// Check if API responds
fetch("http://localhost:8080/api/bookings")
  .then((r) => r.json())
  .then((data) => console.log(data))
  .catch((e) => console.error("API Error:", e));
```

### Database Issues

- Check H2 Console at `http://localhost:8080/h2-console`
- Verify data with SQL queries
- Check server logs for exceptions

### CORS Issues

- Ensure `@CrossOrigin(origins = "*")` in BookingController
- Check browser console for CORS errors
- Verify frontend URL is allowed

## Useful Commands

```bash
# Build backend
cd d:\test-code\backend && mvn clean install

# Run backend
mvn spring-boot:run

# Check if port 8080 is in use
netstat -ano | findstr :8080

# Kill process on port 8080
taskkill /PID <PID> /F

# Maven clean
mvn clean

# Maven test
mvn test
```

## File Structure

```
d:\test-code\
├── index.html                          # Frontend app
├── css/style.css                       # Styles
├── js/
│   ├── services/
│   │   └── ApiService.js              # API client ⭐
│   ├── models/BookingModel.js
│   ├── views/Views.js
│   └── controllers/AppController.js   # Uses ApiService
├── backend/                           # Spring Boot project
│   ├── pom.xml
│   ├── src/main/java/com/ruaxepro/
│   │   ├── BookingApiApplication.java
│   │   ├── model/Booking.java
│   │   ├── repository/BookingRepository.java
│   │   ├── service/BookingService.java
│   │   └── controller/BookingController.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── README.md
└── MVC_ARCHITECTURE.md
```

---

**Integration Status**: ✅ Complete
**Version**: 1.0.0
**Last Updated**: May 2026
