# Project Structure

## Monorepo Layout
```
TOOP_WEB/
├── hostel-website/        # React frontend (Vite)
└── hostel-backend/        # Node.js/Express REST API
```

## Frontend: hostel-website/
```
hostel-website/
├── public/                # Static assets (favicon, SVG icons)
├── src/
│   ├── assets/            # Images and SVG assets
│   ├── components/        # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx + Header.module.css
│   │   └── InquiryForm.jsx
│   ├── context/           # React context providers (placeholder)
│   ├── hooks/             # Custom React hooks (placeholder)
│   ├── pages/             # Route-level page components
│   │   ├── Home.jsx
│   │   ├── Services.jsx
│   │   ├── Packages.jsx
│   │   ├── FAQ.jsx
│   │   ├── Blog.jsx
│   │   └── Contact.jsx
│   ├── services/          # API service layer (placeholder)
│   ├── styles/
│   │   └── globals.css    # Global CSS styles
│   ├── utils/             # Utility functions (placeholder)
│   ├── App.jsx            # Root component with router setup
│   ├── App.css
│   ├── index.css
│   └── main.jsx           # React entry point
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

## Backend: hostel-backend/
```
hostel-backend/
└── src/
    ├── config/            # DB and app configuration
    ├── controllers/       # Route handler logic (placeholder)
    ├── middleware/        # Express middleware (auth, validation)
    ├── models/            # Mongoose schemas
    │   ├── AdminUser.js
    │   ├── BlogPost.js
    │   ├── Booking.js
    │   ├── FAQ.js
    │   ├── Inquiry.js
    │   ├── Package.js
    │   └── Testimonial.js
    ├── routes/            # Express route definitions
    │   ├── admin.js
    │   ├── blog.js
    │   ├── bookings.js
    │   ├── faqs.js
    │   ├── inquiries.js
    │   ├── packages.js
    │   └── testimonials.js
    ├── utils/             # Helper utilities
    └── index.js           # Express app entry point
```

## Core Components and Relationships

### Frontend Architecture
- App.jsx sets up BrowserRouter with a persistent Header + Footer shell and route-based page rendering
- Each page in /pages/ maps 1:1 to a URL route defined in App.jsx
- Header uses CSS Modules (Header.module.css) for scoped styling; other components use global CSS or inline styles
- InquiryForm.jsx is a shared form component used on the Contact page

### Backend Architecture
- index.js bootstraps Express, connects to MongoDB, and mounts all route modules under /api/*
- Each route file in /routes/ handles CRUD for its resource using inline async handlers
- Mongoose models in /models/ define schemas with validation, enums, and default values
- Admin authentication uses bcryptjs for password hashing and jwt-simple for token generation

## API Routes
| Prefix               | Resource       |
|----------------------|----------------|
| /api/inquiries       | Guest inquiries |
| /api/packages        | Room packages  |
| /api/bookings        | Bookings       |
| /api/faqs            | FAQ entries    |
| /api/blog            | Blog posts     |
| /api/testimonials    | Testimonials   |
| /api/admin           | Admin auth     |
| /api/health          | Health check   |

## Architectural Patterns
- Monorepo with two independent packages (no shared code or workspace tooling)
- Frontend: SPA with client-side routing via react-router-dom v7
- Backend: MVC-lite — models + routes (controllers folder exists but logic is inline in routes)
- CSS strategy: CSS Modules for Header, global CSS for everything else
- No shared types or contracts between frontend and backend (plain JSON over HTTP)
