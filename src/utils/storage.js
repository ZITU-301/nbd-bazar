/**
 * Thin, crash-proof wrapper around localStorage.
 * Every read/write is guarded so the app still works in private mode
 * or when storage is disabled.
 */

const PREFIX = 'nbd-bazar:'

export function readStore(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key)
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeStore(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function removeStore(key) {
  try {
    window.localStorage.removeItem(PREFIX + key)
    return true
  } catch {
    return false
  }
}

/** Storage keys used by the app, in one place. */
export const KEYS = {
  cart: 'cart',
  wishlist: 'wishlist',
  compare: 'compare',
  orders: 'orders',
  recent: 'recently-viewed',
  settings: 'settings',
  theme: 'theme',
  lang: 'lang',
}
