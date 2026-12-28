# Sunshine Brew Coffee House

Full-stack web application for **Sunshine Brew Coffee House** (Jubilee Hills, Hyderabad) — a specialty coffee roastery and 100% plant-forward café featuring a browsable menu, online ordering, table reservations, guest feedback & ratings, and member authentication.


## Key Features

- **Home (`/`):** Full-width hero with an animated 4-slide background, featured house favorites grid, 3-pillar story section, and guest testimonials.
- **Menu (`/menu`):** Searchable and filterable menu (`All`, `Beverages`, `Starters`, `Main Course`, `Desserts`, `Specials`) with `Vegan` / `Gluten-Free` filters, wishlist favorites, and a sticky cart/orders/rewards sidebar.
- **Online Ordering (`/ordering`):** Cart management with quantity controls, free delivery on orders `>= ₹1,000` (otherwise `₹40`), delivery address & payment method (`Card`, `UPI`, `Wallet`), and instant order confirmation (no GST/extra tax).
- **Table Reservations (`/reservations`):** Interactive date & guest selector, Morning / Afternoon / Evening time slot availability, and booking confirmation.
- **Our Story (`/about`):** Café narrative, core values (`100% Vegetarian`, `LGBTQ+ Friendly`, `Women-Owned`), and an interactive **Share Your Brew Experience** 5-star rating & feedback form.
- **Member Access (`/login`):** Sign In & Create Account tabs with password visibility toggle, validation, and persistent local session state (`AuthContext`), accessible from the Navbar on desktop and mobile.



## Tech Stack

| Layer | Technologies |

| **Frontend** | React 18, Vite 6, React Router v6, Tailwind CSS 3 (`@tailwindcss/forms`), Google Material Symbols |
| **Backend** | Node.js, Express 4, CORS |
| **Database** | SQLite via built-in `node:sqlite` (`server/data/sunlight_brew.db`) |
| **Dev Tooling** | `concurrently` (runs Express API + Vite dev server together) |


## Directory Structure

```text
sunshine-brew/
├── client/
│   ├── public/
│   │   ├── favicon.png
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/
│   │   │   ├── icons/
│   │   │   ├── images/             # Café & food photography + hero-slider/
│   │   │   └── logos/              # Brand emblem & wordmarks
│   │   ├── components/
│   │   │   ├── BrandLogo.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx     # Member session & sign-in/sign-up state
│   │   │   └── CartContext.jsx     # Cart items, totals, favorites & toast state
│   │   ├── data/
│   │   │   └── defaultMenu.js      # Offline/fallback menu items & local filtering
│   │   ├── pages/
│   │   │   ├── AboutPage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── MenuPage.jsx
│   │   │   ├── OrderingPage.jsx
│   │   │   └── ReservationsPage.jsx
│   │   ├── App.jsx
│   │   ├── api.js                  # Fetch wrapper for /api/*
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js              # Dev server on :5173, proxies /api -> :4000
├── server/
│   ├── data/
│   │   └── sunlight_brew.db        # Auto-created & seeded SQLite database
│   ├── db.js                       # SQLite schema & SEED_MENU_ITEMS
│   ├── index.js                    # Express API + static client/dist server
│   └── package.json
├── .gitignore
└── package.json
```

---

## Brand & Design System

Configured in `client/tailwind.config.js` and `client/src/index.css`:

- **Colors:**
  - `warm-cream` (`#FAF6F0`) — Page background
  - `espresso-roast` / `coffee-brown` (`#2C1A12`) — Primary typography & dark surfaces
  - `golden-amber` / `sunshine-gold` (`#E89B2D`) — Primary CTA buttons & star accents
  - `terracotta-latte` (`#C86D51`) — Secondary highlights & pricing
  - `oat-milk` (`#EFE8DC`) / `oat-border` (`#E3D7C5`) — Card containers & borders
  - `natural-green` (`#7B8A62`) — Plant-forward / dietary accents
  - Brand Maroon (`#5C1A1A`) — Header wordmark, active nav underline, primary action pills
- **Typography:** `Playfair Display` (headings), `Plus Jakarta Sans` (body), `Cormorant Garamond` / `Cinzel Decorative` (editorial accents).

---

## API Endpoints (`server/index.js`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | API health check |
| `GET` | `/api/menu` | List menu items (`?category=`, `?dietary=`, `?search=`) |
| `POST` | `/api/menu` | Add a new menu item |
| `GET` | `/api/favorites` | List favorited menu items & IDs |
| `POST` | `/api/favorites/toggle` | Toggle a menu item favorite |
| `GET` | `/api/orders` | List recent orders (up to 20) |
| `POST` | `/api/orders` | Create an order (calculates subtotal + delivery fee) |
| `GET` | `/api/reservations/availability` | Check time-slot availability (`?date=YYYY-MM-DD`) |
| `GET` | `/api/reservations` | List recent reservations |
| `POST` | `/api/reservations` | Create a table reservation |
| `POST` | `/api/contact` | Save a contact message |
| `POST` | `/api/newsletter` | Subscribe an email to Morning Letters |

### SQLite Tables (`server/db.js`)
- `menu_items`, `orders`, `reservations`, `favorites`, `contact_messages`, `newsletter_subscribers`

---

## Local Setup & Running

### Prerequisites
- **Node.js `22.5+`** (required for the built-in `node:sqlite` module used in `server/db.js`)

### 1. Install Dependencies
```bash
npm install
npm --prefix client install
npm --prefix server install
```

### 2. Start Development Servers
```bash
npm run dev
```
- **Frontend (Vite):** `http://localhost:5173`
- **Backend (Express API):** `http://localhost:4000` (Vite automatically proxies `/api/*` requests to port `4000`)

### 3. Production Build & Start
```bash
npm run build
npm run start
```
`npm run build` outputs the production bundle to `client/dist/`, which `server/index.js` serves automatically on port `4000`.

---

## Scripts Reference

| Command | Location | Description |
| :--- | :--- | :--- |
| `npm run dev` | Root | Runs Express (`--watch`) and Vite dev server concurrently |
| `npm run build` | Root | Builds the React frontend (`npm --prefix client run build`) |
| `npm run start` | Root | Starts the Express production server (`node server/index.js`) |
| `npm --prefix client run preview` | Client | Previews the built Vite bundle locally |
