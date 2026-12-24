import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/ui/Icon'
import { useSettings } from '../context/SettingsContext'

/**
 * NotFound — the 404 page, routed both from the catch-all "*" and from any
 * bad product slug. Offers the most useful ways back into the shop.
 */
export default function NotFound() {
  const { t, lang } = useSettings()
  const reduce = useReducedMotion()

  const links = [
    { to: '/shop', label: t('shop'), icon: 'store' },
    { to: '/cart', label: t('cart'), icon: 'cart' },
    { to: '/track', label: t('track'), icon: 'package' },
    { to: '/contact', label: t('contact'), icon: 'mail' },
  ]

  return (
    <div className="container-x flex min-h-[62vh] flex-col items-center justify-center py-14 text-center">
      <motion.div
        initial={reduce ? false : { scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        className="relative"
      >
        <span className="font-display text-[92px] font-extrabold leading-none text-green-900 sm:text-[130px] dark:text-green-50">
          4
        </span>
        <span className="mx-1 inline-grid h-20 w-20 place-items-center rounded-3xl bg-orange-500 align-middle text-cream-50 shadow-lift sm:h-28 sm:w-28">
          <Icon name="store" size={44} strokeWidth={1.6} />
        </span>
        <span className="font-display text-[92px] font-extrabold leading-none text-green-900 sm:text-[130px] dark:text-green-50">
          4
        </span>
      </motion.div>

      <h1 className="mt-6 text-2xl font-bold sm:text-3xl">{t('notFoundTitle')}</h1>
      <p className="mt-2 max-w-md text-sm text-ink-soft dark:text-green-200">{t('notFoundText')}</p>

      <Link to="/" className="btn-primary mt-6">
        <Icon name="home" size={17} />
        {t('backHome')}
      </Link>

      <div className="mt-10 grid w-full max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="card flex flex-col items-center gap-2 p-4 text-xs font-medium transition hover:shadow-lift"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-cream-200 text-ink-soft dark:bg-green-800 dark:text-green-200">
              <Icon name={l.icon} size={19} />
            </span>
            {l.label}
          </Link>
        ))}
      </div>

      <p className="mt-8 text-xs text-ink-mute">
        {lang === 'bn' ? 'NBD Bazar · ৬৪ জেলায় ডেলিভারি' : 'NBD Bazar · Delivering to all 64 districts'}
      </p>
    </div>
  )
}
