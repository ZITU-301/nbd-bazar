import { AnimatePresence, motion } from 'framer-motion'
import { useToast } from '../../context/ToastContext'
import Icon from './Icon'

const STYLES = {
  success: { ring: 'border-green-400/60', icon: 'checkCircle', color: 'text-green-500' },
  error: { ring: 'border-orange-400/60', icon: 'alert', color: 'text-orange-500' },
  default: { ring: 'border-cream-300 dark:border-green-700', icon: 'info', color: 'text-ink-soft dark:text-green-200' },
}

/** Fixed toast stack — bottom-centre on phones, bottom-right on desktop. */
export default function ToastViewport() {
  const { toasts, dismiss } = useToast()

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-24 z-[90] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:right-6 sm:left-auto sm:items-end"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((t) => {
          const s = STYLES[t.type] || STYLES.default
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              className={`pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border bg-cream-50/95 px-4 py-3 shadow-lift backdrop-blur dark:bg-green-900/95 ${s.ring}`}
            >
              <Icon name={s.icon} size={20} className={`shrink-0 ${s.color}`} />
              <p className="flex-1 text-sm font-medium">{t.message}</p>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss"
                className="rounded-full p-1 text-ink-mute transition hover:bg-cream-200 dark:hover:bg-green-800"
              >
                <Icon name="close" size={14} />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
