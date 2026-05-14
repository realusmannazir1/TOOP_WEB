# Development Guidelines

## Code Quality Standards

### General
- No TypeScript — plain JavaScript throughout both packages
- No inline comments unless clarifying non-obvious logic (code is self-documenting)
- Minimal code: avoid verbose implementations; only write what directly contributes to the solution
- No test files exist — do not add tests unless explicitly requested

### Frontend (React/JSX)
- ESLint flat config enforces: `js.configs.recommended`, `react-hooks` rules, and `react-refresh` rules
- All `.js` and `.jsx` files are linted; `dist/` is ignored
- React StrictMode is enabled in main.jsx — all components must be StrictMode-compatible
- No TypeScript prop types or interfaces — plain JS only

### Backend (Node.js/Express)
- CommonJS modules only (`require`/`module.exports`) — never use `import`/`export` in backend files
- All async route handlers use `try/catch` with `res.status(500).json({ error: error.message })` as the catch block
- Always return early on validation failures with appropriate 4xx status codes before hitting the database

---

## Naming Conventions

### Frontend
- Component files: PascalCase (`Header.jsx`, `InquiryForm.jsx`)
- Page files: PascalCase (`Home.jsx`, `FAQ.jsx`)
- CSS Module files: match component name (`Header.module.css`)
- Hook files: camelCase with `use` prefix (e.g., `useBooking.js`)
- Utility files: camelCase

### Backend
- Model files: PascalCase singular (`AdminUser.js`, `BlogPost.js`)
- Route files: camelCase plural (`bookings.js`, `packages.js`)
- Schema variables: camelCase + `Schema` suffix (`bookingSchema`, `packageSchema`)
- Model exports: PascalCase singular matching filename (`mongoose.model('Booking', bookingSchema)`)

---

## React Component Patterns

### Component Structure
- Use named `function` declarations for page components (App.jsx pattern)
- Use `export default function ComponentName()` for all components (Header.jsx pattern)
- Both styles are acceptable; prefer `export default function` for new components

```jsx
// Preferred pattern
export default function MyComponent() {
  return <div>...</div>;
}
```

### State Management
- Use `useState` for local UI state (e.g., mobile menu toggle in Header)
- No global state library — context/ directory exists but is empty; use React Context if needed
- Close mobile menus on navigation link click (pass `onClick={() => setMenuOpen(false)}` to each Link)

### Routing
- Use `react-router-dom` v7 with `BrowserRouter`, `Routes`, and `Route`
- All routes are defined centrally in App.jsx
- Use `Link` (not `<a>`) for internal navigation
- Use `<a target="_blank" rel="noopener noreferrer">` for external links (e.g., WhatsApp)

```jsx
// Internal navigation
<Link to="/packages">Packages</Link>

// External link
<a href="https://wa.me/..." target="_blank" rel="noopener noreferrer">WhatsApp</a>
```

### Styling
- Use CSS Modules for components that need scoped styles: `import styles from './Component.module.css'`
- Apply conditional classes with template literals: `` `${styles.nav} ${isOpen ? styles.active : ''}` ``
- Use inline styles only for layout-level concerns (flexbox wrappers in App.jsx)
- Global styles go in `src/styles/globals.css` and are imported in App.jsx
- **CRITICAL: Never hardcode color values in page or component files. Always use CSS variables (`var(--primary)`, `var(--surface)`, etc.) so all 7 themes work correctly.**

---

## CSS Variables Reference
All themes expose these variables — always use them instead of hardcoded colors:

| Variable | Purpose |
|----------|---------|
| `var(--primary)` | Primary brand color |
| `var(--primary-dark)` | Darker primary (hover states) |
| `var(--primary-light)` | Light primary (badges, backgrounds) |
| `var(--secondary)` | Secondary/accent color (WhatsApp green in light) |
| `var(--secondary-dark)` | Darker secondary |
| `var(--accent)` | Highlight color (stars, badges) |
| `var(--bg)` | Page background |
| `var(--surface)` | Card/panel background |
| `var(--surface-alt)` | Alternate section background |
| `var(--border)` | Border color |
| `var(--text)` | Primary text |
| `var(--text-muted)` | Secondary/muted text |
| `var(--text-inverse)` | Text on dark/colored backgrounds |
| `var(--hero-from)` | Hero gradient start |
| `var(--hero-to)` | Hero gradient end |
| `var(--cta-from)` | CTA section gradient start |
| `var(--cta-to)` | CTA section gradient end |
| `var(--shadow)` | Small shadow |
| `var(--shadow-md)` | Medium shadow |
| `var(--shadow-lg)` | Large shadow |
| `var(--radius)` | Border radius (8px) |

