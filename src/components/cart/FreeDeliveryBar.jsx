import { motion } from 'framer-motion'
import Icon from '../ui/Icon'
import { useSettings } from '../../context/SettingsContext'
import { COMMERCE } from '../../data/site'
import { clamp, formatBDT } from '../../utils/format'

/** Progress bar that nudges shoppers toward the free-delivery threshold. */
export default function FreeDeliveryBar({ subtotal }) {
  const { lang, t } = useSettings()
  const remaining = Math.max(0, COMMERCE.freeDeliveryOver - subtotal)
  const pct = clamp((subtotal / COMMERCE.freeDeliveryOver) * 100, 0, 100)
  const done = remaining <= 0

  return (
    <div className="rounded-2xl border border-cream-300 bg-cream-100/70 p-3.5 dark:border-green-700 dark:bg-green-800/40">
      <div className="flex items-center gap-2 text-xs font-medium">
        <Icon name={done ? 'checkCircle' : 'truck'} size={16} className={done ? 'text-green-600 dark:text-green-300' : 'text-orange-500'} />
        <span className={done ? 'text-green-700 dark:text-green-200' : 'text-ink dark:text-green-50'}>
          {done ? t('freeDeliveryDone') : t('freeDeliveryProgress', { amount: formatBDT(remaining, lang) })}
        </span>
      </div>
      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-cream-300 dark:bg-green-900">
        <motion.div
          className={`h-full rounded-full ${done ? 'bg-green-500' : 'bg-orange-500'}`}
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
