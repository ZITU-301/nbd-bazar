import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import translations from '../i18n/translations'
import { KEYS, readStore, writeStore } from '../utils/storage'

/**
 * SettingsContext — theme (light/dark) + language (en/bn) + translation helper.
 * Persisted to localStorage and applied to <html> so Tailwind's `dark:` works.
 */
const SettingsContext = createContext(null)

function detectInitialTheme() {
  const saved = readStore(KEYS.theme, null)
  if (saved === 'light' || saved === 'dark') return saved
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useState(detectInitialTheme)
  const [lang, setLang] = useState(() => readStore(KEYS.lang, 'en'))

  /* Apply theme class to <html> */
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
    writeStore(KEYS.theme, theme)
  }, [theme])

  /* Keep <html lang> in sync for screen readers + Bangla font */
  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
    writeStore(KEYS.lang, lang)
  }, [lang])

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }, [])

  const toggleLang = useCallback(() => {
    setLang((l) => (l === 'en' ? 'bn' : 'en'))
  }, [])

  /**
   * t('resultsCount', { n: 12 }) -> "12 products"
   * Falls back to English, then to the raw key.
   */
  const t = useCallback(
    (key, vars) => {
      const dict = translations[lang] || translations.en
      let str = dict[key] ?? translations.en[key] ?? key
      if (vars) {
        Object.entries(vars).forEach(([k, v]) => {
          str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v))
        })
      }
      return str
    },
    [lang],
  )

  /**
   * Pick the localised field of a data object.
   * L(product, 'name') -> product.name or product.nameBn.
   */
  const L = useCallback(
    (obj, field) => {
      if (!obj) return ''
      if (lang === 'bn') return obj[`${field}Bn`] ?? obj[field] ?? ''
      return obj[field] ?? ''
    },
    [lang],
  )

  const value = useMemo(
    () => ({ theme, lang, t, L, toggleTheme, toggleLang, setTheme, setLang }),
    [theme, lang, t, L, toggleTheme, toggleLang],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used inside <SettingsProvider>')
  return ctx
}
