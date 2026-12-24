import { useState } from 'react'
import Icon from '../ui/Icon'
import { useStore } from '../../context/StoreContext'
import { useSettings } from '../../context/SettingsContext'
import { COMMERCE } from '../../data/site'
import { formatBDT } from '../../utils/format'

/**
 * Order summary block shared by the cart page and checkout.
 * `delivery === null` means "we don't know the district yet".
 */
export default function CartSummary({
  subtotal,
  discount = 0,
  delivery = null,
  total,
  showCoupon = true,
  className = '',
}) {
  const { lang, t } = useSettings()
  const { coupon, applyCoupon, removeCoupon, cartItems } = useStore()
  const [code, setCode] = useState('')

  const itemCount = cartItems.reduce((n, l) => n + l.qty, 0)

  return (
    <div className={`card p-5 ${className}`}>
      <h3 className="text-base font-semibold">{t('orderSummary')}</h3>

      <dl className="mt-4 space-y-2.5 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-ink-soft dark:text-green-200">
            {t('subtotal')} <span className="text-ink-mute">({itemCount})</span>
          </dt>
          <dd className="font-semibold">{formatBDT(subtotal, lang)}</dd>
        </div>

        {discount > 0 && (
          <div className="flex items-center justify-between text-green-700 dark:text-green-300">
            <dt className="flex items-center gap-1.5">
              <Icon name="tag" size={14} />
              {t('discount')} · {coupon}
            </dt>
            <dd className="font-semibold">− {formatBDT(discount, lang)}</dd>
          </div>
        )}

        <div className="flex items-center justify-between">
          <dt className="text-ink-soft dark:text-green-200">{t('delivery')}</dt>
          <dd className="font-semibold">
            {delivery === null ? (
              <span className="text-xs font-normal text-ink-mute">{lang === 'bn' ? 'চেকআউটে হিসাব' : 'At checkout'}</span>
            ) : delivery === 0 ? (
              <span className="text-green-600 dark:text-green-300">{t('free')}</span>
            ) : (
              formatBDT(delivery, lang)
            )}
          </dd>
        </div>

        <div className="border-t border-dashed border-cream-300 pt-3 dark:border-green-700">
          <div className="flex items-center justify-between">
            <dt className="text-base font-semibold">{t('total')}</dt>
            <dd className="font-display text-xl font-bold text-green-900 dark:text-green-50">
              {formatBDT(total, lang)}
            </dd>
          </div>
        </div>
      </dl>

      {/* coupon */}
      {showCoupon && (
        <div className="mt-5">
          {coupon ? (
            <div className="flex items-center justify-between rounded-xl border border-green-300 bg-green-50 px-3.5 py-2.5 text-sm dark:border-green-600 dark:bg-green-800/50">
              <span className="flex items-center gap-2 font-semibold text-green-700 dark:text-green-200">
                <Icon name="checkCircle" size={16} />
                {coupon} · {COMMERCE.couponPercent}% {t('off')}
              </span>
              <button
                type="button"
                onClick={removeCoupon}
                className="text-xs font-semibold text-orange-600 transition hover:underline dark:text-orange-400"
              >
                {t('removeCoupon')}
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (applyCoupon(code)) setCode('')
              }}
              className="flex gap-2"
            >
              <input
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={t('couponPlaceholder')}
                aria-label={t('coupon')}
                className="input"
              />
              <button type="submit" className="btn-soft shrink-0">
                {t('apply')}
              </button>
            </form>
          )}
          {!coupon && (
            <p className="mt-2 flex items-center gap-1.5 text-[11px] text-ink-mute">
              <Icon name="sparkles" size={12} className="text-orange-500" />
              {lang === 'bn' ? 'ডেমো কুপন:' : 'Demo coupon:'} <b>{COMMERCE.couponCode}</b> — 10% off
            </p>
          )}
        </div>
      )}
    </div>
  )
}
