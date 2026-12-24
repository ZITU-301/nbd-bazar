/**
 * Product imagery helpers.
 *
 * Products carry a real, free-licence photo (`"image": "<id>.jpg"`, kept in
 * `public/images/products/`). This module resolves those photos and also keeps
 * the original generated-SVG artwork as a lightweight fallback for any product
 * or category that has no photo of its own.
 */

import catalog from '../data/products.json'

/** Products that have a real photo, used to build same-category galleries. */
const CATALOG = (catalog.products || []).filter((p) => p?.id && p?.image)

/* ----------------------------- colour helpers ----------------------------- */

function clampByte(n) {
  return Math.max(0, Math.min(255, Math.round(n)))
}

function hexToRgb(hex) {
  let h = (hex || '#0E5238').replace('#', '')
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  const int = parseInt(h, 16)
  return { r: (int >> 16) & 255, g: (int >> 8) & 255, b: int & 255 }
}

/** Mix a hex colour toward white by `amount` (0..1). */
function tint(hex, amount) {
  const { r, g, b } = hexToRgb(hex)
  const m = (c) => clampByte(c + (255 - c) * amount)
  return `rgb(${m(r)}, ${m(g)}, ${m(b)})`
}

/** Mix a hex colour toward black by `amount` (0..1). */
function shade(hex, amount) {
  const { r, g, b } = hexToRgb(hex)
  const m = (c) => clampByte(c * (1 - amount))
  return `rgb(${m(r)}, ${m(g)}, ${m(b)})`
}

/** Stable small hash so the same product always renders the same art. */
function hash(str) {
  let h = 0
  for (let i = 0; i < String(str).length; i += 1) {
    h = (h << 5) - h + String(str).charCodeAt(i)
    h |= 0
  }
  return Math.abs(h)
}

/* ------------------------------ category icons ----------------------------- */

/** Line-art icons drawn inside a 0 0 220 220 box, centred at (110,110). */
const ICONS = {
  // Draped saree: a hanging cloth with a pleat fan
  saree: `
    <path d="M78 58h64l10 104H68L78 58Z" fill="none" stroke-width="6" stroke-linejoin="round"/>
    <path d="M88 70c10 16 8 30-2 46" fill="none" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
    <path d="M110 70c2 18 2 34 0 52" fill="none" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
    <path d="M132 70c-10 16-8 30 2 46" fill="none" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
    <path d="M78 58c8-12 56-12 64 0" fill="none" stroke-width="6" stroke-linecap="round"/>
    <path d="M68 162h84" fill="none" stroke-width="6" stroke-linecap="round"/>
  `,
  // Jute tote bag with handles
  bag: `
    <path d="M62 84h96l-8 78a8 8 0 0 1-8 7H78a8 8 0 0 1-8-7l-8-78Z" fill="none" stroke-width="6" stroke-linejoin="round"/>
    <path d="M88 84V66a22 22 0 0 1 44 0v18" fill="none" stroke-width="6" stroke-linecap="round"/>
    <path d="M76 110h68" fill="none" stroke-width="4" stroke-linecap="round" opacity="0.55"/>
    <path d="M84 130h52" fill="none" stroke-width="4" stroke-linecap="round" opacity="0.35"/>
  `,
  // Tea cup with saucer and steam
  cup: `
    <path d="M64 92h76v34a34 34 0 0 1-34 34h-8a34 34 0 0 1-34-34V92Z" fill="none" stroke-width="6" stroke-linejoin="round"/>
    <path d="M140 100h12a16 16 0 0 1 0 32h-12" fill="none" stroke-width="6" stroke-linecap="round"/>
    <path d="M56 168h92" fill="none" stroke-width="6" stroke-linecap="round"/>
    <path d="M92 74c-8-10 8-16 0-26" fill="none" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
    <path d="M116 74c-8-10 8-16 0-26" fill="none" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
  `,
  // Clay handi / cooking pot with lid
  pot: `
    <path d="M62 108h96v18a40 40 0 0 1-40 40h-16a40 40 0 0 1-40-40v-18Z" fill="none" stroke-width="6" stroke-linejoin="round"/>
    <path d="M54 108h112" fill="none" stroke-width="6" stroke-linecap="round"/>
    <path d="M78 108c0-16 14-28 32-28s32 12 32 28" fill="none" stroke-width="6" stroke-linecap="round"/>
    <path d="M110 80V66" fill="none" stroke-width="6" stroke-linecap="round"/>
    <circle cx="110" cy="62" r="6" fill="none" stroke-width="5"/>
    <path d="M48 128c-6 4-6 14 0 18" fill="none" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
    <path d="M172 128c6 4 6 14 0 18" fill="none" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
  `,
}

