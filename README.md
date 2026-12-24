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
the Google Fonts (Poppins + Hind Siliguri) — **all product photos are bundled
inside the repo** (see [Product photo credits](#product-photo-credits)) and
served from `public/images/products/`.

---

## Features

### Storefront
- **Sticky header** with announcement bar, live search suggestions, language
  toggle, dark-mode toggle, wishlist/compare/cart shortcuts, a single-line main
  menu and a **Categories** dropdown.
- **Home** — auto-playing hero slider, category grid, flash-sale countdown,
  Featured / New / Best-selling rails, customer reviews, "why choose us",
  newsletter sign-up and a full footer.
- **Shop** — 34 products, 6 categories, text search, price + category + rating
  filters, 5 sort modes and pagination.
- **Product** — multi-view photo gallery with hover/tap zoom, colour + size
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
│   ├── favicon.svg            # Original SVG mark
│   └── images/products/       # 37 optimized JPEGs (3 hero + 34 products)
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
    │   ├── productArt.js      # product photo URLs + SVG fallback art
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
  "image": "tasar-01.jpg",                      // file inside public/images/products/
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

### Change the product photos
Drop a JPEG into [`public/images/products/`](public/images/products) and point the
product's `image` field at it (e.g. `"image": "tasar-01.jpg"`). The hero slides use
`hero-craft.jpg`, `hero-tangail.jpg` and `hero-jute.jpg`. If a product has no
`image`, the app falls back to a generated SVG placeholder.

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
- **Photos are third-party.** Every product/hero photo is a freely-licensed image
  from Wikimedia Commons, bundled and credited below. The app also keeps a
  generated-SVG fallback for any product without a photo.
- **No automated test suite.** The build and the browser flows were verified by
  hand (see `WORK_LOG.md`).

---

## Product photo credits

All 37 images (3 hero slides + 34 products) are freely-licensed photos downloaded
from **Wikimedia Commons**, resized to a maximum edge of 1000 px and re-encoded as
progressive JPEG (17–202 kB each) with [`sharp`](https://sharp.pixelplumbing.com/).
They are stored in [`public/images/products/`](public/images/products).

Every listed item has a matching photo — **none are missing**. `CC0` and
`Public domain` images carry no attribution requirement; the others are credited
to the author below.

| File | Used for | Source (Wikimedia Commons) | Author | Licence |
|---|---|---|---|---|
| `hero-craft.jpg` · `tasar-01.jpg` | Hero slide 1 · Rajshahi Tasar Saree | [Tasar Sarees.jpg](https://commons.wikimedia.org/wiki/File:Tasar_Sarees.jpg) | Sailesh Patnaik | CC BY-SA 4.0 |
| `tasar-02.jpg` | Tasar Stole — Indigo | [Bandhani Dupatta (5788125979).jpg](https://commons.wikimedia.org/wiki/File:Bandhani_Dupatta_(5788125979).jpg) | goblinbox (queen of ad hoc bento) | CC BY 2.0 |
| `tasar-03.jpg` | Muga silk stole | [Muga Silk Stole.jpg](https://commons.wikimedia.org/wiki/File:Muga_Silk_Stole.jpg) | Gautam Daniel | CC BY 4.0 |
| `tasar-04.jpg` | Tasar Stole — Maroon Heritage | [Handwoven textiles … Assam … Eri silk and Muga silk.jpg](https://commons.wikimedia.org/wiki/File:Handwoven_textiles_likely_from_the_Assam_region_of_India,_featuring_a_variety_of_stoles_and_shawls_made_from_different_indigenous_silks,_such_as_Eri_silk_and_Muga_silk.jpg) | পাপৰি বৰা | CC BY 4.0 |
| `tasar-05.jpg` | Silk saree (Festive) | [Traditional Silk Sarees – Indian Silk Saree Craftsmanship.webp](https://commons.wikimedia.org/wiki/File:Traditional_Silk_Sarees_%E2%80%93_Indian_Silk_Saree_Craftsmanship.webp) | Pachaiyappasskils | CC0 |
| `tasar-06.jpg` | Men's silk kurta | [Kurta - Mens.jpg](https://commons.wikimedia.org/wiki/File:Kurta_-_Mens.jpg) | Veera.sj | CC0 |
| `hero-tangail.jpg` | Hero slide 2 | [Saree Weaving by Handloom.jpg](https://commons.wikimedia.org/wiki/File:Saree_Weaving_by_Handloom.jpg) | Pranayraj1985 | CC BY-SA 4.0 |
| `tangail-01.jpg` | Cotton saree | [Cotton Sarees - Kolkata 2003-10-30 00527.JPG](https://commons.wikimedia.org/wiki/File:Cotton_Sarees_-_Kolkata_2003-10-30_00527.JPG) | Biswarup Ganguly | CC BY 3.0 |
| `tangail-02.jpg` | Tangail weave saree | [Kasargod saree 01.jpg](https://commons.wikimedia.org/wiki/File:Kasargod_saree_01.jpg) | Ajeeshkumar4u | CC BY-SA 4.0 |
| `tangail-03.jpg` | Handloom saree | [Saree.jpg](https://commons.wikimedia.org/wiki/File:Saree.jpg) | Nitin goje 1 | CC BY-SA 4.0 |
| `tangail-04.jpg` | Embroidered dupatta | [Cotton Embroidered Dupatta.jpg](https://commons.wikimedia.org/wiki/File:Cotton_Embroidered_Dupatta.jpg) | Pratha Bopche | CC0 |
| `tangail-05.jpg` | Tangail saree (green) | [Kasargod saree 02.jpg](https://commons.wikimedia.org/wiki/File:Kasargod_saree_02.jpg) | Ajeeshkumar4u | CC BY-SA 4.0 |
| `tangail-06.jpg` | Handloom weaving | [Handloom Weaving.jpg](https://commons.wikimedia.org/wiki/File:Handloom_Weaving.jpg) | DaredevilP | CC BY-SA 4.0 |
| `jamdani-01.jpg` | Jamdani saree | [Jamdani Saree 2014.jpg](https://commons.wikimedia.org/wiki/File:Jamdani_Saree_2014.jpg) | Aashaa | CC BY-SA 3.0 |
| `jamdani-02.jpg` | Jamdani sale, Sonargaon | [Jamdani Saree Sale Sonargaon.jpg](https://commons.wikimedia.org/wiki/File:Jamdani_Saree_Sale_Sonargaon.jpg) | Armanaziz | CC BY-SA 3.0 |
| `jamdani-03.jpg` | Jamdani shop | [Jamdani Saree shop in sonargaon.jpg](https://commons.wikimedia.org/wiki/File:Jamdani_Saree_shop_in_sonargaon.jpg) | Fahad Faisal | CC BY-SA 4.0 |
| `jamdani-04.jpg` | Muslin / Jamdani | [Moslin 4.jpg](https://commons.wikimedia.org/wiki/File:Moslin_4.jpg) | Rangan Datta Wiki | CC BY-SA 4.0 |
| `jamdani-05.jpg` | Making of Jamdani | [Making of Jamdani-10.jpg](https://commons.wikimedia.org/wiki/File:Making_of_Jamdani-10.jpg) | Kamrul.vb | CC BY-SA 3.0 |
| `hero-jute.jpg` | Hero slide 3 | [UTC jute bag.jpg](https://commons.wikimedia.org/wiki/File:UTC_jute_bag.jpg) | Not yet deceased | CC BY-SA 4.0 |
| `jute-01.jpg` | Jute shopper bag | [Baghashtag-Jute-bag.jpg](https://commons.wikimedia.org/wiki/File:Baghashtag-Jute-bag.jpg) | Efkanakbiyik | CC0 |
| `jute-02.jpg` | Coir doormat | [Coir doormat.jpg](https://commons.wikimedia.org/wiki/File:Coir_doormat.jpg) | Vis M | CC BY-SA 4.0 |
| `jute-03.jpg` | Bamboo storage basket | [Bamboo basket.jpg](https://commons.wikimedia.org/wiki/File:Bamboo_basket.jpg) | Biju Lahan | CC BY-SA 4.0 |
| `jute-04.jpg` | Jute table runner | [Table runner (AM 1995.177.74-1).jpg](https://commons.wikimedia.org/wiki/File:Table_runner_(AM_1995.177.74-1).jpg) | Unknown | CC BY 4.0 |
| `jute-05.jpg` | Jute fabric | [Jute nahtlos.png](https://commons.wikimedia.org/wiki/File:Jute_nahtlos.png) | SoylentGreen | CC BY-SA 3.0 |
| `jute-06.jpg` | Macramé wall hanging | [How to make a circular macrame wall hanging (12152342596).jpg](https://commons.wikimedia.org/wiki/File:How_to_make_a_circular_macrame_wall_hanging_(12152342596).jpg) | Geneva Vanderzeil | CC BY 2.0 |
| `tea-01.jpg` | Black tea | [Darjeeling tea, Black tea.jpg](https://commons.wikimedia.org/wiki/File:Darjeeling,_India,_Darjeeling_tea,_Black_tea.jpg) | Vyacheslav Argenberg | CC BY 4.0 |
| `tea-02.jpg` | Masala chai | [Masala Chai.jpg](https://commons.wikimedia.org/wiki/File:Masala_Chai.jpg) | Ganesh Mohan T | CC BY-SA 4.0 |
| `tea-03.jpg` | Green tea leaves | [Green tea leaves and a cloudy sky 01.jpg](https://commons.wikimedia.org/wiki/File:Green_tea_leaves_and_a_cloudy_sky_01.jpg) | BalukuBrian | CC BY-SA 4.0 |
| `tea-04.jpg` | Turmeric powder | [Turmeric Powder.jpg](https://commons.wikimedia.org/wiki/File:Turmeric_Powder.jpg) | Marina Pershina | CC0 |
| `tea-05.jpg` | Dried red chilli | [Bhiwapur Chilli - Red Dried.jpg](https://commons.wikimedia.org/wiki/File:Bhiwapur_Chilli_-_Red_Dried.jpg) | Dr. Narayan Chindhuji Lambat | CC0 |
| `tea-06.jpg` | Tea bags | [Teabag with green tag.jpg](https://commons.wikimedia.org/wiki/File:Teabag_with_green_tag.jpg) | Jan Mesaros | CC0 |
| `home-01.jpg` | Clay cooking pot | [YORUBA CLAY COOKING POT.jpg](https://commons.wikimedia.org/wiki/File:YORUBA_CLAY_COOKING_POT.jpg) | Lilboi ayo | CC BY-SA 4.0 |
| `home-02.jpg` | Nakshi kantha | [Nakshi kantha (Flower motif).JPG](https://commons.wikimedia.org/wiki/File:Nakshi_kantha_(Flower_motif).JPG) | A junaid alam khan | Public domain |
| `home-03.jpg` | Bamboo tray | [Light bamboo tray.jpg](https://commons.wikimedia.org/wiki/File:Light_bamboo_tray.jpg) | Jyoti Chiring | CC BY-SA 4.0 |
| `home-04.jpg` | Brass tumbler | [Brass glass.jpg](https://commons.wikimedia.org/wiki/File:Brass_glass.jpg) | Gurnoor ghuman | CC BY-SA 4.0 |
| `home-05.jpg` | Terracotta tea cup | [Terracotta of Asharikandi (Tea Cup).jpg](https://commons.wikimedia.org/wiki/File:Terracotta_of_Asharikandi_(Tea_Cup).jpg) | হানিফ আলী | CC BY 4.0 |

> Licences: **CC0** and **Public domain** require no attribution; **CC BY** and
> **CC BY-SA** require the author + licence credit shown above. If you swap any
> photo, update this table.

---

## License

Released for learning and demo purposes. All artwork, text, the "NBD Bazar" name
and logo are original to this project.
