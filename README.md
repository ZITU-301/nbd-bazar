# NBD Bazar

A modern, mobile-first e-commerce demo for Bangladeshi shoppers — handpicked Tasar,
Tangail, Jamdani, jute craft, single-estate tea and everyday home essentials.

> **This is a front-end demo.** There is no real backend, no real payment and no
> server. Cart, wishlist, compare list, orders and settings all live in your own
> browser's `localStorage`.

---

## Overview

| | |
|---|---|
| **Live demo** | https://<your-github-username>.github.io/nbd-bazar/ |
| **Repo** | https://github.com/<your-github-username>/nbd-bazar |
| **Stack** | React 18 · Vite 5 · Tailwind CSS 3 · Framer Motion 11 · React Router 6 (HashRouter) |
| **Currency** | ৳ (Bangladeshi Taka) |
| **Languages** | English + বাংলা (toggle in the header) |
| **Theme** | Light + dark mode (follows your system, overridable) |

The whole store runs offline after the first load. The only network requests are
the Google Fonts (Poppins + Hind Siliguri) — everything else, including **all
product images**, is generated locally as SVG.

---

## Features

### Storefront
- **Sticky header** with announcement bar, live search suggestions, language
  toggle, dark-mode toggle, wishlist/compare/cart shortcuts and a category menu.
- **Home** — auto-playing hero slider, category grid, flash-sale countdown,
  Featured / New / Best-selling rails, customer reviews, "why choose us",
  newsletter sign-up and a full footer.
- **Shop** — 34 products, 6 categories, text search, price + category + rating
  filters, 5 sort modes and pagination.
- **Product** — multi-view SVG gallery with hover/tap zoom, colour + size
  variants, live stock, rating breakdown, customer reviews, related products and
  "recently viewed".
- **Cart** — slide-in drawer **and** full page, quantity stepper, remove, coupon
  `NBD10` (10% off), inside/outside-Dhaka delivery charge and a free-delivery
  progress bar (free over ৳3,000).
- **Checkout** — validated name / mobile / address / district, Cash on Delivery,
  plus bKash & Nagad **marked clearly as DEMO**. We never ask for a PIN, OTP or
  password.
- **Order success** — printable invoice, order tracking link.
- **Track order** — 5-step status timeline with estimated delivery date.
- **Wishlist**, **Compare** (up to 4 products), **About**, **Contact**, **FAQ**,
  **Privacy**, **Return Policy** and a friendly **404**.

### Demo admin
A clearly-marked, browser-only dashboard at `#/admin`:
- Sales summary (revenue, order count, average order, low stock).
- Sales-by-category bar chart.
- Manage products — add, edit and delete (writes to `localStorage`).
- Manage orders — change order status; the change flows straight into
  "Track order".
- "Reset demo data" restores the original 34-product catalogue.

### Animation
Page transitions, scroll reveal, staggered cards, hover lift, image zoom, button
feedback, fly-to-cart, cart-badge bounce, skeleton loading, toasts, an order
success animation and a scroll-to-top button. **Everything respects
`prefers-reduced-motion`.**

---

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server  → http://localhost:5173/nbd-bazar/
npm run dev

# 3. Production build  → ./dist
npm run build

# 4. Preview the production build  → http://localhost:4173/nbd-bazar/
npm run preview
```

Node 18+ is recommended.

---

## Project structure

```
nbd-bazar/
├── index.html                 # Shell + SEO meta tags + fonts
├── vite.config.js             # base: '/nbd-bazar/' for GitHub Pages
├── tailwind.config.js         # Colours, fonts, shadows, animations
├── public/
│   └── favicon.svg            # Original SVG mark
└── src/
    ├── main.jsx               # React root + provider nesting
    ├── App.jsx                # HashRouter + lazy routes
    ├── index.css              # Tailwind layers + component classes
    ├── data/
    │   ├── products.json      # 34 products + 6 categories (the "database")
    │   ├── site.js            # SITE, COMMERCE rules, payment methods
    │   └── districts.js       # 64 districts + inside/outside Dhaka zones
    ├── i18n/translations.js   # Every English + Bangla string
    ├── context/
    │   ├── SettingsContext.jsx  # theme + language, t() and L() helpers
    │   ├── ToastContext.jsx     # toast queue
    │   └── StoreContext.jsx     # catalogue, cart, wishlist, orders …
    ├── hooks/                 # useDelayedReady
    ├── utils/
    │   ├── storage.js         # crash-proof localStorage wrapper
    │   ├── format.js          # ৳ formatting, dates, order ids
    │   ├── productArt.js      # generates every product image as SVG
    │   └── flyToCart.js       # fly-to-cart animation bus
    ├── components/
    │   ├── layout/            # Header, Footer, BottomNav, Layout
    │   ├── home/              # HeroSlider, CategoryGrid, FlashSale, Reviews…
    │   ├── cart/              # CartDrawer, CartLine, CartSummary, FreeDeliveryBar
    │   └── ui/                # Icon, Modal, LazyImage, Rating, Reveal, Skeleton…
    └── pages/                 # 16 routes