/**
 * Build an SVG document string for a product.
 * `variant` (0..3) is used by the product gallery to show alternate angles.
 */
export function productArtSvg(product, variant = 0, size = 800) {
  const accent = product?.accent || '#0E5238'
  const icon = ICONS[product?.category] || ICONS.bag
  const seed = hash(`${product?.id || 'x'}-${variant}`)
  const rot = ((seed % 7) - 3) * 1.6

  // Alternate layouts so gallery thumbs feel like different shots.
  const layouts = [
    { cx: 560, cy: 250, r: 250, bandY: 620 },
    { cx: 250, cy: 300, r: 210, bandY: 560 },
    { cx: 640, cy: 560, r: 240, bandY: 300 },
    { cx: 200, cy: 520, r: 220, bandY: 660 },
  ]
  const L = layouts[variant % layouts.length]

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${tint(accent, 0.86)}"/>
      <stop offset="1" stop-color="#FDFBF7"/>
    </linearGradient>
    <radialGradient id="orb" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${accent}" stop-opacity="0.32"/>
      <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="34" height="34" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="2.4" fill="${shade(accent, 0.15)}" fill-opacity="0.14"/>
    </pattern>
  </defs>

  <rect width="${size}" height="${size}" fill="url(#bg)"/>
  <rect width="${size}" height="${size}" fill="url(#dots)"/>
  <circle cx="${L.cx}" cy="${L.cy}" r="${L.r}" fill="url(#orb)"/>

  <!-- decorative market-band at the bottom -->
  <path d="M0 ${L.bandY} C ${size * 0.25} ${L.bandY - 46}, ${size * 0.6} ${L.bandY + 40}, ${size} ${L.bandY - 20} L ${size} ${size} L 0 ${size} Z"
        fill="${accent}" fill-opacity="0.1"/>

  <!-- soft frame -->
  <rect x="26" y="26" width="${size - 52}" height="${size - 52}" rx="44"
        fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="3"/>

  <!-- product icon -->
  <g transform="translate(${(size - 560) / 2}, ${(size - 560) / 2}) scale(2.545) rotate(${rot} 110 110)"
     stroke="${shade(accent, 0.28)}" stroke-width="6" fill="none">
    ${icon}
  </g>

  <!-- corner accent -->
  <circle cx="${size - 96}" cy="${size - 96}" r="16" fill="${accent}" fill-opacity="0.55"/>
</svg>`
}

/** Encode an SVG string as a data URI usable in <img src>. */
export function svgToDataUri(svg) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

/**
 * Resolve a file kept in `public/images/products/` to a URL.
 * `import.meta.env.BASE_URL` keeps the path working under GitHub Pages
 * (`/nbd-bazar/`) as well as on `npm run dev` (`/`).
 */
export function photoUrl(file) {
  if (!file) return ''
  return `${import.meta.env.BASE_URL}images/products/${file}`
}

/** Convenience: product art as a ready-to-use <img> src (photo, else SVG). */
export function productImage(product, variant = 0) {
  if (product?.image) return photoUrl(product.image)
  return svgToDataUri(productArtSvg(product, variant))
}

/**
 * The four shots used by the product detail gallery.
 * Products with a real photo get their own shot plus three more from the
 * same category; everything else falls back to the generated SVG variants.
 */
export function productGallery(product) {
  if (!product?.image) return [0, 1, 2, 3].map((v) => productImage(product, v))

  const siblings = CATALOG.filter(
    (p) => p.id !== product.id && p.category === product.category && p.image,
  )
    .slice(0, 3)
    .map((p) => p.image)

  return [product.image, ...siblings].map(photoUrl)
}
