import { Link } from 'react-router-dom'
import Icon from '../components/ui/Icon'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import CartLine from '../components/cart/CartLine'
import CartSummary from '../components/cart/CartSummary'
import FreeDeliveryBar from '../components/cart/FreeDeliveryBar'
import EmptyState from '../components/ui/EmptyState'
import { useStore } from '../context/StoreContext'
import { useSettings } from '../context/SettingsContext'

/** Full-page cart. The drawer is the quick view; this is the detailed one. */
export default function Cart() {
  const { cartItems, subtotal, discount, clearCart } = useStore()
  const { t } = useSettings()

  const total = Math.max(0, subtotal - discount)

  if (!cartItems.length) {
    return (
      <div className="container-x py-8 sm:py-12">
        <Breadcrumbs items={[{ label: t('home'), to: '/' }, { label: t('cartTitle') }]} />
        <EmptyState
          icon="cart"
          title={t('cartEmpty')}
          text={t('cartEmptyText')}
          actionLabel={t('shopNow')}
          actionTo="/shop"
        />
      </div>
    )
  }

  return (
    <div className="container-x py-6 sm:py-9">
      <Breadcrumbs items={[{ label: t('home'), to: '/' }, { label: t('cartTitle') }]} />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold sm:text-3xl">{t('cartTitle')}</h1>
        <button type="button" onClick={clearCart} className="btn-ghost !py-2 text-xs">
          <Icon name="trash" size={14} />
          {t('clear')}
        </button>
      </div>

      <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* lines */}
        <div className="space-y-4">
          <FreeDeliveryBar subtotal={subtotal} />
          <div className="card divide-y divide-cream-300/70 px-5 dark:divide-green-800">
            {cartItems.map((line) => (
              <CartLine key={line.lineId} line={line} />
            ))}
          </div>
          <Link to="/shop" className="btn-ghost">
            <Icon name="chevronLeft" size={16} />
            {t('continueShopping')}
          </Link>
        </div>

        {/* summary */}
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <CartSummary subtotal={subtotal} discount={discount} total={total} />
          <Link to="/checkout" className="btn-accent mt-4 w-full">
            {t('proceedCheckout')}
            <Icon name="arrowRight" size={17} />
          </Link>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-ink-mute">
            <Icon name="lock" size={13} />
            {t('codText')}
          </p>
        </aside>
      </div>
    </div>
  )
}
