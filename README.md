# Yash Turf — Cricket Turf Booking Web App

A premium, production-quality turf booking web application for **Yash Turf**, a single cricket turf located in Kakkalur, Tiruvallur, Tamil Nadu. Built as a modern SaaS-style booking experience with flexible 30-minute slot booking, automatic pricing, fake OTP authentication, and a fully responsive dark, glassmorphic UI.

> Inspired by the booking-flow concept of turftown.in — original UI, layout, and codebase.

---

## Tech Stack

- **React 19** + **Vite**
- **JavaScript only** (no TypeScript)
- **Tailwind CSS v4**
- **React Router DOM**
- **Framer Motion**
- **React Hook Form**
- **Lucide React** (icons only — no emoji, no external SVGs)
- Hand-built **Shadcn-style** UI primitives (Button, Card, Dialog, Sheet, Tabs, Badge, Accordion, Skeleton, Separator, Toast)

---

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

To build for production:

```bash
npm run build
npm run preview
```

---

## Folder Structure

```
src/
  assets/images/        Logo & turf photos (replaceable)
  config/site.js         Single source of truth — business info, pricing, contact, content
  lib/utils.js            Tailwind class-merge helper (cn)
  context/                Auth, Booking (draft persistence), Theme, Toast — React Context API
  utils/
    time.js               Time/date helpers (slot generation, formatting)
    pricing.js            Automatic day/night + weekday/weekend price calculation
    booking.js            LocalStorage booking persistence, booking ID generation
  components/
    ui/                   Reusable primitives (Button, Card, Input, Dialog, Sheet, Tabs, etc.)
    layout/                Navbar, Footer
    common/                LoadingScreen, SectionTitle
    home/                  Landing page sections (Hero, WhyChoose, Pricing, Reviews, Rules, Location)
    booking/               DatePicker, TimeSlotPicker, BookingSummary
  pages/
    Home.jsx, Venue.jsx, Booking.jsx, Login.jsx, CheckoutConfirm.jsx,
    Confirmation.jsx, Profile.jsx, NotFound.jsx
  App.jsx                  Routes, providers, page transitions, loading screen
  main.jsx                 Entry point
```

---

## Key Features

### Flexible Slot Booking
- Book **any continuous duration** in 30-minute increments — not limited to preset slots.
- Start time → End time selection with quick-duration presets (1h, 1.5h, 2h, 3h).
- Prevents invalid selections (end before start) and overlapping bookings against existing local bookings.

### Automatic Pricing Engine (`src/utils/pricing.js`)
- Detects weekday vs weekend automatically from the selected date.
- Splits a booking across the 6 PM day/night boundary if needed, charging the correct rate for each portion.
- Full breakdown shown in the Booking Summary card (segments, rate, subtotal, grand total).

### Fake OTP Authentication (Firebase-ready)
- Phone number + 6-digit OTP flow with auto-focus, auto-advance, backspace handling, and a 30-second resend timer.
- **Demo OTP: `111111`**
- Auth logic lives entirely in `src/context/AuthContext.jsx`. To connect Firebase later, replace the bodies of `sendOtp` / `verifyOtp` with `signInWithPhoneNumber` / `confirmationResult.confirm()` — no other file needs to change.

### Booking Continuity
- If a user isn't logged in, their in-progress booking (date, time, price) is saved via `BookingContext` (backed by `sessionStorage`) so it survives the login redirect and resumes automatically at checkout.

### Local Persistent Storage
- Bookings, session, and theme preference are stored in `localStorage`.
- Profile page reads and groups a user's bookings into Upcoming / Completed / Cancelled tabs, with cancellation support.

### Design System
- Centralized Tailwind v4 `@theme` tokens in `src/index.css` (`--color-primary`, `--color-background`, glow shadows, etc.).
- Consistent radius, spacing, and glassmorphism (`.glass-card`) across all components.

---

## Customization

Almost everything editable lives in **`src/config/site.js`**:

- Business name, tagline, phone, Instagram
- Address & Google Maps embed URL
- Pricing (weekday/weekend, day/night rates)
- Amenities, features, rules, reviews content
- OTP settings (valid demo code, length, resend timer)

To replace the logo or turf photos, swap the files in `src/assets/images/` (keep the same filenames, or update the imports).

---

## Future Improvements (Architecture-Ready)

The codebase is structured so the following can be added without major rewrites:

- **Firebase / Supabase** — swap the local auth & storage layers for real backends.
- **Admin Panel** — booking data model (`src/utils/booking.js`) is already normalized and ready for an API-backed admin view.
- **Online Payment Gateway** — `CheckoutConfirm.jsx` isolates the "Proceed To Payment" step; swap the simulated delay for a real gateway call.
- **Multiple Turfs / Multiple Sports** — `site.js` and the booking utils can be extended with a `turfId` dimension.
- **Push Notifications, Coupons, Offers, Reviews API** — additive, don't require restructuring existing contexts.

---

## Notes

- No backend or payment gateway is connected — bookings, sessions, and OTP are simulated for demo purposes.
- All icons are from `lucide-react` only.
- Fully responsive from 320px to 1920px+ (mobile-first).
