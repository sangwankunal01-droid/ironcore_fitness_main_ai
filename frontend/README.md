# IRONCORE FITNESS - React Single Page Application (SPA)

Modern, production-grade React + Vite frontend for **IRONCORE FITNESS**, converted from Google Stitch design exports into a clean component-driven architecture adhering strictly to the **Ironcore Precision** commercial gym aesthetic.

---

## ⚡ Quick Start

### 1. Development Server
```bash
cd frontend
npm run dev
```
Open **`http://localhost:3000`** in your browser.

### 2. Production Build
```bash
cd frontend
npm run build
npm run preview
```

---

## 📁 Architecture & Directory Structure

```
frontend/
├── index.html                           # Root HTML with Google Fonts & Material Symbols
├── package.json                         # Dependencies & npm scripts
├── vite.config.js                       # Vite configuration (port 3000, React plugin)
├── tailwind.config.js                   # Custom design system colors & typography
├── postcss.config.js                    # PostCSS with Tailwind & Autoprefixer
├── src/
│   ├── main.jsx                         # Application entrypoint with Router & Providers
│   ├── App.jsx                          # Root layout, Header, Footer, Nav, and Routes
│   ├── index.css                        # Tailwind directives, chamfer cuts & custom styling
│   ├── context/
│   │   ├── CartContext.jsx              # Reactive cart, localStorage, promo engine & wishlist
│   │   └── ToastContext.jsx             # Global animated toast notifications
│   ├── data/
│   │   └── products.js                  # Calibrated equipment catalog, specs, and formatters
│   ├── components/
│   │   ├── Header.jsx                   # Sticky header with telemetry, navigation, and bag badge
│   │   ├── Footer.jsx                   # ASTM certification badges, assurance grid & brand links
│   │   ├── MobileNav.jsx                # Fixed bottom tab navigation for mobile devices
│   │   ├── SearchModal.jsx              # Universal search overlay with live filtering
│   │   ├── QuickViewModal.jsx           # Bottom drawer for instant spec inspection
│   │   └── ProductCard.jsx              # High-mechanical equipment card with chamfer buttons
│   └── pages/
│       ├── Home.jsx                     # Hero, telemetry badges, countdown timer & categories
│       ├── Shop.jsx                     # Product catalog with filter drawer, price slider & sorting
│       ├── ProductDetail.jsx            # Multi-angle gallery, finish selector, add-ons & pincode SLA
│       ├── Cart.jsx                     # Equipment bag, milestone progress, promo code & checkout
│       ├── About.jsx                    # 11-Gauge steel pillars, B2B consultation form & FAQ
│       └── OrderSuccess.jsx             # Order confirmation receipt with printable SLA
```

---

## 🧭 Page Routes & Features

| Route | Page Component | Features |
|---|---|---|
| `/` | `pages/Home.jsx` | Commercial hero, live countdown timer, Diwali Pro ticker, category matrix, flagship Vulcan rack highlight, testimonials. |
| `/shop` | `pages/Shop.jsx` | Full catalog, real-time text query search, collapsible mechanical specs tray (slider & gauges), category chips, sorting. |
| `/product/:id` | `pages/ProductDetail.jsx` | Dynamic product route, 4-slide media gallery, powder-coat finish selector, add-on upgrades with live recalculation, pincode estimator, sticky execution bar. |
| `/cart` | `pages/Cart.jsx` | Itemized equipment bag with quantity steppers, free freight milestone tracker, promo code engine (`IRONPRO`), address editor, checkout gateway. |
| `/about` | `pages/About.jsx` | 11-gauge steel engineering manifesto, interactive B2B commercial facility inquiry form, expandable specification FAQs. |
| `/order-success` | `pages/OrderSuccess.jsx` | High-tech order telemetry ID confirmation, delivery transit SLA, and printable receipt. |

---

## 🎨 Design System

- **Palette**: Solid Onyx (`#0C0D0E`), Smoked Carbon (`#141619`), Electric Kinetic Orange (`#FF5500` / `#FF5708`).
- **Typography**:
  - Headlines: *Barlow Condensed* (high architectural tensile weight)
  - Body: *Space Grotesk* (clean engineering narrative)
  - Telemetry & Specs: *JetBrains Mono* (calibrated digital instrumentation)
- **Mechanical Chamfers**: 45-degree angle polygonal cuts (`chamfer-btn`) applied to CTA buttons.
