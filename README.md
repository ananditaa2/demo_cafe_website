<div align="center">

# ☕ AromaHour — Smart Café Website

### A next-generation, fully interactive smart café experience built with React, Framer Motion & Tailwind CSS v4.

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-cafe--style--ui.vercel.app-D97706?style=for-the-badge)](https://cafe-style-ui.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-demo__cafe__website-181717?style=for-the-badge&logo=github)](https://github.com/ananditaa2/demo_cafe_website)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev)

![AromaHour Banner](./public/premium_latte_rose.png)

</div>

---

## 🌐 Live URL

> **https://cafe-style-ui.vercel.app**

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
  - [1. 3D Hero Landing Page](#1--3d-hero-landing-page)
  - [2. Digital Menu](#2--digital-menu)
  - [3. BrewLab 3D Drink Customizer](#3--brewlab-3d-drink-customizer)
  - [4. Shopping Cart & Ordering](#4--shopping-cart--ordering)
  - [5. Coupon System](#5--coupon-system)
  - [6. Payment Gateway](#6--payment-gateway)
  - [7. Table Booking](#7--table-booking)
  - [8. Loyalty Points System](#8--loyalty-points-system)
  - [9. Mood-Based Coffee Recommendation](#9-mood-based-coffee-recommendation)
  - [10. Order Tracking](#10--order-tracking)
  - [11. Admin Dashboard](#11--admin-dashboard)
  - [12. User Authentication](#12--user-authentication)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Contact](#-contact)

---

## 🧭 Overview

**AromaHour** is not your average café menu website. It is a fully interactive, feature-rich smart café platform that lets customers:

- 🎨 **Visually design** their custom drink in 3D
- 📋 **Browse & filter** an interactive digital menu
- 🛒 **Order online** with pickup or delivery options
- 💳 **Pay** via Card, UPI, or QR Code scan
- 🎟️ **Apply coupons** for instant discounts
- 📅 **Book a table** with a live café floor seating map
- ⭐ **Earn & redeem** loyalty reward points
- ☕ **Discover brews** matched to their mood
- 📦 **Track orders** in real-time

All wrapped inside a beautiful, premium dark-themed + marble-accented UI with 3D perspective tilt physics and Framer Motion animations throughout.

---

## ✨ Features

### 1. 🌌 3D Hero Landing Page

The landing page is designed to make an **instant visual impact**:

- 🪨 **Marble Stone Texture**: A warm stone-ivory countertop gradient (`#fcfcfb → #ebebeb`) overlaid with a concrete noise grain filter, evoking the feel of a real artisanal café.
- 🫘 **Floating Coffee Beans**: Animated SVG coffee bean vector graphics float and rotate in the background of the hero section.
- ✏️ **Hand-Drawn Arrow**: A curved, dashed SVG sketch arrow sweeps from the CTA button towards the coffee cup — a unique visual storytelling touch.
- 🏆 **3D Parallax Badges**: Floating info badges (#1 Smart Brew, Premium Roast) sit at different depth layers (`translateZ`) so they pop out at different speeds when the card is hovered.
- ♨️ **Coffee Steam Animation**: Rising animated SVG steam waves float above the coffee showcase cup.
- 🖱️ **Interactive 3D Tilt Card**: The entire coffee showcase card tilts in real-time with your mouse cursor movement, using Framer Motion spring physics.

---

### 2. 📋 Digital Menu

Located at `/menu` — a fully filterable, searchable digital menu:

- **Category Tabs**: Filter items by `All`, `Coffee`, `Snacks`, or `Desserts`.
- **Search Bar**: Live search across item name and description.
- **Veg / Non-Veg Toggle**: Quickly filter to show only vegetarian or non-vegetarian items.
- **Bestsellers Filter**: One-click checkbox to show only bestselling items (marked with 🏆).
- **Price Range Slider**: Drag to filter items below a maximum price (₹100 – ₹300).
- **Inline Quantity Steppers**: Add items, and the card transforms into a `+` / `-` stepper without leaving the menu page.
- **3D Tilt Cards**: Every menu item card responds to the mouse cursor with a real-time 3D tilt effect.

---

### 3. ☕ BrewLab 3D Drink Customizer

Located on the **Home Page** — a completely unique feature that no standard café website has:

- **Visual Cup Builder**: A real SVG glass mug renders visible liquid layers for:
  - 🍫 Chocolate Syrup (brown base layer)
  - 🍮 Caramel Drizzle (amber mid-layer)
  - ☕ Espresso Shot (dark coffee layer)
  - 🥛 Steamed Milk (cream layer)
  - 💨 Foam Topping (white frothy cap)
- **Wave Physics**: Each liquid layer has a CSS keyframe wave/slosh animation that makes the liquid look alive.
- **Smart Controls**: `+` / `−` buttons to adjust the quantity of each ingredient (max 8 parts total per drink).
- **Live Telemetry Panel**: As you add ingredients, the panel computes and displays:
  - ⚡ **Caffeine** (mg)
  - 🔥 **Calories** (kcal)
  - 🍬 **Sweetness Index** (Sugar-free → Extra Sweet)
- **Custom Name Input**: Name your creation (e.g. *"Anandita's Specia Latte"*).
- **Cart Integration**: Click **Order Custom Brew** and the fully described custom drink is added directly to your shopping cart with a calculated price.

---

### 4. 🛒 Shopping Cart & Ordering

Located at `/cart`:

- **Live Cart**: Displays all selected items with images, names, prices, and quantity controls.
- **Quantity Steppers**: Increase or decrease any item quantity directly from the cart.
- **Delivery / Pickup Toggle**: Choose between home delivery or café pickup.
- **Coupon Code Box**: Enter a discount coupon and see the price update instantly.
- **Loyalty Points Redeemer**: If you have loyalty points, toggle to redeem them for an instant discount.
- **Order Summary**: Live-updated breakdown of subtotal, coupon discount, points discount, and grand total.
- **Proceed to Payment**: Takes you to the checkout flow.

---

### 5. 🎟️ Coupon System

Located at `/coupons` — a visually designed coupon ticket gallery:

| Coupon Code | Discount | Minimum Order |
|---|---|---|
| `CAFE10` | 10% off | ₹200 |
| `STUDENT20` | 20% off | ₹300 |
| `FIRST50` | ₹50 flat off | ₹150 |

- **One-Click Copy**: Tap any coupon card to copy the code to your clipboard instantly.
- **Apply in Cart**: Paste the copied code in the cart's coupon box to see the discount applied live.

---

### 6. 💳 Payment Gateway

Located at `/payment` — a multi-channel simulated checkout flow:

- **💳 Credit/Debit Card**: 
  - Live interactive card mockup that updates with your cardholder name and card number as you type.
  - Simulates a real Razorpay test-mode payment experience.
- **📱 UPI ID**:
  - Format-validated UPI ID entry (must contain `@`).
  - Quick-fill handle buttons (`@okaxis`, `@okhdfcbank`, `@ybl`, etc.) for faster checkout.
- **📷 QR Code Scan**:
  - Renders a glowing neon-bordered QR code mockup.
  - A scanner beam animation sweeps across the code.
  - Click **Verify QR Payment** to confirm and place the order.

After payment, redirects to the **Order Success** page with an itemized receipt.

---

### 7. 📅 Table Booking

Located at `/bookings`:

- **Date & Time Picker**: Select your preferred reservation date and time slot.
- **Guest Count Selector**: Choose the number of people (1–10).
- **Interactive Café Floor Map**: A top-down SVG floor plan of the café shows all tables. Available tables are highlighted; booked ones are dimmed.
- **Table Details**: Each table shows its number, capacity, and a special label (e.g. *Window View*, *Near Stage*, *Private Corner*).
- **Reservation Ticket**: After confirming, a styled reservation ticket is generated with all booking details.
- **Persistent Bookings**: All reservations are saved to `localStorage` so they persist across page refreshes.

---

### 8. ⭐ Loyalty Points System

Integrated across the entire platform:

- **Earning Points**: Every ₹100 spent on an order = **10 loyalty points** added to your account.
- **Points Balance**: Always visible in the Navbar (next to your profile icon).
- **Redeeming Points**: In the cart, toggle the loyalty redeemer to apply your points as a discount (1 point = ₹1).
- **Points After Order**: The exact points earned from each order are displayed on the Order Success receipt.
- **Persistent Balance**: Points are stored in `localStorage` and persist across sessions.

---

### 9. 😊 Mood-Based Coffee Recommendation

Located on the **Home Page**:

Choose how you're feeling and get a personalized coffee + snack recommendation:

| Mood | Recommended Brew |
|---|---|
| 😴 Tired | Strong Espresso |
| 😊 Happy | Cold Coffee |
| 💼 Focused | Americano |
| 💕 Romantic | Classic Cappuccino + Chocolate Lava Cake |
| 🧘 Relaxed | Chamomile Latte |
| 🎉 Celebratory | Hazelnut Frappé |

- **One-Click Order**: Click **Order This** and the recommended items are added to your cart immediately.

---

### 10. 📦 Order Tracking

Located at `/order-success`:

- **Itemized Receipt**: Full breakdown of ordered items, quantities, applied discounts, and grand total.
- **Live Progress Tracker**: A step-by-step visual order status tracker:
  - `Order Received` → `Preparing` → `Out for Delivery` → `Delivered`
- **Admin Sync**: The Admin Dashboard can update the order status, and the tracker updates here in real-time.

---

### 11. 🖥️ Admin Dashboard

Located at `/admin`:

- **Revenue Telemetry**: Live stats for total revenue, orders placed, items sold, and new users.
- **Orders Panel**: View all placed orders with their items, totals, and current status.
- **Status Changer**: Update any order from `Received` → `Preparing` → `Out for Delivery` → `Delivered`. Status changes propagate instantly to the customer's order tracking page.
- **Table Bookings Log**: View all upcoming table reservations with guest details.

---

### 12. 🔐 User Authentication

Located at `/auth`:

- **Simulated Login / Register**: Toggle between Sign In and Sign Up forms.
- **Loyalty Bonus on Signup**: New registrations are awarded **100 bonus loyalty points**.
- **Login Reward**: Returning logins receive **20 bonus loyalty points**.
- **Session Persistence**: Auth state is stored in `localStorage`.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | Core UI framework |
| **Vite 5** | Lightning-fast build tool & dev server |
| **Tailwind CSS v4** | Utility-first styling with custom design tokens |
| **Framer Motion** | Spring-based animations, 3D tilts, and page transitions |
| **React Router v6** | Client-side routing & navigation |
| **Lucide React** | Icon library |
| **localStorage** | Persistent state for cart, loyalty, orders & bookings |
| **Vercel** | Deployment & hosting |

---

## 📁 Project Structure

```
cafe-style-ui/
├── public/
│   ├── favicon.svg
│   ├── hero_coffee_3d.png       # 3D dark coffee hero render
│   └── premium_latte_rose.png   # Light marble hero render
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Sticky glassmorphic nav with live loyalty counter
│   │   ├── Footer.jsx           # Contact, socials, address
│   │   ├── ThreeDCard.jsx       # Reusable mouse-tilt 3D card wrapper
│   │   └── BrewLab.jsx          # 3D visual drink customizer
│   ├── context/
│   │   └── AppContext.jsx       # Global state (cart, orders, loyalty, bookings)
│   ├── data/
│   │   └── menuData.js          # Menu items, categories, coupons, mood triggers
│   ├── pages/
│   │   ├── Home.jsx             # Landing page with 3D hero & BrewLab
│   │   ├── Menu.jsx             # Digital menu with filters & 3D cards
│   │   ├── Cart.jsx             # Cart, coupons, loyalty redeemer
│   │   ├── Payment.jsx          # Multi-channel checkout (Card / UPI / QR)
│   │   ├── Coupons.jsx          # Coupon ticket gallery
│   │   ├── Bookings.jsx         # Table reservation with seating floor map
│   │   ├── OrderSuccess.jsx     # Receipt + live order tracker
│   │   ├── Auth.jsx             # Login / Register
│   │   └── Admin.jsx            # Admin telemetry & order management
│   ├── index.css                # Custom 3D animations, steam, wave physics
│   └── main.jsx                 # App entry point
├── vercel.json                  # SPA rewrite rules for Vercel
├── vite.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/ananditaa2/demo_cafe_website.git

# Navigate to the project
cd demo_cafe_website

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production
```bash
npm run build
```

---

## 📬 Contact

**Anandita Indurkhya**

[![Instagram](https://img.shields.io/badge/Instagram-ananditaa._2-E4405F?style=flat-square&logo=instagram)](https://instagram.com/ananditaa._2)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-anandita02-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/anandita02/)
[![Email](https://img.shields.io/badge/Email-ananditaindurkhya02@gmail.com-D14836?style=flat-square&logo=gmail)](mailto:ananditaindurkhya02@gmail.com)

📍 Gourmet Boulevard, VIP Road, Raipur, Chhattisgarh 492001

---

<div align="center">
Made with ☕ and ❤️ by Anandita Indurkhya
</div>
