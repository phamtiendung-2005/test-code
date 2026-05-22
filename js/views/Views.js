/**
 * NavigationView - Handles navigation and header rendering
 */
class NavigationView {
  constructor() {
    this.navbar = document.querySelector(".navbar");
    this.hamburger = document.querySelector(".hamburger");
    this.navLinks = document.querySelector(".nav-links");
  }

  /**
   * Add click handler to hamburger menu
   */
  onHamburgerClick(callback) {
    if (this.hamburger) {
      this.hamburger.addEventListener("click", callback);
    }
  }

  /**
   * Toggle mobile menu
   */
  toggleMobileMenu() {
    if (this.navLinks) {
      const isVisible = this.navLinks.style.display === "flex";
      this.navLinks.style.display = isVisible ? "none" : "flex";
      this.hamburger?.classList.toggle("active");
    }
  }

  /**
   * Close mobile menu
   */
  closeMobileMenu() {
    if (this.navLinks) {
      this.navLinks.style.display = "none";
      this.hamburger?.classList.remove("active");
    }
  }

  /**
   * Add smooth scroll behavior
   */
  onNavLinkClick(callback) {
    document.querySelectorAll('.nav-links a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const href = link.getAttribute("href");
        callback(href);
        this.closeMobileMenu();
      });
    });
  }

  /**
   * Update navbar shadow on scroll
   */
  updateNavbarOnScroll(scrollY) {
    if (this.navbar) {
      this.navbar.style.boxShadow =
        scrollY > 0
          ? "0 4px 15px rgba(0, 0, 0, 0.15)"
          : "0 2px 10px rgba(0, 0, 0, 0.1)";
    }
  }
}

/**
 * BookingFormView - Handles booking form rendering and interaction
 */
class BookingFormView {
  constructor() {
    this.form = document.getElementById("bookingForm");
    this.formMessage = document.getElementById("formMessage");
    this.nameInput = document.getElementById("name");
    this.phoneInput = document.getElementById("phone");
    this.emailInput = document.getElementById("email");
    this.carTypeSelect = document.getElementById("carType");
    this.dateInput = document.getElementById("date");
    this.timeInput = document.getElementById("time");
    this.serviceSelect = document.getElementById("service");
    this.messageInput = document.getElementById("message");
    this.submitBtn = document.querySelector(
      '#bookingForm button[type="submit"]',
    );
  }

  /**
   * Add form submit handler
   */
  onSubmit(callback) {
    if (this.form) {
      this.form.addEventListener("submit", (e) => {
        e.preventDefault();
        callback(this.getFormData());
      });
    }
  }

  /**
   * Get all form data
   */
  getFormData() {
    return {
      name: this.nameInput?.value.trim() || "",
      phone: this.phoneInput?.value.trim() || "",
      email: this.emailInput?.value.trim() || "",
      carType: this.carTypeSelect?.value || "",
      date: this.dateInput?.value || "",
      time: this.timeInput?.value || "",
      service: this.serviceSelect?.value || "",
      message: this.messageInput?.value.trim() || "",
    };
  }

  /**
   * Reset form
   */
  reset() {
    this.form?.reset();
  }

  /**
   * Show success message
   */
  showSuccess(message) {
    this.showMessage(message, "success");
  }

  /**
   * Show error message
   */
  showError(message) {
    this.showMessage(message, "error");
  }

  /**
   * Show validation errors
   */
  showValidationErrors(errors) {
    const errorMessage = errors.join("\n");
    this.showError(errorMessage);
  }

  /**
   * Show message
   */
  showMessage(message, type) {
    if (this.formMessage) {
      this.formMessage.textContent = message;
      this.formMessage.className = `form-message ${type}`;
      this.formMessage.style.display = "block";

      // Scroll to message
      this.formMessage.scrollIntoView({ behavior: "smooth", block: "center" });

      // Auto-hide after 5 seconds
      setTimeout(() => {
        this.formMessage.style.display = "none";
      }, 5000);
    }
  }

  /**
   * Set loading state
   */
  setLoading(isLoading) {
    if (this.submitBtn) {
      this.submitBtn.disabled = isLoading;
      this.submitBtn.textContent = isLoading ? "Đang xử lý..." : "Đặt lịch";
    }
  }

  /**
   * Set minimum date to today
   */
  setMinDate() {
    if (this.dateInput) {
      const today = new Date().toISOString().split("T")[0];
      this.dateInput.setAttribute("min", today);
    }
  }

  /**
   * Format phone input
   */
  formatPhoneInput() {
    if (this.phoneInput) {
      this.phoneInput.addEventListener("input", (e) => {
        let value = e.target.value.replace(/\D/g, "");
        if (value.length > 10) {
          value = value.slice(0, 10);
        }
        e.target.value = value;
      });
    }
  }
}

/**
 * ServicesView - Handles services section rendering
 */
class ServicesView {
  constructor() {
    this.servicesGrid = document.querySelector(".services-grid");
  }

  /**
   * Add scroll animations to service cards
   */
  animateOnScroll() {
    const cards = document.querySelectorAll(".service-card");
    this.observeElements(cards);
  }

  /**
   * Observe elements for scroll animation
   */
  observeElements(elements) {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    }, observerOptions);

    elements.forEach((element) => {
      element.style.opacity = "0";
      element.style.transform = "translateY(20px)";
      element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(element);
    });
  }
}

/**
 * PricingView - Handles pricing section rendering
 */
class PricingView {
  constructor() {
    this.pricingCards = document.querySelectorAll(".pricing-card");
  }

  /**
   * Add click handlers to pricing buttons
   */
  onCardButtonClick(callback) {
    this.pricingCards.forEach((card) => {
      const button = card.querySelector(".btn");
      if (button) {
        button.addEventListener("click", (e) => {
          e.preventDefault();
          callback();
        });
      }
    });
  }

  /**
   * Animate pricing cards on scroll
   */
  animateOnScroll() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    }, observerOptions);

    this.pricingCards.forEach((card) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
      card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(card);
    });
  }
}

/**
 * ContactView - Handles contact section
 */
class ContactView {
  constructor() {
    this.contactItems = document.querySelectorAll(".contact-item");
  }

  /**
   * Animate contact items on scroll
   */
  animateOnScroll() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    }, observerOptions);

    this.contactItems.forEach((item) => {
      item.style.opacity = "0";
      item.style.transform = "translateY(20px)";
      item.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(item);
    });
  }
}
