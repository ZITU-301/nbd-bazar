/**
 * Small formatting + class helpers used across the app.
 */

/** Join truthy class names together (tiny clsx replacement). */
export function cn(...parts) {
  return parts.filter(Boolean).join(' ')
}

/** Format a number as Bangladeshi Taka, e.g. 4850 -> "৳4,850". */
export function formatBDT(value, lang = 'en') {
  const n = Number(value) || 0
  const grouped = n.toLocaleString('en-US')
  return lang === 'bn' ? `৳${grouped}` : `৳${grouped}`
}

/** Percentage saved between an old and a current price. */
export function discountPercent(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return 0
  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

/** Human readable date, e.g. "25 Dec 2026". */
export function formatDate(value, lang = 'en') {
  const d = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ]
  const monthsBn = [
    'জানু', 'ফেব্রু', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
    'জুলাই', 'আগস্ট', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে',
  ]
  const list = lang === 'bn' ? monthsBn : months
  return `${d.getDate()} ${list[d.getMonth()]} ${d.getFullYear()}`
}

/** Deterministic order id, e.g. "NBD-8F3K2M". */
export function makeOrderId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < 6; i += 1) out += chars[Math.floor(Math.random() * chars.length)]
  return `NBD-${out}`
}

/** Simple price range label used by the shop filter. */
export function priceBracket(price) {
  if (price < 1000) return 'under-1000'
  if (price < 3000) return '1000-3000'
  if (price < 5000) return '3000-5000'
  return 'above-5000'
}

/** Clamp a number between min and max. */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}
