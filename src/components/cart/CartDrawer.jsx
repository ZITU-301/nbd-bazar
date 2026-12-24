import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../ui/Icon'
import CartLine from './CartLine'
import FreeDeliveryBar from './FreeDeliveryBar'
import { useStore } from '../../context/StoreContext'
import { useSettings } from '../../context/SettingsContext'
import { formatBDT } from '../../utils/format'

/** Slide-in cart drawer (right side on desktop, full height on mobile). */
export default function CartDrawer() {
  const { cartOpen, setCartOpen, cartItems, subtotal, discount, cartCount, coupon } = useStore()
  const { lang, t } = useSettings()
  const navigate = useNavigate()

  const total = Math.max(0, subtotal - discount)
  const close = () => setCartOpen(false)

  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [cartOpen])

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-[85]" role="dialog" aria-modal="true" aria-label={t('cartTitle')}>
          <motion.div
            className="absolute inset-0 bg-green-950/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream-50 shadow-lift dark:bg-green-900"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-cream-300 px-5 py-4 dark:border-green-800">
              <h2 className="flex items-center gap-2 text-base font-semibold">
                <Icon name="cart" size={19} className="text-orange-500" />
                {t('cartTitle')}
                {cartCount > 0 && (
                  <span className="chip-accent">{cartCount}</span>
                )}
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label={t('close')}
                className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-cream-200 dark:hover:bg-green-800"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            {/* body */}
            {cartItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-orange-100 text-orange-500 dark:bg-orange-900/40">
                  <Icon name="cart" size={30} />
                </span>
                <h3 className="mt-4 font-semibold">{t('cartEmpty')}</h3>
                <p className="mt-1.5 text-sm text-ink-soft dark:text-green-200">{t('cartEmptyText')}</p>
                <button
                  type="button"
                  onClick={() => {
                    close()
                    navigate('/shop')
                  }}
                  className="btn-primary mt-5"
                >
                  {t('shopNow')}
                  <Icon name="arrowRight" size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="border-b border-cream-300 px-5 py-3.5 dark:border-green-800">
                  <FreeDeliveryBar subtotal={subtotal} />
                </div>

                <div className="flex-1 divide-y divide-cream-300/70 overflow-y-auto px-5 dark:divide-green-800">
                  {cartItems.map((line) => (
                    <CartLine key={line.lineId} line={line} onNavigate={close} />
                  ))}
                </div>

                {/* footer */}
                <div className="border-t border-cream-300 p-5 dark:border-green-800">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink-soft dark:text-green-200">{t('subtotal')}</span>
                    <span className="font-semibold">{formatBDT(subtotal, lang)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="mt-1.5 flex items-center justify-between text-sm text-green-700 dark:text-green-300">
                      <span>{t('discount')} · {coupon}</span>
                      <span className="font-semibold">− {formatBDT(discount, lang)}</span>
                    </div>
                  )}
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="font-semibold">{t('total')}</span>
                    <span className="font-display text-lg font-bold">{formatBDT(total, lang)}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-ink-mute">
                    {lang === 'bn' ? 'ডেলিভারি চার্জ চেকআউটে যোগ হবে।' : 'Delivery charge added at checkout.'}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        close()
                        navigate('/cart')
                      }}
                      className="btn-ghost"
                    >
                      {t('cart')}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        close()
                        navigate('/checkout')
                      }}
                      className="btn-accent"
                    >
                      {t('proceedCheckout')}
                    </button>
                  </div>
                  <Link
                    to="/shop"
                    onClick={close}
                    className="mt-3 block text-center text-xs font-semibold text-ink-soft transition hover:text-orange-600 dark:text-green-200"
                  >
                    {t('continueShopping')}
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
