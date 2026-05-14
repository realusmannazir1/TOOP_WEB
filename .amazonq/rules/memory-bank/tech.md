# Technology Stack

## Frontend (hostel-website)

### Languages & Runtime
- JavaScript (ES Modules, JSX) — no TypeScript
- Node.js (for tooling only)

### Core Framework
- React 19.2.6
- react-router-dom 7.15.1 (client-side routing)

### Build Tool
- Vite 8.0.12 with @vitejs/plugin-react 6.0.1 (uses Oxc transformer)

### Linting
- ESLint 10.3.0 with flat config (eslint.config.js)
- eslint-plugin-react-hooks 7.1.1
- eslint-plugin-react-refresh 0.5.2
- @eslint/js 10.0.1, globals 17.6.0

### Styling
- CSS Modules (Header.module.css)
- Global CSS (globals.css, index.css, App.css)
- Inline styles for layout (used in App.jsx)

### Dev Commands
```bash
cd hostel-website
npm run dev        # Start Vite dev server (HMR)
npm run build      # Production build to dist/
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

---

## Backend (hostel-backend)

### Languages & Runtime
- JavaScript (CommonJS modules)
- Node.js

### Core Framework
- Express 5.2.1

### Database
- MongoDB via Mongoose 9.6.2
- Default URI: mongodb://localhost:27017/hostel_db

### Authentication & Security
- bcryptjs 3.0.3 — password hashing
- jwt-simple 0.5.6 — JWT token generation/verification
- cors 2.8.6 — Cross-Origin Resource Sharing

### Configuration
- dotenv 17.4.2 — environment variable loading from .env

### Dev Tools
- nodemon 3.1.14 — auto-restart on file changes

### Environment Variables (.env)
| Variable           | Description                        |
|--------------------|------------------------------------|
| MONGODB_URI        | MongoDB connection string          |
| PORT               | Server port (default: 5000)        |
| JWT_SECRET         | Secret key for JWT signing         |
| WHATSAPP_API_KEY   | WhatsApp Business API key          |
| WHATSAPP_PHONE_ID  | WhatsApp phone number ID           |
| WHATSAPP_NUMBER    | WhatsApp contact number            |
| NODE_ENV           | Environment (development/production)|

### Dev Commands
```bash
cd hostel-backend
npm run dev        # Start with nodemon (auto-reload)
npm start          # Start with node (production)
```

---

## API Base URL
- Development: http://localhost:5000/api
- Health check: GET /api/health

## Module Systems
- Frontend: ES Modules (`import`/`export`)
- Backend: CommonJS (`require`/`module.exports`)
