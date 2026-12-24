# WORK_LOG.md — NBD Bazar

Ei file ta **simple Banglish** e lekha — mane Bangla kotha English okkhore.
Ei project e ki ki banalam, kon file ki kore, ar kon problem hoyeche kivabe thik
korlam — shob ekhane ache.

---

## 1. Project ek nojore — ki banalam

Ekta puro e-commerce website — **NBD Bazar** — Bangladeshi kena-katar jonno.
Empty folder theke shuru kore, live korar moto obostha porjonto niye gechi.

- **16 ta page** — Home, Shop, Product, Cart, Checkout, Order Success, Track,
  Wishlist, Compare, About, Contact, FAQ, Privacy, Return Policy, Demo Admin, 404.
- **34 ta product**, **6 ta category** (Tasar & Silk, Tangail Weave, Jamdani,
  Jute & Eco, Tea & Spice, Home & Kitchen).
- Bangla + English switch, dark mode, mobile-e **bottom navigation bar**.
- Cart, wishlist, compare, order — shob `localStorage` e save hoy (kono backend
  nei).
- Puro order flow kaj kore: Product → Cart → Checkout → Order Success → Track.

---

## 2. Ami je je decision nijei nichi (apni jiggesh korben na bole)

Ei jinis gulo apni jiggesh koren nai, tai ami nijei best mone kore choose korechi:

1. **Store name "NBD Bazar"** — original, kono real dokan er naam copy kori ni.
2. **Logo** — nijer hath e SVG diye banalam (`Logo.jsx` + `favicon.svg`) —
   ekta basket thali + "NBD" mark.
3. **Rong** — deep green `#0A3B2A` (main), warm orange `#F97316` (accent),
   off-white/cream (background). Ei tin ta mile premium lagche.
4. **Font** — Poppins (English/UI) + Hind Siliguri (Bangla).
5. **Product image** — kono free photo site theke image ani ni. Nijer code diye
   **SVG image generate** korchi (`productArt.js`). Karon: license risk nei,
   internet chara load hoy, ar original dekhay.
6. **Routing** — `HashRouter` use korlam. Karon GitHub Pages e deep link e
   refresh dile normal router 404 dey, hash router dey na.
7. **State** — React Context API (Redux nai, karon choto project).
8. **Admin** — login chhara demo admin, karon apni bolechilen "Demo admin
   (clearly marked)".

---

## 3. Kon file ki kore — file by file

### Root
- **`index.html`** — HTML shell. SEO meta tag (title, description, Open Graph),
  favicon link, Google Fonts link — shob ekhane.
- **`vite.config.js`** — `base: '/nbd-bazar/'` set kora, GitHub Pages er jonno.
- **`tailwind.config.js`** — rong, font, shadow, animation — shob theme ekhane.
   Rong bodlate chaile **ei file** ta edit korben.
- **`.gitignore`** — `node_modules`, `dist`, `.env` etc. git e jabe na.
- **`package.json`** — dependency list ar script (`dev`, `build`, `preview`).

### `src/data/` — data
- **`products.json`** — **eter moddhe 34 ta product + 6 ta category**. Product
  bodlate/add korte chaile **ei file** ta edit korben. (Boost e `WORK_LOG` er
  `Customising` section dekhen.)
- **`site.js`** — dokan er naam, phone, address, delivery charge, coupon code
  (`NBD10`), free delivery limit (`৳3,000`) — shob ekhane.
- **`districts.js`** — 64 ta district + kon district "inside Dhaka" kon ta
  "outside" — delivery charge hisab korar jonno.

### `src/i18n/`
- **`translations.js`** — **shob lekha English + Bangla e ekhane**. Kono text
  bodlate chaile ei file e khujen.

### `src/context/` — state
- **`SettingsContext.jsx`** — theme (light/dark) ar language (en/bn) manage kore.
  `t('key')` diye translation ana hoy, `L(obj, 'name')` diye Bangla/English field.
- **`ToastContext.jsx`** — choto notification (toast) system.
- **`StoreContext.jsx`** — **puro dokan er mon** — catalog, cart, wishlist,
  compare, orders, coupon. Shob `localStorage` e save hoy.

