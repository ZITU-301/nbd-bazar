import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from './Icon'
import { useSettings } from '../../context/SettingsContext'

/** Floating scroll-to-top button, appears after 600px of scroll. */
export default function ScrollToTopButton() {
  const [show, setShow] = useState(false)
  const { t } = useSettings()

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.7, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 10 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t('home')}
          className="fixed bottom-24 right-4 z-[70] grid h-11 w-11 place-items-center rounded-full bg-green-800 text-cream-50 shadow-lift transition hover:bg-green-700 sm:bottom-6 sm:right-6 dark:bg-green-400 dark:text-green-950"
        >
          <Icon name="arrowUp" size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
