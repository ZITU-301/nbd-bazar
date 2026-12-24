import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../components/ui/Icon'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import ProductGrid from '../components/ProductGrid'
import { ProductGridSkeleton } from '../components/ui/Skeleton'
import EmptyState from '../components/ui/EmptyState'
import { useStore } from '../context/StoreContext'
import { useSettings } from '../context/SettingsContext'
import { cn, priceBracket } from '../utils/format'

const PER_PAGE = 12

const PRICE_OPTIONS = [
  { id: 'under-1000', key: 'under1000' },
  { id: '1000-3000', key: 'range1000to3000' },
  { id: '3000-5000', key: 'range3000to5000' },
  { id: 'above-5000', key: 'above5000' },
]

const SORTS = [
  { id: 'featured', key: 'sortFeatured' },
  { id: 'new', key: 'sortNew' },
  { id: 'price-asc', key: 'sortPriceLow' },
  { id: 'price-desc', key: 'sortPriceHigh' },
  { id: 'rating', key: 'sortRating' },
]

export default function Shop() {
  const { catalog, categories } = useStore()
  const { t, lang } = useSettings()
  const [params, setParams] = useSearchParams()

  const query = params.get('q') || ''
  const activeCats = useMemo(() => {
    const raw = params.get('category')
    return raw ? raw.split(',').filter(Boolean) : []
  }, [params])
  const activePrices = useMemo(() => {
    const raw = params.get('price')
    return raw ? raw.split(',').filter(Boolean) : []
  }, [params])
  const minRating = Number(params.get('rating') || 0)
  const inStockOnly = params.get('stock') === '1'
  const sort = params.get('sort') || 'featured'
  const page = Math.max(1, Number(params.get('page') || 1))

  const [filtersOpen, setFiltersOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  /* brief skeleton whenever the filters actually change */
  const signature = `${query}|${activeCats.join()}|${activePrices.join()}|${minRating}|${inStockOnly}|${sort}|${page}`
  useEffect(() => {
    setLoading(true)
    const id = setTimeout(() => setLoading(false), 260)
    return () => clearTimeout(id)
  }, [signature])

  const update = (patch, resetPage = true) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => {
      if (v === null || v === '' || (Array.isArray(v) && !v.length)) next.delete(k)
      else next.set(k, Array.isArray(v) ? v.join(',') : String(v))
    })
    if (resetPage) next.delete('page')
    setParams(next, { replace: true })
  }

  const toggleInList = (key, value, list) => {
    const next = list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
    update({ [key]: next })
  }

  /* ------------------------------- filtering ------------------------------- */
  const filtered = useMemo(() => {
    let list = [...catalog]

    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter((p) =>
        [p.name, p.nameBn, p.origin, p.short, p.shortBn].filter(Boolean).join(' ').toLowerCase().includes(q),
      )
    }
    if (activeCats.length) list = list.filter((p) => activeCats.includes(p.category))
    if (activePrices.length) list = list.filter((p) => activePrices.includes(priceBracket(p.price)))
    if (minRating) list = list.filter((p) => p.rating >= minRating)
    if (inStockOnly) list = list.filter((p) => p.stock > 0)

    switch (sort) {
      case 'new':
        list.sort((a, b) => Number(b.tags?.includes('new')) - Number(a.tags?.includes('new')))
        break
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating)
        break
      default:
        list.sort((a, b) => Number(b.tags?.includes('featured')) - Number(a.tags?.includes('featured')))
    }
    return list
  }, [catalog, query, activeCats, activePrices, minRating, inStockOnly, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const safePage = Math.min(page, totalPages)
  const visible = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE)

  const hasFilters = Boolean(query || activeCats.length || activePrices.length || minRating || inStockOnly)

  const resetAll = () => setParams(new URLSearchParams(sort !== 'featured' ? { sort } : {}), { replace: true })

  /* ------------------------------ filter panel ----------------------------- */
  const FilterPanel = (
    <div className="space-y-6">
      {/* search inside shop */}
      <FilterGroup title={t('search')}>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-mute">
            <Icon name="search" size={16} />
          </span>
          <input
            value={query}
            onChange={(e) => update({ q: e.target.value })}
            placeholder={t('searchPlaceholder')}
            aria-label={t('search')}
            className="input pl-9"
          />
        </div>
      </FilterGroup>

      <FilterGroup title={t('category')}>
        <ul className="space-y-1.5">
          {categories.map((c) => {
            const count = catalog.filter((p) => p.category === c.id).length
            const checked = activeCats.includes(c.id)
            return (
              <li key={c.id}>
                <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition hover:bg-cream-200/70 dark:hover:bg-green-800/70">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleInList('category', c.id, activeCats)}
                    className="h-4 w-4 rounded border-cream-300 accent-green-700 dark:border-green-600"
                  />
                  <span className="flex-1">{lang === 'bn' ? c.nameBn : c.name}</span>
                  <span className="text-xs text-ink-mute">{count}</span>
                </label>
              </li>
            )
          })}
        </ul>
      </FilterGroup>

      <FilterGroup title={t('price')}>
        <ul className="space-y-1.5">
          {PRICE_OPTIONS.map((p) => (
            <li key={p.id}>
              <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition hover:bg-cream-200/70 dark:hover:bg-green-800/70">
                <input
                  type="checkbox"
                  checked={activePrices.includes(p.id)}
                  onChange={() => toggleInList('price', p.id, activePrices)}
                  className="h-4 w-4 rounded border-cream-300 accent-green-700 dark:border-green-600"
                />
                <span className="flex-1">{t(p.key)}</span>
              </label>
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup title={t('rating')}>
        <div className="flex flex-wrap gap-2">
          {[4.5, 4, 3.5].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => update({ rating: minRating === r ? null : r })}
              className={cn(
                'chip border transition',
                minRating === r
                  ? 'border-orange-500 bg-orange-500 text-white'
                  : 'border-cream-300 bg-cream-50 text-ink-soft hover:border-orange-400 dark:border-green-700 dark:bg-green-900 dark:text-green-200',
              )}
            >
              <Icon name="star" size={12} style={{ fill: 'currentColor' }} />
              {r} {t('andUp')}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title={t('availability')}>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => update({ stock: e.target.checked ? '1' : null })}
            className="h-4 w-4 rounded border-cream-300 accent-green-700 dark:border-green-600"
          />
          {t('inStockOnly')}
        </label>
      </FilterGroup>

      {hasFilters && (
        <button type="button" onClick={resetAll} className="btn-ghost w-full">
          <Icon name="refresh" size={15} />
          {t('resetFilters')}
        </button>
      )}
    </div>
  )

  return (
    <div className="container-x py-6 sm:py-9">
      <Breadcrumbs items={[{ label: t('home'), to: '/' }, { label: t('shop') }]} />

      <header className="mb-6">
        <h1 className="text-2xl font-bold sm:text-3xl">{t('shopTitle')}</h1>
        <p className="mt-1 text-sm text-ink-soft dark:text-green-200">{t('shopSub')}</p>
      </header>

      {/* active filter chips */}
      {hasFilters && (
        <div className="mb-5 flex flex-wrap items-center gap-2">
          {query && (
            <Chip label={`“${query}”`} onRemove={() => update({ q: null })} />
          )}
          {activeCats.map((c) => {
            const cat = categories.find((x) => x.id === c)
            return (
              <Chip key={c} label={lang === 'bn' ? cat?.nameBn : cat?.name} onRemove={() => toggleInList('category', c, activeCats)} />
            )
          })}
          {activePrices.map((p) => (
            <Chip key={p} label={t(PRICE_OPTIONS.find((x) => x.id === p)?.key)} onRemove={() => toggleInList('price', p, activePrices)} />
          ))}
          {minRating > 0 && <Chip label={`${minRating}★ ${t('andUp')}`} onRemove={() => update({ rating: null })} />}
          {inStockOnly && <Chip label={t('inStockOnly')} onRemove={() => update({ stock: null })} />}
        </div>
      )}

      <div className="flex gap-7">
        {/* desktop sidebar */}
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="card sticky top-32 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide">
              <Icon name="filter" size={16} className="text-orange-500" />
              {t('filters')}
            </h2>
            {FilterPanel}
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          {/* toolbar */}
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="btn-ghost lg:hidden"
            >
              <Icon name="filter" size={16} />
              {t('filters')}
              {hasFilters && <span className="chip-accent ml-1 !px-2 !py-0">•</span>}
            </button>

            <p className="text-sm text-ink-soft dark:text-green-200">
              {t('resultsCount', { n: filtered.length })}
            </p>

            <label className="ml-auto flex items-center gap-2 text-sm">
              <span className="hidden text-ink-soft dark:text-green-200 sm:block">{t('sortBy')}</span>
              <span className="relative">
                <select
                  value={sort}
                  onChange={(e) => update({ sort: e.target.value })}
                  className="input cursor-pointer appearance-none py-2 pl-3 pr-9 text-sm"
                  aria-label={t('sortBy')}
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {t(s.key)}
                    </option>
                  ))}
                </select>
                <Icon name="chevronDown" size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-mute" />
              </span>
            </label>
          </div>

          {/* results */}
          {loading ? (
            <ProductGridSkeleton count={6} />
          ) : filtered.length === 0 ? (
            <EmptyState
              icon="search"
              title={t('noResults')}
              text={t('searchEmpty')}
              actionLabel={t('resetFilters')}
              onAction={resetAll}
            />
          ) : (
            <>
              <ProductGrid products={visible} />
              {totalPages > 1 && (
                <nav className="mt-9 flex items-center justify-center gap-1.5" aria-label="Pagination">
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => update({ page: safePage - 1 }, false)}
                    className="btn-ghost !px-3 disabled:opacity-40"
                    aria-label={t('previous')}
                  >
                    <Icon name="chevronLeft" size={16} />
                  </button>
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => update({ page: i + 1 }, false)}
                      aria-current={safePage === i + 1 ? 'page' : undefined}
                      className={cn(
                        'grid h-10 w-10 place-items-center rounded-full text-sm font-semibold transition',
                        safePage === i + 1
                          ? 'bg-green-800 text-cream-50 dark:bg-green-400 dark:text-green-950'
                          : 'border border-cream-300 bg-cream-50 hover:bg-cream-200 dark:border-green-700 dark:bg-green-900 dark:hover:bg-green-800',
                      )}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => update({ page: safePage + 1 }, false)}
                    className="btn-ghost !px-3 disabled:opacity-40"
                    aria-label={t('next')}
                  >
                    <Icon name="chevronRight" size={16} />
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </div>

      {/* mobile filter drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <div className="fixed inset-0 z-[80] lg:hidden">
            <motion.div
              className="absolute inset-0 bg-green-950/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFiltersOpen(false)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-3xl bg-cream-50 p-5 pb-8 dark:bg-green-900"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="flex items-center gap-2 font-semibold">
                  <Icon name="filter" size={17} className="text-orange-500" />
                  {t('filters')}
                </h2>
                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  aria-label={t('close')}
                  className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-cream-200 dark:hover:bg-green-800"
                >
                  <Icon name="close" size={18} />
                </button>
              </div>
              {FilterPanel}
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="btn-accent mt-6 w-full"
              >
                {t('resultsCount', { n: filtered.length })}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FilterGroup({ title, children }) {
  return (
    <div>
      <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wide text-ink-soft dark:text-green-200">
        {title}
      </h3>
      {children}
    </div>
  )
}

function Chip({ label, onRemove }) {
  if (!label) return null
  return (
    <button
      type="button"
      onClick={onRemove}
      className="chip-green group gap-1.5 pr-2 transition hover:bg-orange-100 hover:text-orange-700 dark:hover:bg-orange-900/40"
    >
      {label}
      <Icon name="close" size={12} />
    </button>
  )
}
