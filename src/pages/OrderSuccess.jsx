import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/ui/Icon'
import Logo from '../components/ui/Logo'
import EmptyState from '../components/ui/EmptyState'
import { useStore } from '../context/StoreContext'
import { useSettings } from '../context/SettingsContext'
import { SITE } from '../data/site'
import { formatBDT, formatDate } from '../utils/format'

const STATUS_FLOW = ['placed', 'confirmed', 'packed', 'shipped', 'delivered']

export default function OrderSuccess() {
  const { id } = useParams()
  const { orders, findOrder } = useStore()
  const { t, lang } = useSettings()
  const reduce = useReducedMotion()
  const [show, setShow] = useState(false)

  const order = findOrder(id)

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 60)
    return () => clearTimeout(timer)
  }, [])

  if (!order) {
    return (
      <div className="container-x py-12">
        <EmptyState
          icon="alert"
          title={t('trackNotFound')}
          text={lang === 'bn' ? 'অর্ডার নম্বরটি আবার দেখে নিন।' : 'Please double-check the order number.'}
          actionLabel={t('backHome')}
          actionTo="/"
        />
        {orders.length > 0 && (
          <div className="mt-6 text-center">
            <Link to={`/track`} className="btn-ghost">{t('trackThisOrder')}</Link>
          </div>
        )}
      </div>
    )
  }

  const currentIndex = STATUS_FLOW.indexOf(order.status)
  const estimated = new Date(new Date(order.createdAt).getTime() + (order.zone === 'inside' ? 2 : 4) * 86400000)

  return (
    <div className="container-x py-8 sm:py-12">
      {/* ------------------------- success animation ------------------------- */}
      <div className="no-print text-center">
        <motion.div
          initial={reduce ? false : { scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.1 }}
          className="relative mx-auto grid h-24 w-24 place-items-center"
        >
          {/* pulsing rings */}
          {!reduce && [0, 1].map((i) => (
            <motion.span
              key={i}
              className="absolute inset-0 rounded-full border-2 border-green-500/50"
              initial={{ scale: 0.6, opacity: 0.8 }}
              animate={{ scale: 1.6, opacity: 0 }}
              transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.7, ease: 'easeOut' }}
            />
          ))}
          <span className="grid h-24 w-24 place-items-center rounded-full bg-green-600 text-cream-50 shadow-lift dark:bg-green-500">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <motion.path
                d="m5 12.5 4.5 4.5L19 7.5"
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.35, ease: 'easeInOut' }}
              />
            </svg>
          </span>
        </motion.div>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-5 text-2xl font-extrabold sm:text-3xl"
        >
          {t('orderPlaced')}
        </motion.h1>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-2 text-sm text-ink-soft dark:text-green-200"
        >
          {t('orderPlacedText')}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-cream-300 bg-cream-100 px-4 py-2 dark:border-green-700 dark:bg-green-800/50"
        >
          <span className="text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-green-200">
            {t('orderNumber')}
          </span>
          <span className="font-mono text-base font-bold text-orange-600 dark:text-orange-400">{order.id}</span>
        </motion.div>

        {/* tracker */}
        <div className="mx-auto mt-8 max-w-2xl">
          <ol className="flex items-center justify-between">
            {STATUS_FLOW.map((s, i) => {
              const done = i <= currentIndex
              return (
                <li key={s} className="relative flex flex-1 flex-col items-center">
                  {i > 0 && (
                    <span
                      className={`absolute right-1/2 top-4 h-0.5 w-full ${i <= currentIndex ? 'bg-green-500' : 'bg-cream-300 dark:bg-green-700'}`}
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`relative z-10 grid h-8 w-8 place-items-center rounded-full text-xs font-bold transition ${
                      done ? 'bg-green-600 text-white dark:bg-green-400 dark:text-green-950' : 'bg-cream-200 text-ink-mute dark:bg-green-800'
                    }`}
                  >
                    {done ? <Icon name="check" size={14} /> : i + 1}
                  </span>
                  <span className={`mt-2 text-center text-[10px] font-medium leading-tight sm:text-xs ${done ? '' : 'text-ink-mute'}`}>
                    {t(`status_${s}`)}
                  </span>
                </li>
              )
            })}
          </ol>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm text-ink-soft dark:text-green-200">
            <Icon name="clock" size={15} className="text-orange-500" />
            {t('estimatedDelivery')}: <b>{formatDate(estimated, lang)}</b>
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => window.print()} className="btn-primary">
            <Icon name="print" size={17} />
            {t('printInvoice')}
          </button>
          <Link to="/track" className="btn-ghost">
            <Icon name="package" size={17} />
            {t('trackThisOrder')}
          </Link>
          <Link to="/shop" className="btn-ghost">
            {t('continueShopping')}
          </Link>
        </div>
      </div>

      {/* ------------------------------ invoice ------------------------------ */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={show ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.35, duration: 0.5 }}
        className="print-area card mx-auto mt-10 max-w-3xl p-6 sm:p-8"
      >
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-dashed border-cream-300 pb-5 dark:border-green-700">
          <div>
            <Logo size={44} />
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-ink-soft dark:text-green-200">
              {lang === 'bn' ? SITE.addressBn : SITE.address}
              <br />
              {SITE.phoneDisplay} · {SITE.email}
            </p>
          </div>
          <div className="text-right">
            <h2 className="font-display text-xl font-extrabold uppercase tracking-wide">{t('invoice')}</h2>
            <p className="mt-1 text-sm">
              <span className="text-ink-soft dark:text-green-200">{t('orderNumber')}: </span>
              <b className="font-mono">{order.id}</b>
            </p>
            <p className="text-sm">
              <span className="text-ink-soft dark:text-green-200">{t('date')}: </span>
              <b>{formatDate(order.createdAt, lang)}</b>
            </p>
            <p className="text-sm">
              <span className="text-ink-soft dark:text-green-200">{t('status')}: </span>
              <b>{t(`status_${order.status}`)}</b>
            </p>
          </div>
        </header>

        <div className="grid gap-5 py-5 sm:grid-cols-2">
          <div>
            <p className="eyebrow">{t('billedTo')}</p>
            <p className="mt-1.5 text-sm font-semibold">{order.customer.name}</p>
            <p className="text-sm text-ink-soft dark:text-green-200">{order.customer.phone}</p>
            <p className="text-sm text-ink-soft dark:text-green-200">
              {order.customer.address}
              {order.customer.area ? `, ${order.customer.area}` : ''}
              <br />
              {order.customer.district}
            </p>
            {order.customer.email && (
              <p className="text-sm text-ink-soft dark:text-green-200">{order.customer.email}</p>
            )}
          </div>
          <div className="sm:text-right">
            <p className="eyebrow">{t('paymentLabel')}</p>
            <p className="mt-1.5 text-sm font-semibold">
              {order.payment.method === 'cod'
                ? t('cod')
                : order.payment.method === 'bkash'
                  ? t('bkash')
                  : t('nagad')}
              {order.payment.demo && (
                <span className="ml-2 chip bg-orange-500 text-white align-middle">{t('demoOnly')}</span>
              )}
            </p>
            <p className="mt-1 text-xs text-ink-mute">
              {order.zone === 'inside' ? t('deliveryInside') : t('deliveryOutside')}
            </p>
            {order.customer.notes && (
              <p className="mt-2 max-w-xs text-xs text-ink-soft dark:text-green-200 sm:ml-auto">
                <b>{t('notes')}:</b> {order.customer.notes}
              </p>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-cream-300 text-left text-xs uppercase tracking-wide text-ink-soft dark:border-green-700 dark:text-green-200">
                <th className="py-2.5 pr-3 font-semibold">#</th>
                <th className="py-2.5 pr-3 font-semibold">{t('productName')}</th>
                <th className="py-2.5 pr-3 text-center font-semibold">{t('qty')}</th>
                <th className="py-2.5 pr-3 text-right font-semibold">{t('productPrice')}</th>
                <th className="py-2.5 text-right font-semibold">{t('total')}</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, i) => (
                <tr key={`${item.id}-${i}`} className="border-b border-cream-200 dark:border-green-800/60">
                  <td className="py-3 pr-3 text-ink-mute">{i + 1}</td>
                  <td className="py-3 pr-3">
                    <span className="flex items-center gap-2.5">
                      <img src={item.image} alt="" className="h-10 w-10 rounded-lg border border-cream-200 dark:border-green-700" />
                      <span>
                        <span className="block font-medium">{lang === 'bn' ? item.nameBn : item.name}</span>
                        <span className="block text-xs text-ink-mute">
                          {[item.color, item.size].filter(Boolean).join(' · ')}
                        </span>
                      </span>
                    </span>
                  </td>
                  <td className="py-3 pr-3 text-center">{item.qty}</td>
                  <td className="py-3 pr-3 text-right">{formatBDT(item.price, lang)}</td>
                  <td className="py-3 text-right font-semibold">{formatBDT(item.price * item.qty, lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex justify-end">
          <dl className="w-full max-w-xs space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft dark:text-green-200">{t('subtotal')}</dt>
              <dd>{formatBDT(order.totals.subtotal, lang)}</dd>
            </div>
            {order.totals.discount > 0 && (
              <div className="flex justify-between text-green-700 dark:text-green-300">
                <dt>{t('discount')} · {order.totals.coupon}</dt>
                <dd>− {formatBDT(order.totals.discount, lang)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-ink-soft dark:text-green-200">{t('delivery')}</dt>
              <dd>{order.totals.delivery === 0 ? t('free') : formatBDT(order.totals.delivery, lang)}</dd>
            </div>
            <div className="flex justify-between border-t border-cream-300 pt-2.5 dark:border-green-700">
              <dt className="font-semibold">{t('total')}</dt>
              <dd className="font-display text-lg font-extrabold">{formatBDT(order.totals.total, lang)}</dd>
            </div>
          </dl>
        </div>

        <p className="mt-6 border-t border-dashed border-cream-300 pt-4 text-center text-xs text-ink-soft dark:border-green-700 dark:text-green-200">
          {t('thankYou')} · {lang === 'bn' ? SITE.hoursBn : SITE.hours}
        </p>
      </motion.div>
    </div>
  )
}
