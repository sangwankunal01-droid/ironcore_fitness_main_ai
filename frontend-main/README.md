# IRONCORE FITNESS - High-Performance Commercial E-Commerce Platform

A high-performance Single Page Application (SPA) frontend developed for **IRONCORE FITNESS**, adhering strictly to the **Ironcore Precision** design language specified in [`ironcore_precision/DESIGN.md`](./ironcore_precision/DESIGN.md).

Built with high mechanical contrast, razor-sharp geometric planes, smoked carbon surfaces, electric kinetic orange accents, and responsive engineering layouts.

---

## 🚀 Quick Start

The frontend runs with **zero external installation steps** or with a lightweight local dev server:

### Option 1: Direct Browser Launch (Zero Setup)
Simply open [`index.html`](./index.html) in Google Chrome, Microsoft Edge, Brave, or Firefox.

### Option 2: Local Development Server
Run the built-in zero-dependency server:
```bash
npm start
# or
node server.js
```
Then navigate to: **`http://localhost:3000`**

---

## ⚡ Key Architecture & Features

### 1. Unified Client-Side SPA Router (`#`)
Seamless, instantaneous transitions across all major screens without reloading:
- **`#home`**: Commercial hero with live telemetry badges, Diwali Pro Power ticker, equipment category matrix, live countdown timer, bestsellers, and customer proof.
- **`#shop`**: Full heavy-duty equipment catalog with real-time text search, sticky category filter chips, expandable mechanical specs filter tray, and sort options (Popularity, Price Low/High, Discount %).
- **`#product` & `#product/:id`**: Dedicated, dynamic product detail view supporting **any catalog product** with 4-slide high-res gallery, thumbnail strip, powder-coat finish selector, add-on attachments checklist with live total recalculation, pincode delivery estimator, and sticky bottom purchase tray.
- **`#cart`**: Equipment bag with progress bar milestone for free freight & on-site assembly, itemized cards with quantity steppers (`+` / `-`) and deletion, promo code engine, delivery address selector, and order summary.
- **`#about`**: "FORGED IN FIRE. BUILT FOR GLORY." brand manifesto, 11-gauge steel engineering pillars, B2B commercial outfitting consultation form, interactive FAQ accordion, and factory coordinates.
- **`#order-success`**: High-tech order confirmation screen with simulated payment verification, dispatch order ID, transit SLA, and printable receipt.

### 2. Reactive Persistent Cart & Wishlist
- **LocalStorage Backed**: Cart items, quantities, and selected wishlist items persist across page refreshes.
- **Live Badge Counters**: Dynamic badge count displays across both top desktop navigation and mobile bottom tab bar.
- **Promo Coupon System**:
  - Code **`IRONPRO`**: Unlocks 40% OFF Diwali Pro Power Drop discount.
  - Code **`FREESHIP`**: Unlocks 100% Free Heavy Freight.
- **Interactive Checkout**: Realistic payment authorization sequence transitioning to an itemized confirmation receipt.

### 3. Global Instant Search & Quick View
- **Universal Search Overlay**: Accessible anywhere via the search icon in the header; features instant keyboard search, suggested tags, and 1-click navigation to products.
- **Quick View Bottom Sheet**: Allows athletes to inspect mechanical specifications directly from the shop grid without leaving the page.

### 4. Design System Compliance
- **Typography Hierarchy**:
  - Headlines: *Barlow Condensed* (uppercase, high architectural tensile weight)
  - Body: *Space Grotesk* (hyper-legible modern engineering narrative)
  - Telemetry & Specs: *JetBrains Mono* (calibrated digital instrumentation)
- **Palette**: Solid Onyx `#0C0D0E`, Smoked Carbon `#141619`, Electric Kinetic Orange `#FF5500` / `#FF5708`.
- **Shapes & Accents**: 0px border-radius, 45-degree chamfer-cut buttons (`chamfer-btn`), 1px milled metallic hairline edge reflections.

---

## 📁 Project Structure

```
├── index.html                           # Unified Frontend Single Page Application
├── css/
│   └── style.css                        # Design system styles, chamfers, and knurling
├── js/
│   ├── products.js                      # Complete product catalog database & formatters
│   └── app.js                           # State store, router, cart, search & events
├── server.js                            # Built-in zero-dependency local HTTP dev server
├── package.json                         # npm start script definition
├── ironcore_precision/
│   └── DESIGN.md                        # Master brand design system specification
├── home_ironcore_fitness/               # Original Stitch UI screen export
├── shop_all_gear_ironcore_fitness/      # Original Stitch UI screen export
├── product_details_ironcore_vulcan_rack/# Original Stitch UI screen export
├── cart_checkout_ironcore_fitness/      # Original Stitch UI screen export
└── about_contact_ironcore_fitness/      # Original Stitch UI screen export
```
