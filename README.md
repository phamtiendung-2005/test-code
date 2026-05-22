# Rửa Xe Pro - Website Dịch Vụ Rửa Xe

Đây là một website chuyên nghiệp để giới thiệu dịch vụ rửa xe với giao diện hiện đại, đáp ứng và thân thiện người dùng. Sử dụng **MVC Architecture** để quản lý code một cách chuyên nghiệp.

## 🚀 Tính Năng

- **Trang Chủ**: Banner hấp dẫn với thông tin về dịch vụ
- **Danh Sách Dịch Vụ**: 6 loại dịch vụ rửa xe khác nhau
- **Bảng Giá**: Giá rõ ràng cho các loại xe (nhỏ, trung bình, lớn)
- **Đặt Lịch**: Form đặt lịch rửa xe với xác thực đầy đủ
- **Liên Hệ**: Thông tin liên hệ và giờ làm việc
- **Responsive Design**: Tương thích trên tất cả các thiết bị
- **Mobile Menu**: Menu điều hướng cho thiết bị di động

## 📁 Cấu Trúc Dự Án

```
rửa-xe-pro/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── models/
│   │   └── BookingModel.js      # Lớp Model - quản lý dữ liệu
│   ├── views/
│   │   └── Views.js             # Lớp View - giao diện người dùng
│   ├── controllers/
│   │   └── AppController.js     # Lớp Controller - logic ứng dụng
│   └── script.js                # (không dùng nữa)
├── README.md
├── MVC_ARCHITECTURE.md          # Hướng dẫn chi tiết về MVC
└── .github/
    └── copilot-instructions.md
```

## 🛠️ Công Nghệ Sử Dụng

- **HTML5**: Cấu trúc semantic
- **CSS3**: Responsive design, Grid, Flexbox
- **JavaScript (Vanilla)**: Không sử dụng framework
- **MVC Architecture**: Tổ chức code theo pattern Model-View-Controller
- **Spring Boot 3.1.5**: Backend REST API (Java 17)
- **H2 Database**: In-memory database (có thể switch sang MySQL/PostgreSQL)
- **Font Awesome 6**: Icons
- **Google Fonts**: Typography

## 📱 Các Phần Chính

### 1. **Navigation Bar**

- Logo "Rửa Xe Pro"
- Menu điều hướng: Trang chủ, Dịch vụ, Giá, Đặt lịch, Liên hệ
- Menu hamburger cho mobile

### 2. **Hero Section**

- Banner chính với nội dung hấp dẫn
- Nút "Đặt lịch ngay"

### 3. **Services Section**

- 6 thẻ dịch vụ với icon
- Animation khi scroll
- Thông tin chi tiết về từng dịch vụ

### 4. **Pricing Section**

- 3 gói giá (Xe nhỏ, Xe trung bình, Xe lớn)
- Dấu "Phổ Biến" cho gói trung bình
- Danh sách tính năng cho mỗi gói
- Nút chọn dịch vụ

### 5. **Booking Section**

- Form đặt lịch hoàn chỉnh
- Xác thực dữ liệu (email, số điện thoại, ngày tháng)
- Thông báo thành công/lỗi

### 6. **Contact Section**

- Địa chỉ
- Số điện thoại (liên kết)
- Giờ làm việc
- Email (liên kết)

### 7. **Footer**

- Bản quyền
- Social media links

## 🎨 Màu Sắc Chính

- **Màu Xanh**: `#2563eb` (Primary)
- **Màu Xanh Đậm**: `#1e40af` (Secondary)
- **Màu Xám Sáng**: `#f3f4f6` (Background)
- **Màu Đen**: `#1f2937` (Dark)

## 💻 Hướng Dẫn Sử Dụng

## 💻 Hướng Dẫn Sử Dụng

### Chạy Frontend Riêng Lẻ

1. Mở thư mục dự án trong VS Code
2. Nhấp chuột phải trên `index.html`
3. Chọn "Open with Live Server"
4. Website mở tại `http://localhost:5500`

**Lưu ý**: Mà không có backend, form sẽ dùng localStorage (tạm thời).

### Chạy Frontend + Backend

#### Bước 1: Khởi chạy Backend (Terminal 1)

```bash
cd d:\test-code\backend
mvn spring-boot:run
```

Chờ đến khi thấy: `Started BookingApiApplication`
Backend sẽ chạy ở: `http://localhost:8080`

#### Bước 2: Khởi chạy Frontend (Terminal 2 hoặc VS Code)

```bash
# Cách 1: Live Server
# Right-click index.html → "Open with Live Server"

# Cách 2: Mở trực tiếp
# Double-click index.html
```

#### Bước 3: Test Integration

1. Mở DevTools (F12)
2. Điền form và submit
3. Kiểm tra Network tab → POST request tới `http://localhost:8080/api/bookings`
4. Kiểm tra H2 Console: `http://localhost:8080/h2-console`

✅ **Tất cả dữ liệu sẽ được lưu vào database!**

### 🏗️ MVC Architecture

Website sử dụng **Model-View-Controller** pattern để tổ chức code:

- **Model** (`BookingModel.js`): Quản lý dữ liệu đặt lịch, validation
- **View** (`Views.js`): Các lớp giao diện (NavigationView, BookingFormView, etc.)
- **Controller** (`AppController.js`): Điều phối giữa Model và View

**Lợi ích:**

