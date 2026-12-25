import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Icon from './ui/Icon'
import Rating from './ui/Rating'
import LazyImage from './ui/LazyImage'
import { useStore } from '../context/StoreContext'
import { useSettings } from '../context/SettingsContext'
import { cn, discountPercent, formatBDT } from '../utils/format'
import { productImage } from '../utils/productArt'
import { staggerItem } from './ui/Reveal'

const BADGE_STYLE = {
  'Best Seller': 'bg-yellow-400 text-ink',
  New: 'bg-green-700 text-cream-50 dark:bg-green-400 dark:text-green-950',
  Trending: 'bg-green-800 text-cream-50',
  Premium: 'bg-green-950 text-yellow-300',
  Limited: 'bg-coral-400 text-white',
}

/**
 * ProductCard — the single card used everywhere a product is listed.
 * Includes image zoom, wishlist/compare toggles and fly-to-cart add.
 */
export default function ProductCard({ product, className = '', eager = false, showCompare = true }) {
  const { lang, t, L } = useSettings()
  const { wishlist, toggleWishlist, compare, toggleCompare, addToCart } = useStore()
  const reduce = useReducedMotion()

  const wished = wishlist.includes(product.id)
  const compared = compare.includes(product.id)
  const off = discountPercent(product.price, product.oldPrice)
  const soldOut = product.stock <= 0

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (soldOut) return
    addToCart(product, {
      qty: 1,
      color: product.colors?.[0]?.name,
      size: product.sizes?.[0],
      event: e,
    })
  }

  const handleWish = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product.id)
  }

  const handleCompare = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleCompare(product.id)
  }

  return (
    <motion.article
      variants={reduce ? undefined : staggerItem}
      className={cn(
        'card group relative flex flex-col overflow-hidden p-3 transition-shadow duration-300 hover:shadow-lift',
        className,
      )}
    >
      {/* ------------------------------- media ------------------------------- */}
      <Link
        to={`/product/${product.slug}`}
        className="relative block overflow-hidden rounded-2xl"
        aria-label={L(product, 'name')}
      >
        <LazyImage
          src={productImage(product, 1)}
          alt={L(product, 'name')}
          eager={eager}
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.09]"
        />

        {/* badges */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col gap-1.5">
          {off > 0 && (
            <span className="chip bg-coral-400 text-white shadow-soft">
              -{off}%
            </span>
          )}
          {product.badge && (
            <span className={cn('chip shadow-soft', BADGE_STYLE[product.badge] || 'bg-green-800 text-cream-50')}>
              {t(
                product.badge === 'Best Seller'
                  ? 'bestSeller'
                  : product.badge.toLowerCase(),
              ) || product.badge}
            </span>
          )}
          {soldOut && <span className="chip bg-ink text-cream-50">{t('outOfStock')}</span>}
        </div>

        {/* hover veil */}
        <span className="pointer-events-none absolute inset-0 bg-green-950/0 transition-colors duration-300 group-hover:bg-green-950/5" />
      </Link>

      {/* floating actions */}
      <div className="absolute right-4 top-4 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={handleWish}
          aria-label={wished ? t('inWishlist') : t('addToWishlist')}
          aria-pressed={wished}
          className={cn(
            'grid h-9 w-9 place-items-center rounded-full border border-cream-300/80 bg-cream-50/90 backdrop-blur transition dark:border-green-700 dark:bg-green-900/90',
            wished ? 'text-coral-400' : 'text-ink-soft hover:text-coral-400',
          )}
        >
          <Icon name="heart" size={17} style={wished ? { fill: 'currentColor' } : undefined} />
        </button>
        {showCompare && (
          <button
            type="button"
            onClick={handleCompare}
            aria-label={compared ? t('inCompare') : t('addToCompare')}
            aria-pressed={compared}
            className={cn(
              'grid h-9 w-9 place-items-center rounded-full border border-cream-300/80 bg-cream-50/90 backdrop-blur transition dark:border-green-700 dark:bg-green-900/90',
              compared ? 'text-green-700 dark:text-green-300' : 'text-ink-soft hover:text-green-700',
            )}
          >
            <Icon name="scale" size={17} />
          </button>
        )}
      </div>

      {/* ------------------------------- body -------------------------------- */}
      <div className="flex flex-1 flex-col px-1 pb-1 pt-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700 dark:text-yellow-400">
          {L(product, 'origin')}
        </p>
        <h3 className="mt-1 line-clamp-2 text-base font-semibold leading-snug text-ink dark:text-green-50">
          <Link to={`/product/${product.slug}`} className="transition hover:text-green-700 dark:hover:text-yellow-300">
            {L(product, 'name')}
          </Link>
        </h3>

        <div className="mt-1.5">
          <Rating value={product.rating} size={13} count={product.reviewCount} />
        </div>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div>
            <div className="font-display text-lg font-bold text-green-700 dark:text-green-50">
              {formatBDT(product.price, lang)}
            </div>
            {product.oldPrice && (
              <div className="text-xs text-ink-mute line-through">
                {formatBDT(product.oldPrice, lang)}
              </div>
            )}
          </div>
          <motion.button
            type="button"
            onClick={handleAdd}
            disabled={soldOut}
            whileTap={{ scale: 0.92 }}
            aria-label={`${t('addToCart')} — ${L(product, 'name')}`}
            className={cn(
              'grid h-10 w-10 shrink-0 place-items-center rounded-full transition',
              soldOut
                ? 'cursor-not-allowed bg-cream-200 text-ink-mute dark:bg-green-800'
                : 'bg-green-700 text-cream-50 hover:bg-yellow-400 hover:text-ink dark:bg-green-400 dark:text-green-950 dark:hover:bg-yellow-400 dark:hover:text-ink',
            )}
          >
            <Icon name={soldOut ? 'close' : 'cart'} size={18} />
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}
