<div align="center">
  <img src="public/logo.svg" alt="The Agodi Grand Logo" width="88" height="88" />
  <h1>The Agodi Grand Hotel &amp; Spa</h1>
  <p><strong>&ldquo;Where Ibadan Finds Its Finest Rest.&rdquo;</strong></p>
  <p>
    A responsive 5-star boutique hospitality showcase built with React 19, Vite 8, Tailwind CSS, Framer Motion, and Swiper — engineered with route-level code splitting, authoritative client-side booking calculation &amp; validation, CSP deployment hardening, and automated CI verification.
  </p>

  <p>
    <a href="https://theagodi.vercel.app/"><img src="https://img.shields.io/badge/Live%20Demo-theagodi.vercel.app-0B2D1F?style=flat-square&logo=vercel" alt="Live Demo" /></a>
    <a href=".github/workflows/ci.yml"><img src="https://img.shields.io/badge/CI-verify%20pipeline-1A4A30?style=flat-square&logo=githubactions" alt="CI Verification" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-C9A96E?style=flat-square" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react" alt="React 19" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite" alt="Vite 8" />
  </p>

  <p>
    <a href="#overview">Overview</a> &bull;
    <a href="#architecture">Architecture</a> &bull;
    <a href="#features">Features</a> &bull;
    <a href="#security--quality-model">Security &amp; Quality</a> &bull;
    <a href="#getting-started">Getting Started</a> &bull;
    <a href="#roadmap">Roadmap</a>
  </p>
</div>

---

## Overview

**The Agodi Grand Hotel & Spa** is a frontend web application modeled for a fictional 47-room boutique luxury hotel adjacent to Agodi Botanical Gardens in Ibadan, Nigeria.

### Problems Solved

- **Frictionless Stay Estimation & Validation:** Replaces static hotel brochures with an interactive date/suite calculator (`src/utils/booking.js`) that prevents past-date bookings, enforces per-suite guest capacity limits (`maxGuests`), avoids timezone/DST off-by-one night errors via UTC calendar parsing, and pre-populates the reservation concierge flow.
- **Responsive Mobile Ergonomics:** Eliminates common mobile UI collisions by separating the sticky mobile reservation pill (`FloatingReserveBar`) from the WhatsApp concierge CTA (`bottom-24 md:bottom-6`), collapsing the floating navbar pill when the full-screen drawer opens, and running an infinite horizontal marquee for amenities on small screens.
- **Asset & Bundle Performance:** Lazy-loads route chunks via `React.lazy()` + `Suspense`, defers below-the-fold photography via `loading="lazy" decoding="async"`, and uses a single 749-byte vector `public/logo.svg` for both brand crest and favicon.
- **Honest Reservation Dispatch Without a Backend:** Instead of silently faking server persistence, reservation submissions prepare a validated summary preview and offer direct handoff via **WhatsApp Concierge** (`wa.me` with sanitized, URI-encoded details) or **Email Draft** (`mailto:`).

---

## Architecture

The application is a client-rendered Single Page Application (SPA) hosted on Vercel with static security headers and zero backend database dependencies.

```mermaid
flowchart TD
    Browser["Guest Browser"] --> Vercel["Vercel Edge / vercel.json\n(CSP, X-Content-Type-Options, SPA Rewrite)"]
    Vercel --> AppShell["src/App.jsx\n(React.lazy + Suspense + AnimatePresence)"]

    AppShell --> Nav["Shared Chrome\nNavbar / Footer / WhatsAppButton / FloatingReserveBar"]
    AppShell --> Pages["Lazy-Loaded Route Pages\nHome | Rooms | Dining | Facilities | Gallery | Contact | NotFound"]

    Pages --> BookingUtils["src/utils/booking.js\n(UTC Date Diff, Capacity Clamping, Input Sanitization)"]
    Pages --> Data["Static Catalogs (src/data/)\nrooms.js | gallery.js | testimonials.js"]
    BookingUtils --> Config["src/config/site.js\n(VITE_* Env Overrides + Safe Defaults)"]
    BookingUtils --> Handoff["External Concierge Handoff\nWhatsApp (wa.me) | Mailto | Google Maps Embed"]
```

---

## Features