```

### Routes

| Path | Page |
|---|---|
| `#/` | Home |
| `#/shop` | Shop |
| `#/product/:slug` | Product detail |
| `#/cart` | Cart |
| `#/checkout` | Checkout |
| `#/order-success/:id` | Order success + invoice |
| `#/track` | Track order |
| `#/wishlist` | Wishlist |
| `#/compare` | Compare |
| `#/about` · `#/contact` · `#/faq` · `#/privacy` · `#/returns` | Info pages |
| `#/admin` | Demo admin |
| `#/404` | Not found |

---

## Customising

### Change the products
Everything comes from [`src/data/products.json`](src/data/products.json). Add or
edit an object; the app picks it up automatically (clear `localStorage` if you
had old admin edits saved). Key fields:

```jsonc
{
  "id": "tasar-01",
  "slug": "rajshahi-tasar-saree-terracotta",   // used in the URL
  "name": "Rajshahi Tasar Saree — Terracotta Bloom",
  "nameBn": "রাজশাহী টসর শাড়ি",
  "price": 4850,
  "compareAt": 6200,                            // optional "was" price
  "stock": 14,
  "category": "tasar",                          // must match a category id
  "colors": ["Terracotta", "Indigo"],
  "sizes": ["Free Size"],
  "rating": 4.7,
  "reviewCount": 128,
  "origin": "Tantubazar, Rajshahi",
  "badge": "Best Seller",                       // optional
  "featured": true, "isNew": false, "bestSeller": true,
  "specs": { "Fabric": "Tasar silk", "Care": "Dry clean" }
}
```

### Change the colours
Edit [`tailwind.config.js`](tailwind.config.js) — the `green`, `orange` and
`cream` palettes drive the entire theme (light **and** dark). `#0A3B2A` is the
deep green used for the browser theme colour in `index.html`.

### Change the logo
`src/components/ui/Logo.jsx` and `public/favicon.svg` hold the original SVG mark.
Replace the paths in both.

### Change the store name, phone, delivery charge, coupon
[`src/data/site.js`](src/data/site.js) — `SITE` (name, phone, address, hours) and
`COMMERCE` (delivery charges, free-delivery threshold, coupon code/percent).

### Change any text
[`src/i18n/translations.js`](src/i18n/translations.js) — plain `en` / `bn` objects.

---

## Deploying to GitHub Pages

1. Push the repo to GitHub (the repo should be named **`nbd-bazar`**).
2. `vite.config.js` already sets `base: '/nbd-bazar/'`. If you rename the repo,
   change that value to match.
3. Build and publish the `dist/` folder:

   ```bash
   npm run build
   ```

   Then either push `dist/` to a `gh-pages` branch, or use GitHub's built-in
   Pages flow:

   **Settings → Pages → Build and deployment → Source: GitHub Actions**, and add
   a workflow that runs `npm ci && npm run build` and uploads `dist/` as the
   Pages artifact.

Because the app uses **HashRouter**, every deep link works on static hosting
without any 404 rewrite rules.

---

## Limitations (please read)

- **No backend.** Orders, admin edits and settings are stored only in the browser
  that created them. Clearing site data (or using another device) resets
  everything.
- **Payments are demos.** bKash and Nagad are visual only and never contacted.
  Cash on Delivery is the only "real" method, and even that is simulated.
- **Admin is not secure.** `#/admin` has no login by design — it is a demo that
  edits local data. Never put secrets in this project.
- **Images are generated SVG**, not photographs. This keeps the site
  self-contained and license-clean.
- **No automated test suite.** The build and the browser flows were verified by
  hand (see `WORK_LOG.md`).

---

## License

Released for learning and demo purposes. All artwork, text, the "NBD Bazar" name
and logo are original to this project.
