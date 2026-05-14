# HostelHub — Full Stack Hostel Booking Platform

A full-stack hostel management and booking web application built with React (Vite) + Node.js/Express + MongoDB.

---

## Prerequisites

Make sure you have the following installed:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | 18+ | https://nodejs.org |
| npm | 9+ | Comes with Node.js |
| MongoDB | 6+ | https://www.mongodb.com/try/download/community |
| Git | any | https://git-scm.com |

---

## Project Structure

```
TOOP_WEB/
├── hostel-website/     # React frontend (Vite, port 5173)
└── hostel-backend/     # Node.js/Express REST API (port 5000)
```

---

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd TOOP_WEB
```

### 2. Install backend dependencies

```bash
cd hostel-backend
npm install
```

### 3. Configure backend environment

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

Edit `hostel-backend/.env`:

```env
MONGODB_URI=mongodb://localhost:27017/hostel_db
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_here
WHATSAPP_API_KEY=your_whatsapp_api_key
WHATSAPP_PHONE_ID=your_whatsapp_phone_id
WHATSAPP_NUMBER=923159451744
NODE_ENV=development
```

### 4. Install frontend dependencies

```bash
cd ../hostel-website
npm install
```

### 5. Configure frontend environment

Create `hostel-website/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Running the App

You need **two terminals** — one for the backend, one for the frontend.

### Terminal 1 — Start the backend

```bash
cd hostel-backend
npm run dev
```

Output:
```
✓ MongoDB connected
✓ Server running on port 5000
✓ API available at http://localhost:5000/api
```

### Terminal 2 — Start the frontend

```bash
cd hostel-website
npm run dev
```

Output:
```
  VITE ready in Xms
  ➜  Local:   http://localhost:5173/
```

Open **http://localhost:5173** in your browser.

---

## API Health Check

Verify the backend is running:

```
GET http://localhost:5000/api/health
```

Expected response:
```json
{ "status": "API is running", "timestamp": "..." }
```

---

## Available Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/packages` | Room Packages |
| `/services` | Services |
| `/faq` | FAQ |
| `/blog` | Travel Blog |
| `/contact` | Contact |

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/packages` | List all packages |
| GET | `/api/faqs` | List all FAQs |
| GET | `/api/blog` | List all blog posts |
| GET | `/api/testimonials` | List testimonials |
| POST | `/api/inquiries` | Submit an inquiry |
| GET | `/api/bookings` | List bookings |
| POST | `/api/admin/login` | Admin login |
| GET | `/api/health` | Health check |

---

## Themes

The website supports 7 built-in themes switchable via the 🎨 button in the header:

- ☀️ Light
- 🌑 Dark
- 🌫️ Smoky Gray
- 🌊 Ocean Blue
- 🌅 Sunset
- 🌿 Forest
- 🔮 Midnight Purple

---

## Production Build

### Frontend

```bash
cd hostel-website
npm run build
npm run preview   # preview the production build locally
```

### Backend

```bash
cd hostel-backend
npm start
```

---

## Troubleshooting

**MongoDB connection error**
- Make sure MongoDB is running: `mongod` or start the MongoDB service
- Check your `MONGODB_URI` in `.env`

**Port already in use**
- Backend: change `PORT` in `.env`
- Frontend: Vite will auto-suggest the next available port

**CORS errors in browser**
- Ensure the backend is running on port 5000
- Ensure `VITE_API_URL` in frontend `.env` matches the backend URL

**WhatsApp not opening**
- The inquiry form opens WhatsApp Web/App after submission — this requires a valid phone number in the URL

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, React Router v7, Vite 8 |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose 9 |
| Auth | JWT (jwt-simple), bcryptjs |
| Styling | CSS Modules + CSS Variables |
| Notifications | WhatsApp Business API |