| Module / Route | Implemented Behavior | Source |
| --- | --- | --- |
| **Home (`/`)** | Full-screen Swiper hero fade carousel, interactive stay estimator widget with date & guest bounds, 4 linked suite cards, desktop amenity grid / mobile infinite Framer Motion marquee, dining preview, animated counters, and guest testimonial slider. | [`src/pages/Home.jsx`](src/pages/Home.jsx) |
| **Rooms & Suites (`/rooms`)** | Split-panel suite browser supporting deep-linked room selection via router state, per-room Swiper photo carousel, size/bed/capacity badges, and full amenities checklist. | [`src/pages/Rooms.jsx`](src/pages/Rooms.jsx) |
| **Dining (`/dining`)** | Editorial showcase for The Pavilion Restaurant, Agodi Rooftop Bar, and Private Dining Room with direct navigation to reservation inquiries. | [`src/pages/Dining.jsx`](src/pages/Dining.jsx) |
| **Facilities (`/facilities`)** | Alternating showcase sections for Outdoor Pool & Sundeck, The Agodi Spa, 24-Hour Fitness Centre, and Conference & Events Centre. | [`src/pages/Facilities.jsx`](src/pages/Facilities.jsx) |
| **Gallery (`/gallery`)** | Category-filtered photo grid (`All`, `Rooms`, `Pool and Spa`, `Dining`, `Garden`, `Events`, `Suites`) with Framer Motion layout animations and an accessible keyboard-navigable lightbox (`Escape`, `ArrowLeft`, `ArrowRight`). | [`src/pages/Gallery.jsx`](src/pages/Gallery.jsx) |
| **Contact & Reservations (`/contact`)** | Validated reservation inquiry form with live Naira estimate, demo reservation summary card, pre-filled WhatsApp Concierge & Email handoff actions, hotel directory, and embedded Agodi Gardens Google Map. | [`src/pages/Contact.jsx`](src/pages/Contact.jsx) |
| **404 Fallback (`*`)** | Branded fallback page guiding guests back to the homepage instead of rendering an empty route. | [`src/pages/NotFound.jsx`](src/pages/NotFound.jsx) |

---

## Security & Quality Model

Although this is a static frontend showcase with no backend server, authentication, or database, it enforces strict client-side hygiene and deployment controls:

- **Deployment Security Headers (`vercel.json`):** Sets `Content-Security-Policy` (`default-src 'self'`, `script-src 'self'`, `object-src 'none'`, `frame-ancestors 'self'`, scoped Google Fonts & Maps iframe origins), `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.
- **Input & Calculation Hygiene (`src/utils/booking.js`):** Rate estimates are derived strictly from the authoritative `src/data/rooms.js` catalog (`getRoomById`), guest counts are clamped to each suite's `maxGuests`, ASCII control characters are stripped before URL encoding (`sanitizeTextInput`), and external links use `rel="noopener noreferrer"`.
- **Automated Pre-Push Security Gate (`scripts/security-check.mjs`):** Scans source, public assets, tests, and config files for hardcoded secrets/keys, personal filesystem paths, unsafe DOM sinks (`dangerouslySetInnerHTML`, `innerHTML`, `eval`), unbundled `/src/assets/` paths, missing `rel="noopener noreferrer"`, missing `vercel.json` headers, and tracked `.env`/key files.

### Catalog Data Model

Static domain catalogs in `src/data/` act as the single source of truth:

- **`rooms` (`src/data/rooms.js`):** `id`, `name`, `price` (NGN integer), `size` (sqm), `bed`, `view`, `maxGuests`, `description`, `amenities[]`, `image`, `gallery[]`.
- **`gallery` (`src/data/gallery.js`):** `id`, `category`, `caption`, `url`.
- **`testimonials` (`src/data/testimonials.js`):** `name`, `role`, `rating` (1–5), `text`.

---

## Tech Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| **UI Framework** | React 19 + React Router v7 | Component architecture & SPA routing with lazy-loaded pages |
| **Build Tool** | Vite 8 | Fast HMR dev server and production bundling |
| **Styling** | Tailwind CSS v3 + PostCSS | Utility-first styling with custom emerald, champagne gold, and ivory theme tokens |
| **Animation & Media** | Framer Motion v12 + Swiper v14 | Page transitions, viewport reveals, mobile marquee, and carousels |
| **Icons & Brand** | Lucide React + Custom SVG | Crisp vector UI icons and custom crest logo (`public/logo.svg`) |
| **Quality & CI** | Oxlint + Node Test Runner + GitHub Actions | Zero-warning linting, security scan, unit/asset tests, and CI gate |

---

## Project Structure

```text
agodi/
├── .github/workflows/ci.yml      # GitHub Actions pipeline running `npm run verify`
├── .githooks/pre-push            # Local pre-push hook running `npm run verify`
├── public/
│   ├── images/                   # Hotel & suite photography served at /images/*
│   └── logo.svg                  # Vector crest logo & favicon
├── samples/
│   └── reservation-inquiry.example.json
├── scripts/
│   ├── security-check.mjs        # Automated static security & hygiene scanner
│   └── setup-hooks.mjs           # Cross-platform Git hooks installer
├── src/
│   ├── components/               # Navbar, Footer, FloatingReserveBar, WhatsAppButton, AnimatedCounter, etc.
│   ├── config/site.js            # Runtime public config with VITE_* overrides
│   ├── data/                     # rooms.js, gallery.js, testimonials.js
│   ├── pages/                    # Home, Rooms, Dining, Facilities, Gallery, Contact, NotFound
│   ├── utils/booking.js          # Date parsing, pricing estimation, validation, WhatsApp builder
│   ├── App.jsx                   # Lazy router shell
│   ├── index.css                 # Tailwind directives & typography defaults
│   └── main.jsx                  # React entry point
├── tests/
│   ├── booking.test.js           # Unit tests for calculation, clamping, sanitization & validation
│   └── data-integrity.test.js    # Integrity tests verifying catalog data and public/images/* existence
├── .env.example                  # Documented optional public environment variables
├── LICENSE                       # MIT License
├── package.json
├── tailwind.config.js
└── vercel.json                   # Security headers & SPA rewrite rules
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20` (tested on Node `22.x`)
- **npm** `>= 10`

### Installation & Local Development

1. **Clone the repository and install dependencies:**
   ```bash
   git clone https://github.com/uthmanqamarudeen/theagodi.git
   cd theagodi
   npm install
   ```
   *(Running `npm install` automatically invokes `npm run prepare` to enable `.githooks`.)*

2. **Optional environment configuration:**
   Copy `.env.example` to `.env` if you want to override public contact endpoints locally:
   ```bash
   cp .env.example .env
   ```

   | Variable | Default | Purpose |
   | --- | --- | --- |
   | `VITE_SITE_URL` | `https://theagodi.vercel.app` | Canonical public site URL |
   | `VITE_WHATSAPP_NUMBER` | `2349053344572` | Digits-only WhatsApp concierge number |
   | `VITE_RESERVATIONS_EMAIL` | `reservations@agodigrand.ng` | Reservations contact email |
   | `VITE_INFO_EMAIL` | `info@agodigrand.ng` | General inquiry email |

   > **Note:** Never place private API secrets in `VITE_*` variables, as Vite embeds them into the public client bundle.

3. **Run development server:**
   ```bash
   npm run dev
   ```

### Verification, Testing & Production Build

Run the complete local & CI verification gate:

```bash
npm run verify
```

Individual scripts:

| Command | Action |
| --- | --- |
| `npm run lint` | Runs `oxlint --deny-warnings` across the repository |
| `npm run security:check` | Runs `scripts/security-check.mjs` for secret, sink, link, and header hygiene |
| `npm test` | Executes `tests/*.test.js` using Node's built-in test runner |
| `npm run build` | Compiles optimized production bundle into `dist/` |
| `npm run preview` | Serves the production build locally for inspection |

---

## Roadmap

- [ ] **Serverless Booking Endpoint / EmailJS Integration:** Wire `/contact` to a rate-limited serverless API or EmailJS relay for automated email confirmations alongside WhatsApp Concierge.
- [ ] **Responsive Image Formats:** Convert high-resolution PNG photography in `public/images/` to WebP/AVIF `<picture>` sources for smaller payloads.
- [ ] **Interactive Room Availability Calendar:** Connect suite selection to real-time availability slots when a backend PMS integration is introduced.

---

## License & Author

Licensed under the [MIT License](LICENSE).  
Built by **Uthman Qamarudeen** &mdash; [Live Demo](https://theagodi.vercel.app/).
