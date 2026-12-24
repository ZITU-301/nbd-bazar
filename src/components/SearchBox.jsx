import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from './ui/Icon'
import LazyImage from './ui/LazyImage'
import { useStore } from '../context/StoreContext'
import { useSettings } from '../context/SettingsContext'
import { cn, formatBDT } from '../utils/format'
import { productImage } from '../utils/productArt'

/**
 * SearchBox — live search with suggestions.
 * Matches product name (en + bn), category, origin and short text.
 */
export default function SearchBox({ autoFocus = false, onNavigate, className = '', variant = 'header' }) {
  const { catalog, categories } = useStore()
  const { lang, t, L } = useSettings()
  const navigate = useNavigate()

  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const boxRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus()
  }, [autoFocus])

  /* close on outside click */
  useEffect(() => {
    const onDoc = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return catalog
      .filter((p) => {
        const hay = [
          p.name,
          p.nameBn,
          p.origin,
          p.short,
          p.shortBn,
          categories.find((c) => c.id === p.category)?.name,
          categories.find((c) => c.id === p.category)?.nameBn,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
        return hay.includes(q)
      })
      .slice(0, 6)
  }, [query, catalog, categories])

  const go = (path) => {
    setOpen(false)
    setQuery('')
    onNavigate?.()
    navigate(path)
  }

  const submit = (e) => {
    e.preventDefault()
    if (results[active]) {
      go(`/product/${results[active].slug}`)
      return
    }
    if (query.trim()) go(`/shop?q=${encodeURIComponent(query.trim())}`)
  }

  const onKeyDown = (e) => {
    if (!open || !results.length) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => (a + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => (a - 1 + results.length) % results.length)
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  return (
    <div ref={boxRef} className={cn('relative w-full', className)}>
      <form onSubmit={submit} role="search" className="relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-mute">
          <Icon name="search" size={18} />
        </span>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
            setActive(0)
          }}
          onKeyDown={onKeyDown}
          placeholder={t('searchPlaceholder')}
          aria-label={t('search')}
          aria-expanded={open}
          aria-controls="search-suggestions"
          role="combobox"
          className={cn(
            'w-full rounded-full border border-cream-300 bg-cream-50 py-2.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-ink-mute focus:border-green-500 focus:ring-2 focus:ring-green-500/25 dark:border-green-700 dark:bg-green-900',
            variant === 'hero' && 'py-3.5 text-base shadow-lift',
          )}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              inputRef.current?.focus()
            }}
            aria-label={t('clear')}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-mute transition hover:bg-cream-200 dark:hover:bg-green-800"
          >
            <Icon name="close" size={15} />
          </button>
        )}
      </form>

      {/* suggestions */}
      {open && query.trim() !== '' && (
        <div
          id="search-suggestions"
          role="listbox"
          className="surface absolute left-0 right-0 top-[calc(100%+8px)] z-50 max-h-[70vh] overflow-y-auto rounded-2xl p-2 shadow-lift"
        >
          {results.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-ink-soft dark:text-green-200">
              {t('searchEmpty')}
            </p>
          ) : (
            <>
              {results.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  role="option"
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(`/product/${p.slug}`)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition',
                    i === active ? 'bg-cream-200 dark:bg-green-800' : 'hover:bg-cream-200/70 dark:hover:bg-green-800/70',
                  )}
                >
                  <LazyImage src={productImage(p, 0)} alt="" ratio="square" className="h-11 w-11 shrink-0 rounded-lg" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{L(p, 'name')}</span>
                    <span className="block text-xs text-ink-soft dark:text-green-200">{L(p, 'origin')}</span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-green-800 dark:text-green-200">
                    {formatBDT(p.price, lang)}
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => go(`/shop?q=${encodeURIComponent(query.trim())}`)}
                className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-orange-600 transition hover:bg-orange-50 dark:text-orange-400 dark:hover:bg-green-800"
              >
                {t('viewAll')}
                <Icon name="arrowRight" size={15} />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
