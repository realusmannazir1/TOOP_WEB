# Project Structure

## Monorepo Layout
```
TOOP_WEB/
├── hostel-website/        # React frontend (Vite)
├── hostel-backend/        # Node.js/Express REST API
├── start.bat              # One-click startup script (opens both servers)
└── README.md              # Full installation & usage guide
```

## Frontend: hostel-website/
```
hostel-website/
├── public/                # Static assets (favicon, SVG icons)
├── src/
│   ├── assets/            # Images and SVG assets
│   ├── components/        # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Card.jsx           # Has card-hover CSS class for lift effect
│   │   ├── Footer.jsx         # 4-column layout with WhatsApp + Room Types links
│   │   ├── Header.jsx + Header.module.css
│   │   ├── InquiryForm.jsx
│   │   └── ThemeSwitcher.jsx
│   ├── context/
│   │   └── ThemeContext.jsx   # 7 themes: light, dark, smoky, ocean, sunset, forest, midnight
│   ├── hooks/             # Custom React hooks (placeholder)
│   ├── pages/             # Route-level page components
│   │   ├── Home.jsx           # Stats bar, hero badge, dual CTA (Inquiry + WhatsApp)
│   │   ├── Services.jsx       # Fully theme-aware (CSS variables only)
│   │   ├── Packages.jsx       # Category filter tabs, "Most Popular" badge
│   │   ├── FAQ.jsx
│   │   ├── Blog.jsx           # Category filter tabs, read time estimate
│   │   └── Contact.jsx        # Fully theme-aware, icon info cards
│   ├── services/
│   │   └── api.js             # Fetch wrapper for all API calls
│   ├── styles/
│   │   └── globals.css        # Global CSS + 7 theme variables + .card-hover rule
│   ├── utils/             # Utility functions (placeholder)
│   ├── App.jsx            # Root component with router setup
│   ├── App.css
│   ├── index.css
│   └── main.jsx           # React entry point
├── .env                   # VITE_API_URL=http://localhost:5000/api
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
    ├── utils/
    │   └── whatsapp.js
    └── index.js           # Express app entry point
```

## Core Components and Relationships

### Frontend Architecture
- App.jsx sets up BrowserRouter with a persistent Header + Footer shell and route-based page rendering
- Each page in /pages/ maps 1:1 to a URL route defined in App.jsx
- Header uses CSS Modules (Header.module.css) for scoped styling; other components use global CSS or inline styles
- InquiryForm.jsx is a shared form component used on Contact, Packages, Services, and Home pages
- All pages use CSS variables exclusively — no hardcoded colors — so all 7 themes work everywhere
- Card component uses `.card-hover` global CSS class for hover lift animation

### Backend Architecture
- index.js bootstraps Express, connects to MongoDB, and mounts all route modules under /api/*
- Each route file in /routes/ handles CRUD for its resource using inline async handlers
- Mongoose models in /models/ define schemas with validation, enums, and default values
- Admin authentication uses bcryptjs for password hashing and jwt-simple for token generation

## API Routes
| Prefix               | Resource        |
|----------------------|-----------------|
| /api/inquiries       | Guest inquiries |
| /api/packages        | Room packages   |
| /api/bookings        | Bookings        |
| /api/faqs            | FAQ entries     |
| /api/blog            | Blog posts      |
| /api/testimonials    | Testimonials    |
| /api/admin           | Admin auth      |
| /api/health          | Health check    |

## Architectural Patterns
- Monorepo with two independent packages (no shared code or workspace tooling)
- Frontend: SPA with client-side routing via react-router-dom v7
- Backend: MVC-lite — models + routes (controllers folder exists but logic is inline in routes)
- CSS strategy: CSS Modules for Header, global CSS + CSS variables for everything else
- No shared types or contracts between frontend and backend (plain JSON over HTTP)
- All styling uses CSS custom properties (var(--*)) — never hardcode colors in page/component files
