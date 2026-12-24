import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/ui/Icon'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import EmptyState from '../components/ui/EmptyState'
import ProductGrid from '../components/ProductGrid'
import { useStore } from '../context/StoreContext'
import { useSettings } from '../context/SettingsContext'

/**
 * Wishlist — every product the shopper hearted, with a one-tap
 * "move everything to cart" action. Stored in localStorage.
 */
export default function Wishlist() {
  const { wishlist, catalog, addToCart } = useStore()
  const { t } = useSettings()

  const products = useMemo(
    () => wishlist.map((id) => catalog.find((p) => p.id === id)).filter(Boolean),
    [wishlist, catalog],
  )

  const moveAll = () => {
    products
      .filter((p) => p.stock > 0)
      .forEach((p) =>
        addToCart(p, {
          qty: 1,
          color: p.colors?.[0]?.name,
          size: p.sizes?.[0],
          silent: true,
        }),
      )
  }

  if (!products.length) {
    return (
      <div className="container-x py-8 sm:py-12">
        <Breadcrumbs items={[{ label: t('home'), to: '/' }, { label: t('wishlistTitle') }]} />
        <EmptyState
          icon="heart"
          title={t('wishlistEmpty')}
          text={t('wishlistEmptyText')}
          actionLabel={t('shopNow')}
          actionTo="/shop"
        />
      </div>
    )
  }

  return (
    <div className="container-x py-6 sm:py-9">
      <Breadcrumbs items={[{ label: t('home'), to: '/' }, { label: t('wishlistTitle') }]} />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{t('wishlistTitle')}</h1>
          <p className="mt-1 text-sm text-ink-soft dark:text-green-200">
            {t('resultsCount', { n: products.length })}
          </p>
        </div>
        <button type="button" onClick={moveAll} className="btn-accent">
          <Icon name="cart" size={17} />
          {t('moveAllToCart')}
        </button>
      </div>

      <ProductGrid products={products} eagerCount={4} />

      <div className="mt-8 text-center">
        <Link to="/shop" className="btn-ghost">
          <Icon name="chevronLeft" size={16} />
          {t('continueShopping')}
        </Link>
      </div>
    </div>
  )
}