- ✅ Code sạch và dễ bảo trì
- ✅ Dễ thêm tính năng mới
- ✅ Dễ test từng phần riêng
- ✅ Mở rộng dự án dễ dàng

📖 **Xem chi tiết**: [MVC_ARCHITECTURE.md](MVC_ARCHITECTURE.md)

### 🔌 Backend API (Spring Boot)

Backend REST API viết bằng **Spring Boot** với **H2 Database**:

```
Backend: d:\test-code\backend\
├── Endpoints: GET, POST, PUT, DELETE /api/bookings
├── Database: H2 (In-memory, có thể switch MySQL/PostgreSQL)
├── CORS: Enabled for frontend
├── Port: 8080
└── Built with: Java 17, Spring Data JPA, Maven
```

**Khởi chạy Backend:**

```bash
cd d:\test-code\backend
mvn spring-boot:run
```

📖 **Hướng dẫn chi tiết**: [backend/README.md](backend/README.md)
📖 **Integration Guide**: [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md)

#### Thay đổi thông tin liên hệ:

- Mở `index.html`
- Tìm section `#contact`
- Cập nhật địa chỉ, số điện thoại, email

#### Thay đổi giá dịch vụ:

- Tìm section `#pricing`
- Cập nhật các giá trị trong `<p class="price">`

#### Tùy chỉnh màu sắc:

- Mở `css/style.css`
- Chỉnh sửa các biến CSS trong `:root`

## 📋 Tính Năng JavaScript

- ✅ Smooth scrolling cho các liên kết
- ✅ Mobile menu toggle
- ✅ Form validation (email, phone, date)
- ✅ Scroll animations cho các thẻ
- ✅ Loading state cho nút submit
- ✅ Success/Error messages
- ✅ Date picker (chỉ ngày tương lai)
- ✅ Phone number formatting

## 🔒 Validation Form

- **Tên**: Bắt buộc
- **Số Điện Thoại**: Định dạng Việt Nam (+84 hoặc 0, 10 chữ số)
- **Email**: Định dạng email hợp lệ
- **Loại Xe**: Bắt buộc chọn
- **Ngày**: Bắt buộc, phải là ngày tương lai
- **Thời Gian**: Bắt buộc
- **Dịch Vụ**: Bắt buộc chọn

## 🎯 Đáp Ứng

Website được thiết kế với 3 breakpoint chính:

- **Desktop**: > 768px
- **Tablet**: 480px - 768px
- **Mobile**: < 480px

## 🚀 Cải Tiến Trong Tương Lai

- [x] ✅ Thêm backend API (Spring Boot) để xử lý form
- [x] ✅ Kết nối với database (H2, có thể switch MySQL/PostgreSQL)
- [ ] Thêm gallery hình ảnh
- [ ] Tích hợp thanh toán (VNPay, Stripe)
- [ ] Chat support trực tuyến
- [ ] Dark mode
- [ ] Đa ngôn ngữ
- [ ] SEO optimization
- [ ] Email notification

## 🔍 Debugging & Console

Mở DevTools (F12) để truy cập:

```javascript
// ========== API Operations ==========
// Get all bookings from database
window.app.bookingApiService.getAllBookings()

// Get specific booking
window.app.bookingApiService.getBookingById(1)

// Create booking
window.app.bookingApiService.createBooking({...})

// Update booking
window.app.bookingApiService.updateBooking(1, {status: 'confirmed'})

// Delete booking
window.app.bookingApiService.deleteBooking(1)

// ========== Local Storage (Fallback) ==========
// Get all local bookings (khi API unavailable)
window.app.getAllBookings()

// Clear local storage
localStorage.removeItem('ruaXeProBookings')

// ========== Check Connection ==========
// Test API connection
fetch('http://localhost:8080/api/bookings')
    .then(r => r.json())
    .then(d => console.log('✅ Connected:', d))
    .catch(e => console.error('❌ Not connected:', e))
```

## 📊 H2 Database Console

Truy cập: `http://localhost:8080/h2-console`

**Đăng nhập:**

- Driver: `org.h2.Driver`
- JDBC URL: `jdbc:h2:mem:testdb`
- Username: `sa`
- Password: (để trống)

**SQL Queries:**

```sql
-- Xem tất cả đặt lịch
SELECT * FROM bookings;

-- Xem đặt lịch chưa xác nhận
SELECT * FROM bookings WHERE status = 'pending';

-- Xem số lượng
SELECT COUNT(*) FROM bookings;
```

## 📝 Ghi Chú

- ✅ Dữ liệu được lưu vào **Spring Boot H2 Database** (nếu backend chạy)
- 📁 Fallback tới localStorage nếu API không sẵn có
- 🔌 CORS enabled - Frontend có thể gọi backend từ bất kỳ origin nào
- 📚 Icons từ Font Awesome 6 (CDN)
- 🏗️ Code được tổ chức theo **MVC pattern** cho tính chuyên nghiệp
- 🔄 Có thể switch database sang MySQL/PostgreSQL (xem backend/README.md)

## 📧 Liên Hệ

Để cập nhật hoặc chỉnh sửa website, hãy liên hệ:

- Email: info@ruaxepro.com
- Điện thoại: +84 (912) 345-678

---

**Phiên bản**: 2.0.0 (Backend + Database Integration)
**Cập nhật lần cuối**: Tháng 5, 2026
# test-code
