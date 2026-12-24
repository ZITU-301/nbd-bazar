import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'
import BottomNav from './BottomNav'
import CartDrawer from '../cart/CartDrawer'
import ToastViewport from '../ui/ToastViewport'
import FlyToCartLayer from '../ui/FlyToCartLayer'
import ScrollToTopButton from '../ui/ScrollToTopButton'

/** App shell: header, animated page area, footer, mobile nav and overlays. */
export default function Layout() {
  const location = useLocation()
  const reduce = useReducedMotion()

  /* scroll to top on every navigation (except in-page hash links) */
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname, location.search, location.hash])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-green-800 focus:px-4 focus:py-2 focus:text-sm focus:text-cream-50"
      >
        Skip to content
      </a>

      <Header />

      <main id="main" className="flex-1 pb-safe">
        <motion.div
          key={location.pathname}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>

      <Footer />
      <BottomNav />
      <CartDrawer />
      <ToastViewport />
      <FlyToCartLayer />
      <ScrollToTopButton />
    </div>
  )
}
