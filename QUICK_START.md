# 🚀 Quick Start Guide - Rửa Xe Pro

## Khởi Động Nhanh (3 Bước)

### 📋 Yêu Cầu
- ✅ Java 17+ (cho backend)
- ✅ Maven 3.6+ (cho backend)
- ✅ VS Code (cho frontend)
- ✅ Live Server Extension (optional, cho frontend)

---

## ⚡ Cách 1: Chỉ Frontend (Nhanh nhất)

Nếu chỉ muốn test frontend mà không cần backend/database:

### Bước 1: Mở Frontend
```bash
# Option A: Dùng Live Server
# 1. Right-click index.html
# 2. Select "Open with Live Server"

# Option B: Mở trực tiếp
# Double-click d:\test-code\index.html
```

✅ **Done!** Website mở tại `http://localhost:5500`

**Lưu ý:** Dữ liệu form sẽ lưu ở localStorage (tạm thời), không lưu database.

---

## 🔥 Cách 2: Frontend + Backend (Đầy Đủ)

Chạy cả frontend và backend để lưu dữ liệu vào database:

### Terminal 1: Khởi Chạy Backend
```bash
cd d:\test-code\backend
mvn clean install
mvn spring-boot:run
```

**Chờ tới khi thấy:**
```
Started BookingApiApplication in X.XXX seconds
```

✅ Backend chạy ở: `http://localhost:8080`
✅ H2 Console: `http://localhost:8080/h2-console`

### Terminal 2: Khởi Chạy Frontend
```bash
# Right-click index.html → "Open with Live Server"
# Hoặc double-click index.html
```

✅ Frontend chạy ở: `http://localhost:5500`

### Test Integration
1. Mở DevTools (F12)
2. Điền form và submit
3. Kiểm tra:
   - Network tab: POST tới `http://localhost:8080/api/bookings`
   - Console: Thông báo success
   - H2 Console: `http://localhost:8080/h2-console`

✅ Dữ liệu đã được lưu vào database!

---

## 🧪 Testing API từ Console

Mở DevTools (F12) và chạy:

```javascript
// ✅ Get all bookings từ database
window.app.bookingApiService.getAllBookings()

// ✅ Create new booking
window.app.bookingApiService.createBooking({
  name: "Test",
  phone: "0912345678",
  email: "test@example.com",
  carType: "small",
  date: "2026-05-25",
  time: "10:00",
  service: "basic"
})

// ✅ Update booking
window.app.bookingApiService.updateBooking(1, {status: "confirmed"})

// ✅ Delete booking
window.app.bookingApiService.deleteBooking(1)

// ✅ Test API connection
fetch('http://localhost:8080/api/bookings')
  .then(r => r.json())
  .then(d => console.log('✅ Connected:', d))
  .catch(e => console.error('❌ Not connected:', e))
```

---

## 📊 H2 Database Console

**URL:** `http://localhost:8080/h2-console`

**Login:**
- Driver: `org.h2.Driver`
- JDBC URL: `jdbc:h2:mem:testdb`
- Username: `sa`
- Password: (blank)

**SQL:**
```sql
SELECT * FROM bookings;
SELECT COUNT(*) FROM bookings;
SELECT * FROM bookings WHERE status = 'pending';
```

---

## 🔗 Kiến Trúc

```
Frontend (d:\test-code\)
    ↓ (HTTP REST API - CORS enabled)
Backend (d:\test-code\backend\)
    ↓
Database (H2 In-Memory)
```

**Thành phần:**
- `js/services/ApiService.js` - API Client
- `js/controllers/AppController.js` - Frontend Logic
- `backend/src/main/java/com/ruaxepro/` - Spring Boot API
- `backend/src/main/resources/application.properties` - Config

---

## ❌ Troubleshooting

### Port 8080 đã bị chiếm dụng
```bash
# Tìm process chiếm port
netstat -ano | findstr :8080

# Kill process
taskkill /PID <PID> /F

# Hoặc thay đổi port trong application.properties
# server.port=8081
```

### API không kết nối được
```javascript
// Kiểm tra từ console
fetch('http://localhost:8080/api/bookings')
  .then(r => r.json())
  .then(console.log)
  .catch(console.error)
```

### H2 Console không mở
- Đảm bảo backend đang chạy
- Chắc chắn URL là: `http://localhost:8080/h2-console`
- Check `application.properties`: `spring.h2.console.enabled=true`

### CORS Error
- Backend đã enable CORS: `@CrossOrigin(origins = "*")`
- Frontend ApiService.js pointing to correct backend URL

---

## 📁 File Quan Trọng

```
d:\test-code\
├── index.html                           # Main app
├── js/services/ApiService.js            # ⭐ API Client
├── js/controllers/AppController.js      # ⭐ Frontend Logic
├── js/models/BookingModel.js
├── js/views/Views.js
├── backend/                             # ⭐ Spring Boot Backend
│   ├── pom.xml
│   ├── src/main/java/com/ruaxepro/
│   │   ├── BookingApiApplication.java
│   │   ├── controller/BookingController.java
│   │   ├── service/BookingService.java
│   │   ├── model/Booking.java
│   │   └── repository/BookingRepository.java
│   └── src/main/resources/application.properties
├── README.md                            # Documentation
├── INTEGRATION_GUIDE.md                 # Integration details
├── MVC_ARCHITECTURE.md                  # Architecture
└── QUICK_START.md                       # This file
```

---

## 📖 Documentation

- [README.md](README.md) - Tổng quan dự án
- [MVC_ARCHITECTURE.md](MVC_ARCHITECTURE.md) - Chi tiết MVC pattern
- [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md) - Frontend-Backend integration
- [backend/README.md](backend/README.md) - Backend Spring Boot guide

---

## 🎯 Tiếp Theo

1. ✅ Test frontend + backend
2. 🔄 Thay đổi database sang MySQL (xem backend/README.md)
3. 📧 Thêm email notification
4. 💳 Tích hợp thanh toán
5. 🖼️ Thêm gallery hình ảnh

---

**Happy Coding! 🚀**

Version: 2.0.0
Last Updated: May 2026
