/**
 * AppController - Main application controller
 */
class AppController {
  constructor() {
    this.bookingModel = new BookingModel();
    this.navigationView = new NavigationView();
    this.bookingFormView = new BookingFormView();
    this.servicesView = new ServicesView();
    this.pricingView = new PricingView();
    this.contactView = new ContactView();

    // Initialize API service
    this.apiClient = new ApiClient("http://localhost:8080/api");
    this.bookingApiService = new BookingApiService(this.apiClient);

    this.init();
  }

  /**
   * Initialize the application
   */
  init() {
    console.log("🚗 Rửa Xe Pro - Initializing Application...");

    this.setupNavigation();
    this.setupBookingForm();
    this.setupAnimations();
    this.setupScrollListeners();
    this.setupFormValidation();
    this.loadExistingBookings();

    console.log("✅ Application initialized successfully!");
  }

  /**
   * Setup navigation controller
   */
  setupNavigation() {
    // Hamburger menu
    this.navigationView.onHamburgerClick(() => {
      this.navigationView.toggleMobileMenu();
    });

    // Navigation links smooth scroll
    this.navigationView.onNavLinkClick((href) => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    // Smooth scroll for all hash links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute("href"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          this.navigationView.closeMobileMenu();
        }
      });
    });
  }

  /**
   * Setup booking form controller
   */
  setupBookingForm() {
    // Setup form inputs
    this.bookingFormView.setMinDate();
    this.bookingFormView.formatPhoneInput();

    // Handle form submission
    this.bookingFormView.onSubmit((formData) => {
      this.handleBookingSubmit(formData);
    });

    // Setup pricing buttons to scroll to booking
    this.pricingView.onCardButtonClick(() => {
      const bookingSection = document.getElementById("booking");
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  /**
   * Handle booking form submission
   */
  async handleBookingSubmit(formData) {
    // Validate form data
    const validation = this.bookingModel.validate(formData);

    if (!validation.isValid) {
      this.bookingFormView.showValidationErrors(validation.errors);
      return;
    }

    // Set loading state
    this.bookingFormView.setLoading(true);

    try {
      // Add status to booking data
      const bookingData = {
        ...formData,
        status: "pending",
      };

      // Send to Spring Boot API
      const booking = await this.bookingApiService.createBooking(bookingData);

      // Show success message
      this.bookingFormView.showSuccess(
        `Đặt lịch thành công!\n\n` +
          `Mã đặt lịch: #${booking.id}\n` +
          `Ngày: ${booking.date} - ${booking.time}\n` +
          `Trạng thái: ${booking.status}\n` +
          `Chúng tôi sẽ liên hệ với bạn sớm.`,
      );

      // Reset form
      this.bookingFormView.reset();

      // Log booking (for development)
      console.log("📅 New Booking:", booking);
    } catch (error) {
      console.error("Booking Error:", error);

      // If API is not available, use localStorage as fallback
      if (
        error.message.includes("Failed to fetch") ||
        error.message.includes("NetworkError")
      ) {
        console.warn("⚠️ API not available, using localStorage...");
        this.handleBookingSubmitFallback(formData);
      } else {
        this.bookingFormView.showError(
          `Lỗi: ${error.message}. Vui lòng thử lại.`,
        );
      }
    } finally {
      // Reset loading state
      this.bookingFormView.setLoading(false);
    }
  }

  /**
   * Fallback to localStorage when API is not available
   */
  handleBookingSubmitFallback(formData) {
    const booking = this.bookingModel.addBooking(formData);

    this.bookingFormView.showSuccess(
      `Đặt lịch thành công! (Lưu cục bộ)\n\n` +
        `Mã đặt lịch: #${booking.id}\n` +
        `Ngày: ${booking.date} - ${booking.time}\n` +
        `Chú ý: Dữ liệu chỉ được lưu cục bộ. Bắt buộc kết nối API để lưu vào database.`,
    );

    this.bookingFormView.reset();
  }

  /**
   * Setup animations on scroll
   */
  setupAnimations() {
    this.servicesView.animateOnScroll();
    this.pricingView.animateOnScroll();
    this.contactView.animateOnScroll();
  }

  /**
   * Setup scroll listeners
   */
  setupScrollListeners() {
    window.addEventListener("scroll", () => {
      this.navigationView.updateNavbarOnScroll(window.scrollY);
    });
  }

  /**
   * Setup additional form validation
   */
  setupFormValidation() {
    // Real-time validation could be added here
    console.log("📝 Form validation setup complete");
  }

  /**
   * Get all bookings (for admin view)
   */
  getAllBookings() {
    return this.bookingModel.getAll();
  }

  /**
   * Get booking by ID
   */
  getBooking(id) {
    return this.bookingModel.getById(id);
  }

  /**
   * Load existing bookings from API on app init
   */
  async loadExistingBookings() {
    try {
      const bookings = await this.bookingApiService.getAllBookings();
      console.log("📋 Loaded bookings from API:", bookings);
    } catch (error) {
      console.warn("⚠️ Could not load bookings from API:", error.message);
      console.log("💾 Using localStorage bookings instead");
    }
  }
}

/**
 * Initialize app when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    window.app = new AppController();
});
