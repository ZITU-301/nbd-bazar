import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/ui/Icon'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import EmptyState from '../components/ui/EmptyState'
import Rating from '../components/ui/Rating'
import LazyImage from '../components/ui/LazyImage'
import { useStore } from '../context/StoreContext'
import { useSettings } from '../context/SettingsContext'
import { formatBDT, discountPercent } from '../utils/format'
import { productImage } from '../utils/productArt'
import { COMMERCE } from '../data/site'

/**
 * Compare — side-by-side spec table for up to 4 products.
 * Rows are the union of every selected product's spec keys so nothing is lost.
 */
export default function Compare() {
  const { compare, catalog, categories, toggleCompare, clearCompare, addToCart } = useStore()
  const { t, lang, L } = useSettings()

  const products = useMemo(
    () => compare.map((id) => catalog.find((p) => p.id === id)).filter(Boolean),
    [compare, catalog],
  )

  const categoryName = (product) => {
    const cat = categories.find((c) => c.id === product.category)
    return cat ? L(cat, 'name') : product.category
  }

  /* Union of all spec labels across the compared products. */
  const specKeys = useMemo(() => {
    const set = new Set()
    products.forEach((p) => Object.keys(p.specs || {}).forEach((k) => set.add(k)))
    return [...set]
  }, [products])

  if (!products.length) {
    return (
      <div className="container-x py-8 sm:py-12">
        <Breadcrumbs items={[{ label: t('home'), to: '/' }, { label: t('compareTitle') }]} />
        <EmptyState
          icon="scale"
          title={t('compareEmpty')}
          text={t('compareEmptyText')}
          actionLabel={t('shopNow')}
          actionTo="/shop"
        />
      </div>
    )
  }

  return (
    <div className="container-x py-6 sm:py-9">
      <Breadcrumbs items={[{ label: t('home'), to: '/' }, { label: t('compareTitle') }]} />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{t('compareTitle')}</h1>
          <p className="mt-1 text-sm text-ink-soft dark:text-green-200">
            {t('resultsCount', { n: products.length })} · {t('compareLimit')}
          </p>
        </div>
        <button type="button" onClick={clearCompare} className="btn-ghost !py-2 text-xs">
          <Icon name="trash" size={14} />
          {t('clear')}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-separate border-spacing-0">
          <thead>
            <tr>
              <th className="sticky left-0 z-10 w-36 bg-transparent" />
              {products.map((p) => (
                <th key={p.id} className="align-top">
                  <div className="card relative p-3">
                    <button
                      type="button"
                      onClick={() => toggleCompare(p.id)}
                      aria-label={t('remove')}
                      className="absolute right-3 top-3 z-10 grid h-7 w-7 place-items-center rounded-full border border-cream-300 bg-cream-50/90 text-ink-soft backdrop-blur transition hover:text-red-500 dark:border-green-700 dark:bg-green-900/90"
                    >
                      <Icon name="close" size={14} />
                    </button>
                    <Link to={`/product/${p.slug}`} className="block">
                      <LazyImage src={productImage(p, 1)} alt={L(p, 'name')} className="rounded-xl" />
                    </Link>
                    <Link
                      to={`/product/${p.slug}`}
                      className="mt-3 line-clamp-2 block text-sm font-semibold hover:text-orange-600"
                    >
                      {L(p, 'name')}
                    </Link>
                    <div className="mt-1.5">
                      <Rating value={p.rating} size={13} count={p.reviewCount} />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        addToCart(p, { qty: 1, color: p.colors?.[0]?.name, size: p.sizes?.[0] })
                      }
                      disabled={p.stock <= 0}
                      className="btn-primary mt-3 w-full !py-2 text-xs disabled:opacity-50"
                    >
                      <Icon name="cart" size={15} />
                      {p.stock > 0 ? t('addToCart') : t('outOfStock')}
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-sm">
            {/* price */}
            <CompareRow label={t('price')} products={products}>
              {(p) => (
                <div>
                  <span className="font-display text-base font-bold text-green-900 dark:text-green-50">
                    {formatBDT(p.price, lang)}
                  </span>
                  {discountPercent(p.price, p.oldPrice) > 0 && (
                    <span className="ml-2 text-xs text-ink-mute line-through">
                      {formatBDT(p.oldPrice, lang)}
                    </span>
                  )}
                </div>
              )}
            </CompareRow>

            <CompareRow label={t('category')} products={products}>
              {(p) => categoryName(p)}
            </CompareRow>

            <CompareRow label={t('origin')} products={products}>
              {(p) => L(p, 'origin')}
            </CompareRow>

            <CompareRow label={t('rating')} products={products}>
              {(p) => `${p.rating.toFixed(1)} / 5`}
            </CompareRow>

            <CompareRow label={t('availability')} products={products}>
              {(p) => (
                <span className={p.stock > 0 ? 'text-green-600 dark:text-green-300' : 'text-red-500'}>
                  {p.stock > 0 ? t('inStock') : t('outOfStock')}
                  {p.stock > 0 && p.stock <= COMMERCE.lowStockThreshold ? ` · ${t('onlyLeft', { n: p.stock })}` : ''}
                </span>
              )}
            </CompareRow>

            <CompareRow label={t('colorLabel')} products={products}>
              {(p) => (p.colors || []).map((c) => c.name).join(', ') || '—'}
            </CompareRow>

            <CompareRow label={t('sizeLabel')} products={products}>
              {(p) => (p.sizes || []).join(', ') || '—'}
            </CompareRow>

            {specKeys.map((key) => (
              <CompareRow key={key} label={key} products={products}>
                {(p) => p.specs?.[key] || '—'}
              </CompareRow>
            ))}
          </tbody>
        </table>
      </div>

      {products.length < COMMERCE.maxCompare && (
        <div className="mt-6 text-center">
          <Link to="/shop" className="btn-ghost">
            <Icon name="plus" size={16} />
            {t('shopNow')}
          </Link>
        </div>
      )}
    </div>
  )
}

/** One comparison row: a sticky label plus one cell per product. */
function CompareRow({ label, products, children }) {
  return (
    <tr className="border-b border-cream-200 dark:border-green-800">
      <th
        scope="row"
        className="sticky left-0 z-10 rounded-l-lg bg-cream-100 py-3 pr-4 text-left text-xs font-semibold uppercase tracking-wide text-ink-soft dark:bg-green-800 dark:text-green-200"
      >
        {label}
      </th>
      {products.map((p) => (
        <td key={p.id} className="px-3 py-3 align-top">
          {children(p)}
        </td>
      ))}
    </tr>
  )
}
