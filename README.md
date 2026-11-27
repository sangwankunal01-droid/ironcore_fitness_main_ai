# IRONCORE FITNESS - Full-Stack Commercial E-Commerce Platform

A high-performance Full-Stack commercial fitness web application engineered with modern **React + Vite** on the frontend and an **Express.js REST API** on the backend, adhering strictly to the **Ironcore Precision** aesthetic.

---

## ⚡ Quick Start (Running Both Frontend & Backend)

### 1. Start the Backend API (Port 5000)
Open a terminal and run:
```bash
cd backend
npm run dev
```
- **REST API Base URL**: `http://localhost:5000`
- **Health Telemetry**: `http://localhost:5000/api/health`
- **Catalog API**: `http://localhost:5000/api/products`

### 2. Start the React Frontend (Port 3000)
Open a second terminal and run:
```bash
cd frontend
npm run dev
```
Open **`http://localhost:3000`** in your browser.
*(The frontend automatically proxies `/api` calls directly to the backend at port 5000).*

---

## 📁 Full-Stack Repository Structure

```
Ironcore-fitness-main(KUNAL)/
├── package.json                         # Root monorepo scripts
├── README.md                            # Complete setup & API documentation
├── backend/                             # Express.js REST API Backend
│   ├── package.json                     # Express, CORS, Morgan, Dotenv
│   ├── server.js                        # Server entrypoint (Port 5000)
│   ├── .env                             # Environment configuration
│   ├── test-api.js                      # Automated endpoint test suite
│   └── src/
│       ├── app.js                       # Express app configuration & middleware
│       ├── config/
│       │   └── db.js                    # File-based database manager (JSON persistence)
│       ├── controllers/
│       │   ├── productController.js     # Catalog search, filter, and category logic
│       │   ├── promoController.js       # Promo discount validator (IRONPRO 40%)
│       │   ├── pincodeController.js     # Logistics zone & transit SLA calculator
│       │   ├── orderController.js       # Secure order creation & telemetry IDs
│       │   └── consultationController.js# B2B facility consultation ticketing
│       ├── routes/
│       │   ├── productRoutes.js         # /api/products
│       │   ├── promoRoutes.js           # /api/promos
│       │   ├── pincodeRoutes.js         # /api/logistics/pincode
│       │   ├── orderRoutes.js           # /api/orders
│       │   └── consultationRoutes.js    # /api/consultations
│       ├── middleware/
│       │   └── errorHandler.js          # Unified API error & 404 handlers
│       └── data/
│           ├── seedData.js              # Factory catalog seed dataset
│           └── db.json                  # Persistent runtime JSON database
├── frontend/                            # React + Vite Frontend SPA
│   ├── package.json                     # React 18, React Router v6, Tailwind CSS
│   ├── vite.config.js                   # Vite dev server + /api proxy to Port 5000
│   ├── tailwind.config.js               # Onyx / Kinetic Orange theme & typography
│   └── src/
│       ├── api/
│       │   └── client.js                # Full-stack API client service
│       ├── context/
│       │   ├── CartContext.jsx          # Cart state, quantities & promo engine
│       │   └── ToastContext.jsx         # Global animated toast notifications
│       ├── components/
│       │   ├── Header.jsx               # Navigation bar & live cart badge
│       │   ├── Footer.jsx               # Warranty & ASTM standards
│       │   ├── MobileNav.jsx            # Fixed mobile tab bar
│       │   ├── SearchModal.jsx          # Instant catalog search modal
│       │   ├── QuickViewModal.jsx       # Mechanical spec inspection sheet
│       │   └── ProductCard.jsx          # Heavy-duty gear card with chamfer cuts
│       └── pages/
│           ├── Home.jsx                 # Commercial hero, live timer & categories
│           ├── Shop.jsx                 # Full gear catalog, filters & price slider
│           ├── ProductDetail.jsx        # Gallery, finishes, add-ons & pincode check
│           ├── Cart.jsx                 # Equipment bag, address & SSL checkout
│           ├── About.jsx                # Engineering manifesto & B2B form
│           └── OrderSuccess.jsx         # Printable confirmation receipt
└── frontend-main/                       # Original HTML / Stitch UI export (preserved)
```

---

## 📡 Backend REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health telemetry status and uptime |
| `GET` | `/api/products` | Retrieve catalog with query params (`category`, `search`, `maxPrice`, `series`, `gauge`, `sort`) |
| `GET` | `/api/products/categories` | Equipment categories with dynamic product counts |
| `GET` | `/api/products/:id` | Detailed equipment specifications by ID or SKU |
| `POST` | `/api/promos/validate` | Validate promo codes (`IRONPRO` for 40% OFF, `FREESHIP`) |
| `GET` | `/api/logistics/pincode/:pincode` | Check Indian postal pincode logistics zone, transit SLA, and technician setup |
| `POST` | `/api/orders` | Secure server-side calculation and creation of dispatch orders (`IC-XXXXXX`) |
| `GET` | `/api/orders/:id` | Fetch order telemetry and receipt data by Order ID |
| `POST` | `/api/consultations` | Submit B2B facility consultation requests with ticket generation (`CNS-XXXXX`) |
