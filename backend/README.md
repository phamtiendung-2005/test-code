# Rửa Xe Pro - Spring Boot API Backend

REST API cho hệ thống đặt lịch rửa xe, viết bằng **Spring Boot 3.1.5** với H2 Database (In-memory).

## 🚀 Quick Start

### Prerequisites

- Java 17+ (JDK)
- Maven 3.6+
- IDE: IntelliJ IDEA hoặc Eclipse (optional)

### Installation & Run

#### 1. Build Project

```bash
cd d:\test-code\backend
mvn clean install
```

#### 2. Run Application

```bash
mvn spring-boot:run
```

Hoặc chạy file JAR:

```bash
java -jar target/booking-api-1.0.0.jar
```

#### 3. Check API

- API: `http://localhost:8080/api/bookings`
- H2 Console: `http://localhost:8080/h2-console`

## 📋 API Endpoints

### Get All Bookings

```http
GET /api/bookings
```

Response: Array of all bookings

### Get Booking by ID

```http
GET /api/bookings/{id}
```

Example: `GET /api/bookings/1`

### Create New Booking

```http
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

### Update Booking

```http
PUT /api/bookings/{id}
Content-Type: application/json

{
  "status": "confirmed",
  "message": "Đã xác nhận đặt lịch"
}
```

### Delete Booking

```http
DELETE /api/bookings/{id}
```

### Delete All Bookings (Testing)

```http
DELETE /api/bookings
```

## 📊 Booking Model

```java
{
  "id": 1,                    // Auto-generated
  "name": "string",           // Required
  "phone": "string",          // Required (VN format)
  "email": "string",          // Required
  "carType": "string",        // small, medium, large
  "date": "string",           // YYYY-MM-DD
  "time": "string",           // HH:MM
  "service": "string",        // basic, interior, protection, glass, deep, complete
  "message": "string",        // Optional
  "status": "string",         // pending, confirmed, completed, cancelled
  "createdAt": "datetime",    // Auto-generated
  "updatedAt": "datetime"     // Auto-generated
}
```

## 🗄️ Database

### H2 Console Access

URL: `http://localhost:8080/h2-console`

**Login credentials:**

- Driver: org.h2.Driver
- JDBC URL: `jdbc:h2:mem:testdb`
- Username: sa
- Password: (leave empty)

### SQL Queries

```sql
-- View all bookings
SELECT * FROM bookings;

-- View pending bookings
SELECT * FROM bookings WHERE status = 'pending';

-- View bookings by date
SELECT * FROM bookings WHERE date = '2026-05-25';
```

## 🛠️ Project Structure

```
backend/
├── pom.xml                                  # Maven configuration
├── src/main/
│   ├── java/com/ruaxepro/
│   │   ├── BookingApiApplication.java       # Main application class
│   │   ├── model/
│   │   │   └── Booking.java                # Entity model
│   │   ├── repository/
│   │   │   └── BookingRepository.java       # JPA Repository
│   │   ├── service/
│   │   │   └── BookingService.java         # Business logic
│   │   └── controller/
│   │       └── BookingController.java      # REST endpoints
│   └── resources/
│       └── application.properties           # Configuration
└── README.md                               # This file
```

## 🔗 CORS Configuration

API cho phép CORS từ tất cả origins:

```java
@CrossOrigin(origins = "*", allowedHeaders = "*")
```

**Frontend URL**: `http://localhost:3000` hoặc `file://`

## 📝 Configuration (application.properties)

```properties
server.port=8080                                    # Port
spring.datasource.url=jdbc:h2:mem:testdb          # H2 in-memory
spring.jpa.hibernate.ddl-auto=update              # Auto create tables
spring.jpa.show-sql=true                          # Log SQL queries
spring.h2.console.enabled=true                    # Enable H2 console
```

## 🧪 Testing API with cURL

### Create Booking

```bash
curl -X POST http://localhost:8080/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Trần Thị B",
    "phone": "0912345678",
    "email": "b@example.com",
    "carType": "small",
    "date": "2026-05-25",
    "time": "14:00",
    "service": "basic",
    "status": "pending"
  }'
```

### Get All Bookings

```bash
curl http://localhost:8080/api/bookings
```

### Get Specific Booking

```bash
curl http://localhost:8080/api/bookings/1
```

### Update Booking

```bash
curl -X PUT http://localhost:8080/api/bookings/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "confirmed"}'
```

### Delete Booking

```bash
curl -X DELETE http://localhost:8080/api/bookings/1
```

## 🔄 Frontend Integration

Frontend (`d:\test-code\`) tự động kết nối với API này:

```javascript
// ApiService.js - Frontend API client
const apiClient = new ApiClient("http://localhost:8080/api");
const bookingApiService = new BookingApiService(apiClient);

// Create booking
await bookingApiService.createBooking(bookingData);

// Get all bookings
await bookingApiService.getAllBookings();

// Update booking
await bookingApiService.updateBooking(id, updatedData);

// Delete booking
await bookingApiService.deleteBooking(id);
```

## 📦 Technologies

- **Spring Boot**: 3.1.5
- **Spring Data JPA**: ORM
- **H2 Database**: In-memory database
- **Lombok**: Reduce boilerplate code
- **Maven**: Dependency management
- **Java**: 17

## 🐛 Troubleshooting

### Port 8080 already in use

```bash
# Find process using port
netstat -ano | findstr :8080

# Kill process
taskkill /PID <PID> /F

# Or change port in application.properties
server.port=8081
```

### CORS Error in Frontend

- Ensure `@CrossOrigin(origins = "*")` is in `BookingController`
- Check API URL in `ApiService.js`

### H2 Console Not Loading

- Ensure `spring.h2.console.enabled=true` in properties
- Go to: `http://localhost:8080/h2-console`

### Database Not Persisting

- Using H2 in-memory: Data resets on server restart
- For persistence, switch to MySQL or PostgreSQL

## 🚀 Production Deployment

### Switch to MySQL Database

1. Update `pom.xml`:

```xml
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-java</artifactId>
    <version>8.0.33</version>
</dependency>
```

2. Update `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ruaxepro
spring.datasource.username=root
spring.datasource.password=password
spring.jpa.hibernate.ddl-auto=update
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
```

3. Rebuild and run

## 📖 API Documentation

Swagger/Springdoc (optional):

```xml
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>2.0.0</version>
</dependency>
```

Access at: `http://localhost:8080/swagger-ui.html`

## 📧 Support

- Frontend: `d:\test-code\`
- Backend: `d:\test-code\backend\`
- Frontend API Service: `d:\test-code\js\services\ApiService.js`

---

**Version**: 1.0.0
**Last Updated**: May 2026
**License**: MIT