### `src/utils/` — helper
- **`storage.js`** — `localStorage` er safe wrapper (private mode e o crash korbe na).
- **`format.js`** — ৳ taka format, tarikh, order id banano.
- **`productArt.js`** — **product er SVG chobi generate kore** (fake photo, nijer
  design).
- **`flyToCart.js`** — "fly to cart" animation (product cart e ure jai).

### `src/components/`
- **`layout/Header.jsx`** — upore sticky header, search, language/dark toggle, menu.
- **`layout/BottomNav.jsx`** — **mobile er niche bottom navigation bar**.
- **`layout/Footer.jsx`** — footer + newsletter form.
- **`layout/Layout.jsx`** — shob page er common structure.
- **`home/*`** — HeroSlider, CategoryGrid, FlashSale (countdown), ReviewsSection,
  WhyChooseUs.
- **`cart/*`** — CartDrawer (side drawer), CartLine, CartSummary, FreeDeliveryBar.
- **`ui/*`** — choto reusable jinish: Icon (60+ icon), Modal, LazyImage, Rating,
  Reveal (scroll animation), Skeleton (loading), Countdown, Breadcrumbs,
  ScrollToTopButton, FlyToCartLayer, ToastViewport, Logo, QuantityStepper.
- **`ProductCard.jsx` / `ProductGrid.jsx`** — product card ar grid.

### `src/pages/`
- **`Home.jsx`** — hero slider + category + flash sale + featured/new/best-selling
  + reviews + why choose us + newsletter.
- **`Shop.jsx`** — 34 product, search, filter (category/price/rating), sort,
  pagination.
- **`ProductDetail.jsx`** — gallery + zoom, variant, stock, rating, review,
  related + recently viewed, Add to Cart / Buy Now.
- **`Cart.jsx`** — cart page (drawer o ache), quantity, remove, coupon, delivery
  charge, free delivery bar.
- **`Checkout.jsx`** — form validation, Cash on Delivery, bKash/Nagad **DEMO
  ONLY** (স্পষ্ট লেখা ache).
- **`OrderSuccess.jsx`** — order confirmation + **printable invoice**.
- **`TrackOrder.jsx`** — order number diye 5-step tracking timeline.
- **`Wishlist.jsx`**, **`Compare.jsx`** (4 product porjonto compare).
- **`About.jsx`**, **`Contact.jsx`**, **`FAQ.jsx`**, **`Privacy.jsx`**,
  **`ReturnPolicy.jsx`** — info page.
- **`Admin.jsx`** — demo admin dashboard (sales summary, product manage, order
  status change).
- **`NotFound.jsx`** — sundor 404 page.

### `src/App.jsx`
- `HashRouter` + **lazy loading** — proti page alada file, tai first load fast.

---

## 4. Problem ar kivabe thik korlam

### Bug 1 — Puro app crash hocchilo ("destroy is not a function")
- **Ki hocchilo:** Product page khollei app crash, console e:
  `TypeError: n is not a function`.
- **Karon:** `StoreContext.jsx` e ami likhechilam
  `useEffect(() => writeStore('catalog', catalog), [catalog])`.
  Ekhane `writeStore` ekta `true`/`false` return kore, ar `useEffect` er return
  value ta ke React "cleanup function" bhabe pay. Boolean function na, tai crash.
- **Thik korlam:** shob `useEffect` ke `{ ... }` block body banalam, jate kichu
  return na hoy.

### Bug 2 — "Cannot update a component while rendering a different component"
- **Ki hocchilo:** Wishlist/compare e click korle React warning, ar toast
  message drop hote parlo.
- **Karon:** `toggleWishlist`/`toggleCompare` er bhitor `setWishlist((list)=>{...})`
  er **bhitor** `toast()` call korchilam. State updater function render er shomoy
  chole, ar tokhon onno component er state (toast) update kora jay na.
- **Thik korlam:** `toast()` ke updater function er **bairi** niye ashlam.

### Bug 3 — Header e text duplicate
- **Ki hocchilo:** Upore dekhacchilo `৳3,000+ Free delivery over ৳3,000` —
  number ta duibar.
- **Karon:** Badge e hardcoded `৳3,000+` chilo, tarpor translation eo "over
  ৳3,000" chilo.
- **Thik korlam:** hardcoded number ta bad diyе shudhu translated text rakhlam.

