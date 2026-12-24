import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/ui/Icon'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import EmptyState from '../components/ui/EmptyState'
import { useStore } from '../context/StoreContext'
import { useSettings } from '../context/SettingsContext'
import { formatBDT, formatDate } from '../utils/format'

/* The happy-path lifecycle of a demo order. */
const STATUS_FLOW = ['placed', 'confirmed', 'packed', 'shipped', 'delivered']

/**
 * TrackOrder — look up a previously placed order by its number and show a
 * simple status timeline. Orders live only in this browser (localStorage).
 */
export default function TrackOrder() {
  const { findOrder } = useStore()
  const { t, lang } = useSettings()
  const reduce = useReducedMotion()
  const [params, setParams] = useSearchParams()

  const [code, setCode] = useState(params.get('id') || '')
  const [order, setOrder] = useState(() => findOrder(params.get('id') || '') || null)
  const [searched, setSearched] = useState(Boolean(params.get('id')))
  const [error, setError] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    const clean = code.trim()
    if (!clean) {
      setError(lang === 'bn' ? 'অর্ডার নম্বর লিখুন।' : 'Please enter your order number.')
      return
    }
    setError('')
    const found = findOrder(clean)
    setOrder(found || null)
    setSearched(true)
    setParams(found ? { id: found.id } : {}, { replace: true })
  }

  const currentIndex = order ? STATUS_FLOW.indexOf(order.status) : -1
  const estimated =
    order && order.status !== 'delivered'
      ? new Date(new Date(order.createdAt).getTime() + (order.zone === 'inside' ? 2 : 4) * 86400000)
      : null

  return (
    <div className="container-x py-6 sm:py-9">
      <Breadcrumbs items={[{ label: t('home'), to: '/' }, { label: t('trackTitle') }]} />

      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300">
          <Icon name="package" size={26} />
        </span>
        <h1 className="mt-4 text-2xl font-bold sm:text-3xl">{t('trackTitle')}</h1>
        <p className="mt-2 text-sm text-ink-soft dark:text-green-200">{t('trackSub')}</p>
      </div>

      {/* search */}
      <form onSubmit={onSubmit} className="mx-auto mt-6 flex max-w-xl flex-col gap-2.5 sm:flex-row">
        <div className="relative flex-1">
          <Icon
            name="search"
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-mute"
          />
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={t('trackPlaceholder')}
            aria-label={t('trackPlaceholder')}
            aria-invalid={Boolean(error)}
            className="input pl-11 font-mono uppercase"
          />
        </div>
        <button type="submit" className="btn-primary shrink-0">
          <Icon name="search" size={17} />
          {t('trackBtn')}
        </button>
      </form>
      {error && <p className="mt-2 text-center text-sm text-red-600 dark:text-red-400">{error}</p>}

      {/* result */}
      {searched && !order && (
        <div className="mx-auto mt-8 max-w-xl">
          <EmptyState
            icon="alert"
            title={t('trackNotFound')}
            text={lang === 'bn' ? 'নম্বরটি ঠিক আছে কিনা দেখে আবার চেষ্টা করুন।' : 'Check the number and try again.'}
            actionLabel={t('shopNow')}
            actionTo="/shop"
          />
        </div>
      )}

      {order && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto mt-8 max-w-3xl"
        >
          <div className="card p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream-200 pb-4 dark:border-green-800">
              <div>
                <p className="text-xs uppercase tracking-wide text-ink-soft dark:text-green-200">
                  {t('orderNumber')}
                </p>
                <p className="font-mono text-lg font-bold text-orange-600 dark:text-orange-400">{order.id}</p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-wide text-ink-soft dark:text-green-200">
                  {t('status')}
                </p>
                <p className="font-semibold">{t(`status_${order.status}`)}</p>
              </div>
            </div>

            {/* timeline */}
            <ol className="mt-6 flex items-center justify-between">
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
                        done
                          ? 'bg-green-600 text-white dark:bg-green-400 dark:text-green-950'
                          : 'bg-cream-200 text-ink-mute dark:bg-green-800'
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

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-cream-200 pt-4 text-sm dark:border-green-800">
              <p className="flex items-center gap-2 text-ink-soft dark:text-green-200">
                <Icon name="clock" size={15} className="text-orange-500" />
                {estimated ? `${t('estimatedDelivery')}: ` : `${t('date')}: `}
                <b>{formatDate(estimated || order.createdAt, lang)}</b>
              </p>
              <p className="text-ink-soft dark:text-green-200">
                {t('total')}: <b className="font-display text-green-900 dark:text-green-50">{formatBDT(order.totals.total, lang)}</b>
              </p>
            </div>
          </div>

          {/* items */}
          <div className="card mt-4 divide-y divide-cream-200 px-5 dark:divide-green-800">
            {order.items.map((item, i) => (
              <div key={`${item.id}-${i}`} className="flex items-center gap-3.5 py-3.5">
                <img
                  src={item.image}
                  alt=""
                  className="h-14 w-14 shrink-0 rounded-xl border border-cream-200 dark:border-green-700"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{lang === 'bn' ? item.nameBn : item.name}</p>
                  <p className="text-xs text-ink-mute">
                    {[item.color, item.size].filter(Boolean).join(' · ')}
                    {[item.color, item.size].filter(Boolean).length ? ' · ' : ''}
                    {t('qty')} {item.qty}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-semibold">{formatBDT(item.price * item.qty, lang)}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-center gap-3">
            <Link to="/shop" className="btn-ghost">
              {t('continueShopping')}
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  )
}
