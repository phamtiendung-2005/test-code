// Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navLinks.style.display =
      navLinks.style.display === "flex" ? "none" : "flex";
    hamburger.classList.toggle("active");
  });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      // Close mobile menu if open
      if (navLinks) {
        navLinks.style.display = "none";
        hamburger.classList.remove("active");
      }
    }
  });
});

// Booking Form Handler
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const formData = {
      name: document.getElementById("name").value,
      phone: document.getElementById("phone").value,
      email: document.getElementById("email").value,
      carType: document.getElementById("carType").value,
      date: document.getElementById("date").value,
      time: document.getElementById("time").value,
      service: document.getElementById("service").value,
      message: document.getElementById("message").value,
    };

    // Validate form
    if (
      !formData.name ||
      !formData.phone ||
      !formData.email ||
      !formData.carType ||
      !formData.date ||
      !formData.time ||
      !formData.service
    ) {
      showMessage("Vui lòng điền đầy đủ thông tin bắt buộc!", "error");
      return;
    }

    // Validate phone number (Vietnamese format)
    const phoneRegex = /^(\+84|0)[1-9]\d{8}$/;
    if (!phoneRegex.test(formData.phone.replace(/\s/g, ""))) {
      showMessage("Số điện thoại không hợp lệ!", "error");
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      showMessage("Email không hợp lệ!", "error");
      return;
    }

    // Validate date (must be in future)
    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      showMessage("Vui lòng chọn ngày trong tương lai!", "error");
      return;
    }

    // Simulate form submission (in real app, this would send to server)
    console.log("Booking data:", formData);

    // Show success message
    showMessage(
      "Đặt lịch thành công! Chúng tôi sẽ liên hệ với bạn sớm.",
      "success",
    );

    // Reset form
    bookingForm.reset();

    // Scroll to message
    formMessage.scrollIntoView({ behavior: "smooth", block: "center" });

    // Hide message after 5 seconds
    setTimeout(() => {
      formMessage.style.display = "none";
    }, 5000);
  });
}

// Show/Hide Form Message
function showMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
  formMessage.style.display = "block";
}

// Pricing Card Selection Handler
const pricingButtons = document.querySelectorAll(".pricing-card .btn");
pricingButtons.forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault();

    // Get the service type from the card
    const card = this.closest(".pricing-card");
    const serviceType = card.querySelector("h3").textContent;

    // Scroll to booking section
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });

      // Auto-select service based on pricing card clicked
      const serviceSelect = document.getElementById("service");
      if (serviceSelect) {
        // Map service names to select values
        const serviceMap = {
          "Xe Nhỏ": "basic",
          "Xe Trung Bình": "basic",
          "Xe Lớn": "complete",
        };

        // Try to set a reasonable default
        if (serviceSelect.value === "") {
          serviceSelect.value = "basic";
        }
      }
    }
  });
});

// Add animation on scroll for service cards
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe service cards and pricing cards
document
  .querySelectorAll(".service-card, .pricing-card, .contact-item")
  .forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(card);
  });

// Set minimum date to today
const dateInput = document.getElementById("date");
if (dateInput) {
  const today = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", today);
}

// Format phone input
const phoneInput = document.getElementById("phone");
if (phoneInput) {
  phoneInput.addEventListener("input", function (e) {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 10) {
      value = value.slice(0, 10);
    }
    e.target.value = value;
  });
}

// Add loading state to form submission
if (bookingForm) {
  const originalSubmit = bookingForm.onsubmit;
  bookingForm.addEventListener("submit", function (e) {
    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang xử lý...";

    // Simulate processing
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }, 1500);
  });
}

// Navbar background on scroll
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 0) {
    navbar.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.15)";
  } else {
    navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
  }
});

console.log("Website loaded successfully!");