### Bug 4 (choto) — Compare page e category name missing
- **Ki hocchilo:** Compare table e category er naam thik dekhacchilo na.
- **Thik korlam:** `categories` list theke `find()` kore real category name
  ana holo.

### Bug 5 (choto) — Unused import
- `Admin.jsx` ar `Wishlist.jsx` e kichu use na kora import chilo — bad dilam.

### Choto jinish — React Router warning
- Console e `React Router Future Flag Warning` dekhacchilo. `App.jsx` e
  `future={{ v7_startTransition: true, v7_relativeSplatPath: true }}` add kore
  warning bondho korlam. Ekhon console **puro clean**.

---

## 5. Ki ki test korlam (ar result)

- **Production build:** `npm run build` — **450 modules**, kono error nei,
  built in ~2.7s.
- **16 ta route** ek ek kore browswere khullam — shob thik render hoy,
  console e kono error nei.
- **Full order flow:** Product → Add to Cart (badge `1`) → Cart (free delivery
  bar thik) → Checkout (name, phone, address, district + validation) →
  Place order → Order Success e **invoice** (order id `NBD-XXXXXX`,
  "Cash on Delivery", item table, total).
- **Demo Admin:** revenue, order count, avg order, low stock — shob thik.
  Order status `placed` → `confirmed` change korlam, Track page e seta update holo.
- **Track Order:** order number diye 5-step timeline + estimated delivery date.
- **Wishlist / Compare:** 2 ta product add kore dekhlam, duitai thik kaj kore.
- **Mobile view** (390×844): bottom navigation bar thik jaygay, hamburger menu
  drawer khule shob link dekhay.
- **Dark mode** ar **Bangla switch:** duitai thik kaj kore, `localStorage` e save
  hoy.
- **Console:** sheshe **kono error/warning nei**.

---

## 6. Je jinis gulo korte parlam na

- **Real payment** — bKash/Nagad shudhu demo (apni nijei bolechilen demo korte).
  Real payment er jonno backend + merchant account lagbe.
- **Real backend / database** — nei. Shob data browser er `localStorage` e.
  Tai onno device e gele order data thakbe na.
- **GitHub push / Pages deploy** — eta korar jonno **apnar GitHub login lagbe**,
  tai ami korte parlam na. Steps niche dewa ache.
- **Automated test suite** — nai. Browser e manually test korlam (upore dekhun).

---

## 7. GitHub e tulbo kivabe (apnar jonno)

1. https://github.com/new khulun.
2. Repository name: **`nbd-bazar`**, Public select korun, "Create repository" click.
3. Erpor terminal e ei command gulo chalan (ami diye rakhi nai, apni copy korun):

```bash
git remote add origin https://github.com/<apnar-username>/nbd-bazar.git
git branch -M main
git push -u origin main
```

4. **Live korar jonno:** repo → **Settings → Pages → Source: GitHub Actions**,
   tarpor GitHub jei workflow suggest kore (Vite) seta add korun. Base path
   (`/nbd-bazar/`) agei set kora ache.
5. Link hobe: `https://<apnar-username>.github.io/nbd-bazar/`

> ⚠️ Kokhono token/password code e likhben na. Ei project e kono secret nei.

---

## 8. Notun round — client er 5 ta fix (1920/1366/768/375px test kora hoyeche)

Client 5 ta problem dhorechilen. Shob gulo thik korlam, ar proti width e test korlam.

### Fix 1 — Header menu dui line e bhag hocchilo
- **Ki korlam:** Desktop menu te age prothom line e Home/Shop/… chilo ar second
  line e category. Ekhon main menu te **shudhu 7 ta item** — Home, Shop, Track
  Order, About, Contact, FAQ, ar **"Categories"** (dropdown). Menu ta ekta e line,
  kono text **kokhono wrap korbe na** (`whitespace-nowrap`).
- **Categories dropdown:** click korle 6 ta category + "View all products" dekhay.
  Outside click ba Escape chap dile bondho hoy.
- **File:** `layout/Header.jsx`.

### Fix 2 — Icon placeholder er jaygay real photo
- **Ki korlam:** 34 ta product + 3 ta hero slide — **shob miliye 37 ta real photo**
  boshalam. Photo gulo **Wikimedia Commons** theke free-licence e nilam, `sharp`
  diye optimize korlam (max edge 1000px, progressive JPEG, 17–202 kB).