---

## Express Route Patterns

### Standard Route Handler
Every route handler follows this exact pattern — async, try/catch, consistent JSON responses:

```js
router.get('/', async (req, res) => {
  try {
    const items = await Model.find().sort({ createdAt: -1 });
    res.json({ items, total: items.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### List Responses
Always return both the array and a `total` count:
```js
res.json({ packages, total: packages.length });
```

### Single Resource Responses
Wrap in a named key matching the resource:
```js
res.json({ package: pkg });
res.json({ booking });
```

### Creation Responses
Use HTTP 201 with a message and the created resource:
```js
res.status(201).json({ message: 'Package created', package: pkg });
```

### Not Found Pattern
```js
if (!item) return res.status(404).json({ error: 'Resource not found' });
```

### Update Pattern
Use `findByIdAndUpdate` with `{ new: true }` and manually set `updatedAt`:
```js
const pkg = await Package.findByIdAndUpdate(
  req.params.id,
  { ...req.body, updatedAt: Date.now() },
  { new: true }
);
```

---

## Mongoose Model Patterns

### Schema Structure
- Always include `createdAt` and `updatedAt` with `default: Date.now`
- Use `enum` arrays for fields with fixed values (status, category, role)
- Use `required: [true, 'Human-readable error message']` for required fields
- Use `default` values to avoid undefined fields

```js
const itemSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'] },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});
```

### Pre-save Hooks
Use `pre('save')` for derived field transformations (e.g., password hashing):
```js
schema.pre('save', async function(next) {
  if (!this.isModified('fieldName')) return next();
  try {
    // transform
    next();
  } catch (error) {
    next(error);
  }
});
```

### Instance Methods
Add instance methods for model-specific logic (e.g., password verification):
```js
schema.methods.verifyPassword = async function(password) {
  return await bcrypt.compare(password, this.passwordHash);
};
```

### Slug Generation
Generate slugs inline during creation (not in the model):
```js
slug: title.toLowerCase().replace(/\s+/g, '-')
```

---

## Security Practices
- Passwords are hashed with bcryptjs (salt rounds: 10) via a pre-save hook — never store plaintext
- JWT tokens use jwt-simple; secret is loaded from `process.env.JWT_SECRET`
- External links always include `rel="noopener noreferrer"`
- CORS is enabled globally via the `cors` middleware — restrict origins in production
- Admin routes should be protected with JWT middleware (middleware/ directory exists for this)
- Never commit `.env` — use `.env.example` as the template

---

## Environment & Configuration
- Backend config via dotenv — always call `dotenv.config()` at the top of the entry file
- Default port: 5000; default MongoDB URI: `mongodb://localhost:27017/hostel_db`
- Check `process.env.NODE_ENV` to differentiate development vs production behavior
- Frontend API base URL should be configured via Vite environment variables (`import.meta.env.VITE_API_URL`)

---

## File Organization Rules
- New reusable UI components → `hostel-website/src/components/`
- New pages → `hostel-website/src/pages/` + add a `<Route>` in App.jsx
- New API resource → create model in `models/`, route file in `routes/`, mount in `index.js`
- Shared frontend utilities → `hostel-website/src/utils/`
- API call functions → `hostel-website/src/services/`
- Custom React hooks → `hostel-website/src/hooks/`

---

## Running the Project

### Every time (quickest way)
Double-click `start.bat` in the project root — opens backend and frontend in separate terminal windows automatically.

### Manual
```bash
# Terminal 1 — Backend
cd hostel-backend && npm run dev

# Terminal 2 — Frontend
cd hostel-website && npm run dev
```

### URLs
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health check: http://localhost:5000/api/health
