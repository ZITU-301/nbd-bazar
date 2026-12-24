import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from '../components/ui/Icon'
import Rating from '../components/ui/Rating'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import LazyImage from '../components/ui/LazyImage'
import QuantityStepper from '../components/ui/QuantityStepper'
import SectionHeading from '../components/ui/SectionHeading'
import ProductGrid from '../components/ProductGrid'
import Modal from '../components/ui/Modal'
import EmptyState from '../components/ui/EmptyState'
import { ProductGridSkeleton } from '../components/ui/Skeleton'
import { useStore } from '../context/StoreContext'
import { useSettings } from '../context/SettingsContext'
import { useToast } from '../context/ToastContext'
import { cn, discountPercent, formatBDT } from '../utils/format'
import { productGallery, productImage } from '../utils/productArt'
import seedData from '../data/products.json'
import useDelayedReady from '../hooks/useDelayedReady'

export default function ProductDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { t, lang, L } = useSettings()
  const { toast } = useToast()
  const {
    bySlug,
    catalog,
    categories,
    addToCart,
    wishlist,
    toggleWishlist,
    compare,
    toggleCompare,
    addRecent,
    recent,
    setCartOpen,
  } = useStore()

  const product = bySlug(slug)
  const ready = useDelayedReady(300)

  const [color, setColor] = useState(null)
  const [size, setSize] = useState(null)
  const [qty, setQty] = useState(1)
  const [activeShot, setActiveShot] = useState(0)
  const [tab, setTab] = useState('description')
  const [zoomOpen, setZoomOpen] = useState(false)
  const [reviews, setReviews] = useState([])
  const [reviewForm, setReviewForm] = useState({ name: '', text: '', rating: 5 })
  const zoomRef = useRef(null)

  /* reset state when the product changes */
  useEffect(() => {
    if (!product) return
    setColor(product.colors?.[0]?.name ?? null)
    setSize(product.sizes?.[0] ?? null)
    setQty(1)
    setActiveShot(0)
    setTab('description')
    addRecent(product.id)
  }, [product?.id])

  /* Esc closes the zoom overlay */
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setZoomOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const gallery = useMemo(() => (product ? productGallery(product) : []), [product])

  const related = useMemo(
    () => (product ? catalog.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4) : []),
    [product, catalog],
  )

  const recentlyViewed = useMemo(
    () =>
      recent
        .filter((id) => id !== product?.id)
        .map((id) => catalog.find((p) => p.id === id))
        .filter(Boolean)
        .slice(0, 4),
    [recent, catalog, product?.id],
  )

  /* reviews for this product + the shared demo reviews */
  const productReviews = useMemo(() => {
    const fromSeed = seedData.reviews.filter((r) => r.product === product?.id)
    return [...reviews, ...fromSeed]
  }, [reviews, product?.id])

  if (!product) {
    return (
      <div className="container-x py-16">
        <EmptyState
          icon="alert"
          title={t('notFoundTitle')}
          text={t('notFoundText')}
          actionLabel={t('backHome')}
          actionTo="/"
        />
      </div>
    )
  }

  const category = categories.find((c) => c.id === product.category)
  const off = discountPercent(product.price, product.oldPrice)
  const soldOut = product.stock <= 0
  const lowStock = !soldOut && product.stock <= 8
  const wished = wishlist.includes(product.id)
  const compared = compare.includes(product.id)

  const handleAdd = (e) => {
    addToCart(product, { qty, color, size, event: e })
  }

  const handleBuyNow = () => {
    addToCart(product, { qty, color, size, silent: true })
    setCartOpen(false)
    navigate('/checkout')
  }

  const handleShare = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: L(product, 'name'), url })
      else {
        await navigator.clipboard.writeText(url)
        toast(t('linkCopied'), { type: 'success' })
      }
    } catch {
      /* user cancelled — nothing to do */
    }
  }

  const submitReview = (e) => {
    e.preventDefault()
    if (!reviewForm.name.trim() || !reviewForm.text.trim()) return
    setReviews((list) => [
      {
        id: `local-${Date.now()}`,
        name: reviewForm.name,
        nameBn: reviewForm.name,
        city: lang === 'bn' ? 'আপনার এলাকা' : 'Your area',
        rating: reviewForm.rating,
        text: reviewForm.text,
        textBn: reviewForm.text,
        local: true,
      },
      ...list,
    ])
    setReviewForm({ name: '', text: '', rating: 5 })
    toast(t('reviewThanks'), { type: 'success' })
  }

  const handleZoomMove = (e) => {
    const el = zoomRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    el.style.setProperty('--zx', `${x}%`)
    el.style.setProperty('--zy', `${y}%`)
  }

  const ratingBuckets = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: productReviews.filter((r) => Math.round(r.rating) === star).length,
  }))

  return (
    <div className="container-x py-6 sm:py-9">
      <Breadcrumbs
        items={[
          { label: t('home'), to: '/' },
          { label: t('shop'), to: '/shop' },
          category ? { label: lang === 'bn' ? category.nameBn : category.name, to: `/shop?category=${category.id}` } : null,
          { label: L(product, 'name') },
        ].filter(Boolean)}
      />

      {!ready ? (
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="skeleton aspect-square rounded-3xl" />
          <div className="space-y-4">
            <div className="skeleton h-6 w-2/3 rounded-lg" />
            <div className="skeleton h-4 w-1/3 rounded-lg" />
            <div className="skeleton h-10 w-1/2 rounded-lg" />
            <div className="skeleton h-24 w-full rounded-2xl" />
            <div className="skeleton h-12 w-full rounded-full" />
          </div>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          {/* ------------------------------ gallery ------------------------------ */}
          <div>
            <div
              ref={zoomRef}
              className="group relative overflow-hidden rounded-3xl border border-cream-300 bg-cream-100 dark:border-green-800 dark:bg-green-900"
            >
              <img
                src={gallery[activeShot]}
                alt={`${L(product, 'name')} — view ${activeShot + 1}`}
                className="w-full cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.8]"
                style={{ transformOrigin: 'var(--zx, 50%) var(--zy, 50%)' }}
                onMouseMove={handleZoomMove}
                onClick={() => setZoomOpen(true)}
              />

              {off > 0 && (
                <span className="chip absolute left-4 top-4 bg-orange-500 text-white shadow-soft">-{off}% {t('off')}</span>
              )}
              <span className="absolute bottom-4 left-4 chip bg-green-950/70 text-cream-50 backdrop-blur">
                <Icon name="zoomIn" size={13} />
                {t('zoomHint')}
              </span>
            </div>

            {/* thumbnails */}
            <div className="mt-3 grid grid-cols-4 gap-3">
              {gallery.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveShot(i)}
                  aria-label={`View ${i + 1}`}
                  aria-current={activeShot === i}
                  className={cn(
                    'overflow-hidden rounded-2xl border-2 transition',
                    activeShot === i
                      ? 'border-orange-500'
                      : 'border-cream-300 opacity-70 hover:opacity-100 dark:border-green-700',
                  )}
                >
                  <LazyImage src={src} alt="" ratio="square" />
                </button>
              ))}
            </div>
          </div>

          {/* ------------------------------- info -------------------------------- */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {category && (
                <Link to={`/shop?category=${category.id}`} className="chip-green transition hover:bg-orange-100">
                  {lang === 'bn' ? category.nameBn : category.name}
                </Link>
              )}
              {product.badge && <span className="chip-accent">{product.badge}</span>}
              <button
                type="button"
                onClick={handleShare}
                className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-ink-soft transition hover:text-orange-600 dark:text-green-200"
              >
                <Icon name="share" size={15} />
                {t('share')}
              </button>
            </div>

            <h1 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">{L(product, 'name')}</h1>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Rating value={product.rating} size={16} count={product.reviewCount} />
              <span className="flex items-center gap-1.5 text-xs text-ink-soft dark:text-green-200">
                <Icon name="pin" size={13} className="text-orange-500" />
                {L(product, 'origin')}
              </span>
              <span
                className={cn(
                  'chip',
                  soldOut
                    ? 'bg-ink text-cream-50'
                    : lowStock
                      ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-200'
                      : 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100',
                )}
              >
                <Icon name={soldOut ? 'close' : 'check'} size={12} />
                {soldOut ? t('outOfStock') : lowStock ? t('onlyLeft', { n: product.stock }) : t('inStock')}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-soft dark:text-green-200">
              {L(product, 'short')}
            </p>

            {/* price */}
            <div className="mt-5 flex flex-wrap items-end gap-3 rounded-2xl border border-cream-300 bg-cream-100/60 p-4 dark:border-green-700 dark:bg-green-800/40">
              <span className="font-display text-3xl font-extrabold text-green-900 dark:text-green-50">
                {formatBDT(product.price, lang)}
              </span>
              {product.oldPrice && (
                <>
                  <span className="text-base text-ink-mute line-through">{formatBDT(product.oldPrice, lang)}</span>
                  <span className="chip-accent">
                    {t('save')} {formatBDT(product.oldPrice - product.price, lang)}
                  </span>
                </>
              )}
            </div>

            {/* variants */}
            {product.colors?.length > 0 && (
              <div className="mt-5">
                <p className="label">
                  {t('colorLabel')}: <span className="text-ink dark:text-green-50">{color}</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setColor(c.name)}
                      aria-label={c.name}
                      aria-pressed={color === c.name}
                      title={lang === 'bn' ? c.nameBn : c.name}
                      className={cn(
                        'grid h-9 w-9 place-items-center rounded-full border-2 transition',
                        color === c.name
                          ? 'border-orange-500 ring-2 ring-orange-500/30'
                          : 'border-cream-300 hover:border-green-500 dark:border-green-600',
                      )}
                    >
                      <span className="h-6 w-6 rounded-full" style={{ background: c.hex }} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.sizes?.length > 0 && (
              <div className="mt-5">
                <p className="label">{t('sizeLabel')}</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      aria-pressed={size === s}
                      className={cn(
                        'rounded-xl border px-3.5 py-2 text-sm font-semibold transition',
                        size === s
                          ? 'border-green-700 bg-green-800 text-cream-50 dark:border-green-400 dark:bg-green-400 dark:text-green-950'
                          : 'border-cream-300 bg-cream-50 hover:border-green-500 dark:border-green-700 dark:bg-green-900',
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <QuantityStepper value={qty} max={Math.max(1, product.stock)} onChange={setQty} />
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                disabled={soldOut}
                onClick={handleAdd}
                className="btn-primary flex-1 min-w-[140px]"
              >
                <Icon name="cart" size={18} />
                {t('addToCart')}
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                disabled={soldOut}
                onClick={handleBuyNow}
                className="btn-accent flex-1 min-w-[140px]"
              >
                <Icon name="sparkles" size={18} />
                {t('buyNow')}
              </motion.button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={cn('btn-ghost', wished && 'text-orange-600 dark:text-orange-400')}
              >
                <Icon name="heart" size={16} style={wished ? { fill: 'currentColor' } : undefined} />
                {wished ? t('inWishlist') : t('addToWishlist')}
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                className={cn('btn-ghost', compared && 'text-green-600 dark:text-green-300')}
              >
                <Icon name="scale" size={16} />
                {compared ? t('inCompare') : t('addToCompare')}
              </button>
            </div>

            {/* shipping notes */}
            <ul className="mt-6 space-y-2.5 rounded-2xl border border-dashed border-cream-300 p-4 text-sm dark:border-green-700">
              <li className="flex items-center gap-2.5">
                <Icon name="truck" size={17} className="text-orange-500" />
                {t('why4Title')} — {t('deliveryNote')}
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="shield" size={17} className="text-orange-500" />
                {t('why1Title')}
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="refresh" size={17} className="text-orange-500" />
                {t('why2Title')}
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* ------------------------------- tabs -------------------------------- */}
      <section className="mt-12">
        <div className="flex gap-1 overflow-x-auto border-b border-cream-300 dark:border-green-800" role="tablist">
          {[
            { id: 'description', label: t('description') },
            { id: 'specs', label: t('specifications') },
            { id: 'reviews', label: `${t('customerReviews')} (${productReviews.length})` },
          ].map((tb) => (
            <button
              key={tb.id}
              type="button"
              role="tab"
              aria-selected={tab === tb.id}
              onClick={() => setTab(tb.id)}
              className={cn(
                'relative whitespace-nowrap px-4 py-3 text-sm font-semibold transition',
                tab === tb.id ? 'text-orange-600 dark:text-orange-400' : 'text-ink-soft hover:text-ink dark:text-green-200',
              )}
            >
              {tb.label}
              {tab === tb.id && (
                <motion.span layoutId="tab-underline" className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-orange-500" />
              )}
            </button>
          ))}
        </div>

        <div className="py-6">
          {tab === 'description' && (
            <div className="max-w-3xl space-y-4">
              <p className="text-sm leading-relaxed text-ink-soft dark:text-green-100">
                {L(product, 'description')}
              </p>
              <p className="text-sm leading-relaxed text-ink-soft dark:text-green-100">
                {L(product, 'short')}
              </p>
            </div>
          )}

          {tab === 'specs' && (
            <div className="max-w-2xl overflow-hidden rounded-2xl border border-cream-300 dark:border-green-700">
              <table className="w-full text-sm">
                <tbody>
                  {Object.entries(product.specs || {}).map(([k, v], i) => (
                    <tr key={k} className={i % 2 ? 'bg-cream-100/60 dark:bg-green-800/30' : ''}>
                      <th scope="row" className="w-1/3 px-4 py-3 text-left font-semibold">
                        {k}
                      </th>
                      <td className="px-4 py-3 text-ink-soft dark:text-green-100">{v}</td>
                    </tr>
                  ))}
                  <tr className="bg-cream-100/60 dark:bg-green-800/30">
                    <th scope="row" className="px-4 py-3 text-left font-semibold">{t('sku')}</th>
                    <td className="px-4 py-3 uppercase text-ink-soft dark:text-green-100">{product.id}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {tab === 'reviews' && (
            <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
              {/* summary + form */}
              <div className="space-y-6">
                <div className="card p-5">
                  <div className="flex items-end gap-3">
                    <span className="font-display text-4xl font-extrabold">{product.rating.toFixed(1)}</span>
                    <div className="pb-1">
                      <Rating value={product.rating} size={15} />
                      <p className="mt-1 text-xs text-ink-mute">{t('basedOn', { n: product.reviewCount })}</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-1.5">
                    {ratingBuckets.map((b) => {
                      const pct = productReviews.length ? (b.count / productReviews.length) * 100 : 0
                      return (
                        <div key={b.star} className="flex items-center gap-2 text-xs">
                          <span className="w-6 text-ink-soft dark:text-green-200">{b.star}★</span>
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-cream-200 dark:bg-green-800">
                            <span className="block h-full rounded-full bg-orange-500" style={{ width: `${pct}%` }} />
                          </span>
                          <span className="w-6 text-right text-ink-mute">{b.count}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <form onSubmit={submitReview} className="card space-y-3.5 p-5">
                  <h3 className="text-sm font-semibold">{t('writeReview')}</h3>
                  <Rating
                    value={reviewForm.rating}
                    interactive
                    onChange={(r) => setReviewForm((f) => ({ ...f, rating: r }))}
                  />
                  <div>
                    <label className="label" htmlFor="rv-name">{t('reviewName')}</label>
                    <input
                      id="rv-name"
                      value={reviewForm.name}
                      onChange={(e) => setReviewForm((f) => ({ ...f, name: e.target.value }))}
                      className="input"
                      required
                    />
                  </div>
                  <div>
                    <label className="label" htmlFor="rv-text">{t('reviewText')}</label>
                    <textarea
                      id="rv-text"
                      rows={3}
                      value={reviewForm.text}
                      onChange={(e) => setReviewForm((f) => ({ ...f, text: e.target.value }))}
                      className="input resize-none"
                      required
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full">{t('reviewSubmit')}</button>
                </form>
              </div>

              {/* list */}
              <div className="space-y-4">
                {productReviews.length === 0 ? (
                  <p className="text-sm text-ink-soft dark:text-green-200">
                    {lang === 'bn' ? 'এখনো কোনো রিভিউ নেই। প্রথম রিভিউ আপনি দিন।' : 'No reviews yet. Be the first to write one.'}
                  </p>
                ) : (
                  productReviews.map((r) => (
                    <article key={r.id} className="card p-5">
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-full bg-green-100 text-sm font-bold text-green-800 dark:bg-green-800 dark:text-green-100">
                          {(lang === 'bn' ? r.nameBn : r.name).charAt(0)}
                        </span>
                        <div>
                          <p className="text-sm font-semibold">{lang === 'bn' ? r.nameBn : r.name}</p>
                          <p className="text-xs text-ink-mute">{r.city}</p>
                        </div>
                        <span className="ml-auto"><Rating value={r.rating} size={13} /></span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-ink-soft dark:text-green-100">
                        {lang === 'bn' ? r.textBn : r.text}
                      </p>
                    </article>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* --------------------------- related products --------------------------- */}
      {related.length > 0 && (
        <section className="section pt-0">
          <SectionHeading eyebrow={lang === 'bn' ? 'আরও' : 'More'} title={t('relatedProducts')} />
          <ProductGrid products={related} />
        </section>
      )}

      {/* --------------------------- recently viewed --------------------------- */}
      {recentlyViewed.length > 0 && (
        <section className="section pt-0">
          <SectionHeading eyebrow={lang === 'bn' ? 'আপনার দেখা' : 'Your history'} title={t('recentlyViewed')} />
          <ProductGrid products={recentlyViewed} />
        </section>
      )}

      {/* ------------------------------ zoom modal ------------------------------ */}
      <Modal open={zoomOpen} onClose={() => setZoomOpen(false)} title={L(product, 'name')} size="lg">
        <img src={gallery[activeShot]} alt={L(product, 'name')} className="w-full rounded-2xl" />
        <div className="mt-3 grid grid-cols-4 gap-2">
          {gallery.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveShot(i)}
              className={cn('overflow-hidden rounded-xl border-2', activeShot === i ? 'border-orange-500' : 'border-transparent')}
            >
              <img src={src} alt="" className="w-full" />
            </button>
          ))}
        </div>
      </Modal>
    </div>
  )
}