- **Kothay ache:** `public/images/products/` folder e. `products.json` er proti
  product e `image` field add korlam (e.g. `"image": "tasar-01.jpg"`).
- **Source + licence:** **README.md** e pura 37 row er table ache
  (file, source, author, licence).
- **Missing:** kono photo missing nei — **37 tar 37 tai pai**.
- **Note:** product image khuje ber korte `Wikimedia Commons` API use korlam
  (Openverse 429 dekhachchilo, Pexels search block korechilo).

### Fix 3 — Hero slide er "From ৳" badge vul price dekhacchilo
- **Ki korlam:** Badge er price ekhon **live catalogue** theke ana hoy — slide je
  group er kotha bolche, sei group er **shobcheye kom price** dekhay. Tai copy,
  photo ar price — tin tai mile jay.
- **File:** `home/HeroSlider.jsx` (`match` predicate + `Math.min(...)`).
- **Verified:** slide 1 = `From ৳260`, slide 2 = `From ৳2,750` (text e
  "starting at ৳2,750"), slide 3 = `From ৳690`.

### Fix 4 — Admin link main menu theke footer e
- **Ki korlam:** Main menu (desktop) ar mobile drawer — dui jayga thekei `#/admin`
  bad dilam. Footer er "quick links" e **"Demo Admin"** naam diye raklam.
- **Translation key:** `demoAdmin` / `navCategories` add korlam
  (`i18n/translations.js`).
- **File:** `layout/Header.jsx`, `layout/Footer.jsx`.

### Fix 5 — Hero ektu choto + contrast beshi
- **Ki korlam:** Hero section er upore padding komalam (`pt-5 sm:pt-6`), height
  komano, background e age theke beshi solid base (`bg-cream-50 dark:bg-green-900`)
  + accent wash dilam, tai text porar moto clear ar **category grid age dekhay**.
- **File:** `home/HeroSlider.jsx`.

### Duita extra bug — test korte giye dhora porlo (thik korechi)

**Bug A — 375px e puro page paashe sarano (horizontal overflow)**
- **Ki hocchilo:** Phone width 375px e `scrollWidth 444` vs `clientWidth 375` —
  mane page paashe soro sori, horizontal scroll chilo.
- **Karon:** header er action group (logo+icons) ar fixed bottom nav.
- **Thik korlam:** `Logo` e naya `compact` prop (choto screen e tagline hide),
  header e `gap-2 sm:gap-3`, `Logo size={34}`, ar `sm` er niche lang toggle +
  wishlist icon hide (lang toggle ta mobile drawer e niye gelam).
- **Verified:** `scrollW 365 === vw 365`, `overflowX false`. Thik hoyeche.

**Bug B — product card e real photo asi na, SVG placeholder dekhachchilo**
- **Ki hocchilo:** `products.json` e `image` field thik e chilo, kintu card e
  ageo SVG art dekhacchilo.
- **Karon:** `localStorage` e **purono catalogue** save chilo (jeta `image` field
  er age lekha). Purono copy te `image` na thakay card SVG e chole jacchilo.
- **Thik korlam:** `StoreContext.jsx` e catalogue hydration theek korlam — saved
  copy ke seed er upore record-by-record merge kori: **saved edit jeetbe, kintu
  saved copy jeta missing (jemon `image`) seta seed theke asbe**.
- **Verified:** home page e 22 ta product img real photo (`tasar-01.jpg` …).

### Ei round e ki ki test korlam

- **4 ta width:** 1920, 1366, 768, 375 — shob gulo te menu ek line
  (`wraps: false`, `distinctRows: 1`), kono text wrap nei, page e horizontal
  scroll nei.
- **Category dropdown:** 6 ta category + "View all products" thik.
- **Hero badge:** upore dekhun — price shob mile.
- **Footer:** "Demo Admin" → `#/admin` kaj kore; main menu te admin nei.
- **Real photo:** home grid + product detail — shob photo load hoy.
- **Dark mode + Bangla:** dutai thik (nav Bangla te o ek line).
- **Console:** kono error/warning nei. `npm run build` — **exit 0**.

### Ei round e je jinis ta korte parlam na

- **GitHub push** — apnar GitHub login lagbe, tai ami push korte parlam na.
  Commit ami kore rakhi, push er steps upore (section 7) dewa ache.
