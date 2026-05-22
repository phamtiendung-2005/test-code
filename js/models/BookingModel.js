/**
 * BookingModel - Handles booking data and business logic
 */
class BookingModel {
  constructor() {
    this.bookings = this.loadFromStorage();
  }

  /**
   * Validate booking data
   */
  validate(bookingData) {
    const errors = [];

    // Validate required fields
    if (!bookingData.name?.trim()) {
      errors.push("Tên là bắt buộc");
    }

    if (!bookingData.phone?.trim()) {
      errors.push("Số điện thoại là bắt buộc");
    } else if (!this.validatePhone(bookingData.phone)) {
      errors.push(
        "Số điện thoại không hợp lệ (định dạng: +84 hoặc 0, 10 chữ số)",
      );
    }

    if (!bookingData.email?.trim()) {
      errors.push("Email là bắt buộc");
    } else if (!this.validateEmail(bookingData.email)) {
      errors.push("Email không hợp lệ");
    }

    if (!bookingData.carType) {
      errors.push("Vui lòng chọn loại xe");
    }

    if (!bookingData.date) {
      errors.push("Ngày rửa là bắt buộc");
    } else if (!this.validateDate(bookingData.date)) {
      errors.push("Vui lòng chọn ngày trong tương lai");
    }

    if (!bookingData.time) {
      errors.push("Thời gian là bắt buộc");
    }

    if (!bookingData.service) {
      errors.push("Vui lòng chọn dịch vụ");
    }

    return {
      isValid: errors.length === 0,
      errors: errors,
    };
  }

  /**
   * Validate phone number (Vietnamese format)
   */
  validatePhone(phone) {
    const phoneRegex = /^(\+84|0)[1-9]\d{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ""));
  }

  /**
   * Validate email
   */
  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Validate date (must be in future)
   */
  validateDate(dateString) {
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
  }

  /**
   * Add new booking
   */
  addBooking(bookingData) {
    const id = Date.now();
    const booking = {
      id,
      ...bookingData,
      createdAt: new Date().toISOString(),
    };

    this.bookings.push(booking);
    this.saveToStorage();
    return booking;
  }

  /**
   * Get all bookings
   */
  getAll() {
    return this.bookings;
  }

  /**
   * Get booking by ID
   */
  getById(id) {
    return this.bookings.find((b) => b.id === id);
  }

  /**
   * Update booking
   */
  update(id, updates) {
    const index = this.bookings.findIndex((b) => b.id === id);
    if (index !== -1) {
      this.bookings[index] = { ...this.bookings[index], ...updates };
      this.saveToStorage();
      return this.bookings[index];
    }
    return null;
  }

  /**
   * Delete booking
   */
  delete(id) {
    const index = this.bookings.findIndex((b) => b.id === id);
    if (index !== -1) {
      this.bookings.splice(index, 1);
      this.saveToStorage();
      return true;
    }
    return false;
  }

  /**
   * Save bookings to local storage
   */
  saveToStorage() {
    localStorage.setItem("ruaXeProBookings", JSON.stringify(this.bookings));
  }

  /**
   * Load bookings from local storage
   */
  loadFromStorage() {
    const stored = localStorage.getItem("ruaXeProBookings");
    return stored ? JSON.parse(stored) : [];
  }

  /**
   * Clear all bookings (for testing)
   */
  clear() {
    this.bookings = [];
    this.saveToStorage();
  }
}
