<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Rửa Xe Pro - Website Instructions (MVC Architecture)

## Project Overview

This is a responsive car washing service website built with HTML5, CSS3, and Vanilla JavaScript using **MVC Architecture** for professional code organization.

## Project Structure

```
d:\test-code\
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── models/
│   │   └── BookingModel.js      # Model layer
│   ├── views/
│   │   └── Views.js             # View layer
│   ├── controllers/
│   │   └── AppController.js     # Controller layer
│   └── script.js                # (deprecated)
├── README.md
├── MVC_ARCHITECTURE.md
└── .github/
    └── copilot-instructions.md (this file)
```

## Key Files & Their Purpose

### index.html

- Contains semantic HTML5 structure
- Includes navigation, hero section, services, pricing, booking form, contact, and footer
- Uses Font Awesome 6 for icons
- Loads MVC scripts in order: Models → Views → Controllers
- All content is in Vietnamese

### js/models/BookingModel.js

- Data layer managing booking information
- Validates phone, email, and date
- Persists bookings to localStorage
- Pure business logic (no DOM manipulation)

### js/views/Views.js

- NavigationView: Handles navbar and menu
- BookingFormView: Form rendering and input handling
- ServicesView: Service cards animations
- PricingView: Pricing section interactions
- ContactView: Contact information display
- Pure presentation layer (no business logic)

### js/controllers/AppController.js

- Orchestrates Model and View interactions
- Handles form submission flow
- Manages animations and scrolling
- Coordinates between different components

### css/style.css

- Mobile-first responsive design
- CSS Grid and Flexbox layout
- Custom CSS variables for theming
- Animations and transitions
- Breakpoints: 768px and 480px

## MVC Architecture

### Model Layer (js/models/BookingModel.js)

- **Purpose**: Data management and business logic
- **Responsibilities**:
  - Store bookings in memory and localStorage
  - Validate input data
  - Provide CRUD operations
  - No DOM interactions

### View Layer (js/views/Views.js)

- **Purpose**: User interface presentation
- **Classes**:
  - NavigationView: Navigation and header
  - BookingFormView: Form inputs and messages
  - ServicesView: Services display and animations
  - PricingView: Pricing cards interaction
  - ContactView: Contact section
- **Responsibilities**:
  - Render HTML elements
  - Handle user input events
  - Display messages and feedback
  - Manage animations

### Controller Layer (js/controllers/AppController.js)

- **Purpose**: Application orchestration
- **Responsibilities**:
  - Initialize app components
  - Handle user interactions
  - Coordinate Model and View updates
  - Manage application flow

### Data Flow

```
User Input (View) → Controller → Model (validate/save) → View (display result)
```

## How to Extend

### Adding a New Feature

1. Create a new Model class for data management
2. Add View classes for UI components
3. Update AppController to coordinate new flow
4. Update HTML with new section
5. Add new script includes in index.html

**Example**: Add a customer review system

- Create `ReviewModel.js`
- Add `ReviewsView` class to `Views.js`
- Setup review controller in `AppController.js`

### Best Practices

- Keep Model pure (no DOM access)
- Keep View simple (no business logic)
- Use Controller to mediate between them

### Colors (CSS Variables)

```css
--primary-color: #2563eb (Blue) --secondary-color: #1e40af (Dark Blue)
  --accent-color: #3b82f6 (Light Blue) --dark-color: #1f2937 (Dark)
  --light-color: #f3f4f6 (Light Gray);
```

### Typography

- Font: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- Line height: 1.6
- Responsive font sizes

### Spacing

- Container max-width: 1200px
- Standard padding: 80px vertical, 20px horizontal
- Gap between grid items: 2rem

## Responsive Breakpoints

- Desktop: > 768px
- Tablet: 480px - 768px
- Mobile: < 480px

## Features Implemented

✅ Navigation with smooth scrolling
✅ Mobile hamburger menu
✅ Hero banner with call-to-action
✅ Service cards with icons
✅ Dynamic pricing cards
✅ Complete booking form with validation
✅ Contact information section
✅ Social media links in footer
✅ Form success/error messages
✅ Scroll animations
✅ Date picker (future dates only)
✅ Phone number formatting

## Form Validation Rules

| Field    | Rules                                  |
| -------- | -------------------------------------- |
| Name     | Required                               |
| Phone    | Vietnamese format: +84 or 0, 10 digits |
| Email    | Valid email format                     |
| Car Type | Required selection                     |
| Date     | Required, must be future date          |
| Time     | Required                               |
| Service  | Required selection                     |
| Message  | Optional                               |

## How to Modify Content

### Change Contact Information

1. Open `index.html`
2. Locate `#contact` section
3. Update address, phone, and email

### Update Pricing

1. Find `#pricing` section
2. Modify `<p class="price">` values
3. Update features in `<ul class="features">`

### Add/Remove Services

1. Edit `#services` section
2. Duplicate `.service-card` div
3. Update icon class and text

### Change Theme Colors

1. Open `css/style.css`
2. Modify `:root` CSS variables
3. Colors automatically update throughout

## Current Limitations

⚠️ Form data is not persisted (no backend)
⚠️ No email notifications
⚠️ No payment processing
⚠️ Images/media are placeholders only

## Future Enhancements

- [ ] Backend API for form submissions
- [ ] Email notification system
- [ ] Photo gallery
- [ ] Payment integration
- [ ] Live chat support
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] SEO optimization

## Development Notes

- Pure HTML/CSS/JavaScript (no frameworks)
- No build process required
- Can be opened directly in browser or with Live Server
- All assets are CDN-based (Font Awesome)
- Cross-browser compatible

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Testing Checklist

- [ ] Form validation working correctly
- [ ] Mobile menu responsive
- [ ] Smooth scrolling on all links
- [ ] Form submissions show success message
- [ ] Date picker only allows future dates
- [ ] Phone formatting works
- [ ] All sections visible on mobile
- [ ] Icons load correctly

---

**Version**: 1.0.0
**Last Updated**: May 2026
