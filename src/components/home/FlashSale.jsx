import { Link } from 'react-router-dom'
import Icon from '../ui/Icon'
import Countdown from '../ui/Countdown'
import ProductCard from '../ProductCard'
import { useStore } from '../../context/StoreContext'
import { useSettings } from '../../context/SettingsContext'
import { motion, useReducedMotion } from 'framer-motion'
import { staggerContainer } from '../ui/Reveal'

/** Flash sale rail with live countdown and horizontally scrollable cards. */
export default function FlashSale() {
  const { catalog } = useStore()
  const { t, lang } = useSettings()
  const reduce = useReducedMotion()

  const deals = catalog.filter((p) => p.tags?.includes('flash')).slice(0, 6)
  if (!deals.length) return null

  return (
    <section className="container-x section">
      <div className="overflow-hidden rounded-4xl border border-coral-100 bg-gradient-to-br from-coral-50 to-cream-50 shadow-soft dark:border-green-800 dark:from-green-900 dark:to-green-950">
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-coral-400 text-white shadow-lift">
              <Icon name="sparkles" size={24} />
            </span>
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">{t('flashSale')}</h2>
              <p className="text-sm text-ink-soft dark:text-green-200">{t('flashSub')}</p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-coral-500 dark:text-coral-300">
              {t('endsIn')}
            </span>
            <Countdown hours={8} />
          </div>
        </div>

        <motion.div
          variants={reduce ? undefined : staggerContainer}
          initial={reduce ? undefined : 'hidden'}
          whileInView={reduce ? undefined : 'show'}
          viewport={{ once: true, amount: 0.05 }}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-5 sm:px-6 sm:pb-6"
        >
          {deals.map((p) => (
            <div key={p.id} className="w-[180px] shrink-0 snap-start sm:w-[240px]">
              <ProductCard product={p} className="h-full" />
            </div>
          ))}
          <Link
            to="/shop"
            className="grid w-[140px] shrink-0 snap-start place-items-center rounded-2xl border border-dashed border-coral-200 bg-cream-50/70 text-center text-base font-semibold text-coral-500 transition hover:bg-coral-50 dark:border-green-700 dark:bg-green-900/40 dark:text-coral-300"
          >
            <span>
              {lang === 'bn' ? 'সব দেখুন' : 'See all'}
              <Icon name="arrowRight" size={16} className="mx-auto mt-1.5" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
