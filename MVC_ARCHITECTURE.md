# MVC Architecture Documentation

## Project Structure

```
d:\test-code\
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── models/
│   │   └── BookingModel.js      # Data layer - booking data management
│   ├── views/
│   │   └── Views.js             # Presentation layer - UI components
│   ├── controllers/
│   │   └── AppController.js     # Business logic - app flow control
│   └── script.js                # (deprecated, replaced by MVC)
└── README.md
```

## MVC Pattern Explanation

### 1. **Model (js/models/BookingModel.js)**

Manages application data and business logic.

**Responsibilities:**

- Store and retrieve booking data
- Validate booking information
- Handle local storage persistence
- Business rule enforcement

**Key Methods:**

```javascript
bookingModel.validate(bookingData); // Validate booking data
bookingModel.addBooking(bookingData); // Add new booking
bookingModel.getAll(); // Get all bookings
bookingModel.getById(id); // Get specific booking
bookingModel.update(id, updates); // Update booking
bookingModel.delete(id); // Delete booking
```

### 2. **View (js/views/Views.js)**

Displays data and captures user interactions.

**View Classes:**

- `NavigationView` - Navigation and header UI
- `BookingFormView` - Form rendering and input handling
- `ServicesView` - Services section animations
- `PricingView` - Pricing cards display
- `ContactView` - Contact section

**Key Responsibilities:**

- Render HTML elements
- Handle DOM events
- Update UI based on state changes
- Collect user input

### 3. **Controller (js/controllers/AppController.js)**

Coordinates between Model and View.

**Responsibilities:**

- Initialize application
- Handle user interactions
- Update model based on view events
- Update view based on model changes
- Orchestrate business logic

**Key Methods:**

```javascript
app.handleBookingSubmit(formData); // Process booking
app.setupNavigation(); // Setup navigation
app.setupBookingForm(); // Setup form handling
app.getAllBookings(); // Get all bookings
```

## How It Works

### User submits booking form:

1. **View** captures form input → `bookingFormView.getFormData()`
2. **Controller** receives event → `AppController.handleBookingSubmit()`
3. **Model** validates data → `bookingModel.validate()`
4. **Model** saves data → `bookingModel.addBooking()`
5. **View** shows success → `bookingFormView.showSuccess()`

```
User Input
    ↓
NavigationView / BookingFormView
    ↓
AppController (handleBookingSubmit)
    ↓
BookingModel (validate & save)
    ↓
View Updated (showSuccess)
```

## Extending the Application

### Add a New Feature (e.g., Customer Reviews)

#### 1. Create Model: `js/models/ReviewModel.js`

```javascript
class ReviewModel {
  constructor() {
    this.reviews = this.loadFromStorage();
  }

  validate(reviewData) {
    // Validation logic
  }

  addReview(reviewData) {
    // Add review logic
  }

  getAll() {
    // Get reviews logic
  }
}
```

#### 2. Create View: Add to `js/views/Views.js`

```javascript
class ReviewsView {
  constructor() {
    this.reviewsContainer = document.querySelector(".reviews-container");
  }

  renderReviews(reviews) {
    // Render reviews HTML
  }

  showReviewForm() {
    // Show form
  }
}
```

#### 3. Add Controller Logic: Update `js/controllers/AppController.js`

```javascript
class AppController {
  constructor() {
    // ... existing code ...
    this.reviewModel = new ReviewModel();
    this.reviewsView = new ReviewsView();
    this.setupReviews();
  }

  setupReviews() {
    this.reviewsView.onFormSubmit((data) => {
      this.handleReviewSubmit(data);
    });
  }

  handleReviewSubmit(reviewData) {
    const validation = this.reviewModel.validate(reviewData);
    if (validation.isValid) {
      this.reviewModel.addReview(reviewData);
      this.reviewsView.showSuccess("Review posted!");
    }
  }
}
```

#### 4. Update HTML

```html
<section id="reviews">
  <div class="reviews-container"></div>
  <form class="review-form"></form>
</section>
```

#### 5. Update index.html Scripts

```html
<script src="js/models/ReviewModel.js"></script>
<script src="js/views/Views.js"></script>
<script src="js/controllers/AppController.js"></script>
```

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    User Interface                        │
│              (index.html - HTML Elements)               │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────┴──────────────┐
        ↓                             ↓
┌──────────────────┐      ┌──────────────────────┐
│ NavigationView   │      │ BookingFormView      │
│ ServicesView     │      │ (collect user input) │
│ PricingView      │      └──────────┬───────────┘
│ ContactView      │                 │
└──────────────────┘                 │
        ↑                             ↓
        │           ┌─────────────────────────────┐
        │           │   AppController             │
        │           │ (orchestrates app logic)    │
        │           └──────────┬──────────────────┘
        │                      │
        │          ┌───────────┴────────────┐
        │          ↓                        ↓
        │    ┌──────────────┐      ┌──────────────────┐
        └────│ BookingModel │      │ Local Storage    │
             │ (validate &  │      │ (persistence)    │
             │  manage data)│      │                  │
             └──────────────┘      └──────────────────┘
```

## Key Principles

1. **Separation of Concerns**
   - Model: Pure data & business logic
   - View: Pure presentation
   - Controller: Coordination only

2. **Testability**
   - Each component can be tested independently
   - Mock data easily in tests

3. **Maintainability**
   - Changes in UI don't affect business logic
   - Easy to locate bugs by layer

4. **Scalability**
   - Easy to add new features
   - Clear structure for team collaboration

## Example: Adding New Booking Status

### 1. Update Model

```javascript
class BookingModel {
  addBooking(bookingData) {
    const booking = {
      id: Date.now(),
      ...bookingData,
      status: "pending", // Add status
      createdAt: new Date().toISOString(),
    };
    // ... save logic
  }
}
```

### 2. Update View

```javascript
class BookingFormView {
  showBookingStatus(booking) {
    const statusText = {
      pending: "Chờ xác nhận",
      confirmed: "Đã xác nhận",
      completed: "Hoàn tất",
    };
    // ... update UI
  }
}
```

### 3. Update Controller

```javascript
handleBookingSubmit(formData) {
    // ... validation
    const booking = this.bookingModel.addBooking(formData);
    this.bookingFormView.showBookingStatus(booking);
}
```

## Local Storage

All bookings are automatically saved to browser's local storage under the key: `ruaXeProBookings`

Access bookings from console:

```javascript
// Get all bookings
window.app.getAllBookings();

// Get specific booking
window.app.getBooking(bookingId);

// Check stored data
JSON.parse(localStorage.getItem("ruaXeProBookings"));
```

## Console Debugging

When app loads, it logs:

```
🚗 Rửa Xe Pro - Initializing Application...
✅ Application initialized successfully!
```

Access app from console:

```javascript
window.app.bookingModel.getAll(); // All bookings
window.app.bookingFormView.getFormData(); // Current form data
```

---

**Version**: 2.0.0 (MVC Structure)
**Last Updated**: May 2026
