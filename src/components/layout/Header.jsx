import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from '../ui/Logo'
import Icon from '../ui/Icon'
import SearchBox from '../SearchBox'
import { useStore } from '../../context/StoreContext'
import { useSettings } from '../../context/SettingsContext'
import { COMMERCE, SITE } from '../../data/site'
import { cn } from '../../utils/format'

const NAV = [
  { to: '/', key: 'home', end: true },
  { to: '/shop', key: 'shop' },
  { to: '/track', key: 'track' },
  { to: '/about', key: 'about' },
  { to: '/contact', key: 'contact' },
  { to: '/faq', key: 'faq' },
]

export default function Header() {
  const { cartCount, wishlist, compare, setCartOpen } = useStore()
  const { theme, lang, t, toggleTheme, toggleLang } = useSettings()
  const { categories } = useStore()

  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [catOpen, setCatOpen] = useState(false)
  const catRef = useRef(null)
  const location = useLocation()

  /* close panels on route change */
  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
    setCatOpen(false)
  }, [location.pathname, location.search])

  /* close the categories dropdown on outside click or Escape */
  useEffect(() => {
    if (!catOpen) return undefined
    const onDown = (e) => {
      if (catRef.current && !catRef.current.contains(e.target)) setCatOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setCatOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [catOpen])

  /* shrink header + lock body when the mobile menu is open */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const iconBtn =
    'grid h-10 w-10 place-items-center rounded-full text-ink transition hover:bg-cream-200/70 dark:text-green-50 dark:hover:bg-green-800'

  return (
    <header className="sticky top-0 z-[60]">
      {/* -------------------------- announcement bar -------------------------- */}
      <div className="overflow-hidden bg-green-900 text-cream-50 dark:bg-green-950">
        <div className="container-x flex h-9 items-center justify-between gap-4 text-[11px] sm:text-xs">
          <div className="hidden items-center gap-2 sm:flex">
            <Icon name="truck" size={14} className="text-yellow-400" />
            <span className="font-medium">{t('heroBadge')}</span>
          </div>
          <div className="flex flex-1 items-center gap-3 sm:flex-none">
            <span className="flex items-center gap-1.5">
              <Icon name="tag" size={13} className="text-yellow-400" />
              <span className="opacity-80">{t('deliveryNote')}</span>
            </span>
            <span className="ml-auto hidden items-center gap-1.5 sm:flex">
              <Icon name="phone" size={13} className="text-yellow-400" />
              {SITE.phoneDisplay}
            </span>
          </div>
        </div>
      </div>

      {/* ------------------------------ main bar ------------------------------ */}
      <div
        className={cn(
          'glass border-b border-cream-300/70 transition-all duration-300 dark:border-green-800',
          scrolled ? 'shadow-soft' : '',
        )}
      >
        <div className="container-x flex h-16 items-center gap-2 sm:gap-3">
          {/* mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={t('menu')}
            className={cn(iconBtn, 'lg:hidden')}
          >
            <Icon name="menu" size={22} />
          </button>

          <Link to="/" aria-label={t('brand')} className="shrink-0">
            <Logo size={34} compact />
          </Link>

          {/* desktop search */}
          <div className="mx-auto hidden max-w-xl flex-1 lg:block">
            <SearchBox />
          </div>

          {/* actions */}
          <div className="ml-auto flex items-center gap-0.5 lg:ml-0">
            <button
              type="button"
              onClick={() => setSearchOpen((s) => !s)}
              aria-label={t('search')}
              className={cn(iconBtn, 'lg:hidden')}
            >
              <Icon name="search" size={20} />
            </button>

            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch language"
              className={cn(iconBtn, 'hidden font-semibold sm:grid')}
              title={lang === 'en' ? 'বাংলায় দেখুন' : 'View in English'}
            >
              <span className="text-sm">{lang === 'en' ? 'বাং' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className={iconBtn}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={19} />
            </button>

            <Link to="/compare" aria-label={t('compare')} className={cn(iconBtn, 'relative hidden sm:grid')}>
              <Icon name="scale" size={19} />
              <Badge count={compare.length} tone="green" />
            </Link>

            <Link to="/wishlist" aria-label={t('wishlist')} className={cn(iconBtn, 'relative hidden sm:grid')}>
              <Icon name="heart" size={19} />
              <Badge count={wishlist.length} tone="yellow" />
            </Link>

            <button
              type="button"
              id="cart-anchor"
              onClick={() => setCartOpen(true)}
              aria-label={t('cart')}
              className={cn(iconBtn, 'relative')}
            >
              <Icon name="cart" size={20} />
              <Badge count={cartCount} tone="yellow" />
            </button>
          </div>
        </div>

        {/* mobile search row */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="container-x pb-3">
                <SearchBox autoFocus onNavigate={() => setSearchOpen(false)} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ------------------------------ desktop nav --------------------------- */}
      <nav className="hidden border-b border-cream-300/70 bg-cream-50/70 backdrop-blur dark:border-green-800 dark:bg-green-900/60 lg:block">
        <div className="container-x flex h-12 items-center gap-1 whitespace-nowrap text-base">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'whitespace-nowrap rounded-full px-4 py-1.5 font-semibold transition',
                  isActive
                    ? 'bg-green-700 text-cream-50 dark:bg-green-400 dark:text-green-950'
                    : 'text-ink hover:bg-cream-200 dark:text-green-100 dark:hover:bg-green-800',
                )
              }
            >
              {t(item.key)}
            </NavLink>
          ))}

          {/* categories live in a dropdown so the nav never wraps */}
          <div className="relative" ref={catRef}>
            <button
              type="button"
              onClick={() => setCatOpen((o) => !o)}
              aria-expanded={catOpen}
              aria-haspopup="true"
              className={cn(
                'flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 font-semibold transition',
                catOpen
                  ? 'bg-green-700 text-cream-50 dark:bg-green-400 dark:text-green-950'
                  : 'text-ink hover:bg-cream-200 dark:text-green-100 dark:hover:bg-green-800',
              )}
            >
              <Icon name="grid" size={15} />
              {t('navCategories')}
              <Icon
                name="chevronDown"
                size={14}
                className={cn('transition-transform duration-200', catOpen && 'rotate-180')}
              />
            </button>

            <AnimatePresence>
              {catOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 p-1.5 shadow-lift dark:border-green-700 dark:bg-green-900"
                >
                  {categories.map((c) => (
                    <Link
                      key={c.id}
                      to={`/shop?category=${c.id}`}
                      className="flex items-center gap-3 whitespace-nowrap rounded-xl px-3 py-2.5 text-ink transition hover:bg-cream-200 dark:text-green-100 dark:hover:bg-green-800"
                    >
                      <span
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full"
                        style={{ backgroundColor: `${c.accent}22`, color: c.accent }}
                      >
                        <Icon name="tag" size={14} />
                      </span>
                      <span className="font-medium">{lang === 'bn' ? c.nameBn : c.name}</span>
                    </Link>
                  ))}
                  <Link
                    to="/shop"
                    className="mt-1 flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-green-700 transition hover:bg-yellow-50 dark:text-yellow-400 dark:hover:bg-green-800"
                  >
                    {t('viewAllProducts')}
                    <Icon name="arrowRight" size={13} />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      {/* ------------------------------ mobile menu --------------------------- */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[75] lg:hidden">
            <motion.div
              className="absolute inset-0 bg-green-950/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-cream-50 shadow-lift dark:bg-green-900"
              aria-label={t('menu')}
            >
              <div className="flex items-center justify-between border-b border-cream-300 p-4 dark:border-green-800">
                <Logo size={34} />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={t('close')}
                  className={iconBtn}
                >
                  <Icon name="close" size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                <div className="mb-4">
                  <SearchBox onNavigate={() => setMenuOpen(false)} />
                </div>

                {/* language switch — lives in the drawer on the smallest screens */}
                <button
                  type="button"
                  onClick={toggleLang}
                  className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl border border-cream-300 px-3.5 py-2.5 text-sm font-semibold text-ink transition hover:bg-cream-200 dark:border-green-800 dark:text-green-100 dark:hover:bg-green-800 sm:hidden"
                >
                  {lang === 'en' ? 'বাংলায় দেখুন' : 'View in English'}
                </button>

                <ul className="space-y-1">
                  {NAV.map((item, i) => (
                    <motion.li
                      key={item.to}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i }}
                    >
                      <NavLink
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) =>
                          cn(
                            'flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition',
                            isActive
                              ? 'bg-green-700 text-cream-50 dark:bg-green-400 dark:text-green-950'
                              : 'hover:bg-cream-200 dark:hover:bg-green-800',
                          )
                        }
                      >
                        {t(item.key)}
                        <Icon name="chevronRight" size={16} className="opacity-60" />
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>

                <p className="eyebrow mb-2 mt-6">{t('category')}</p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <Link
                      key={c.id}
                      to={`/shop?category=${c.id}`}
                      className="chip-green"
                    >
                      {lang === 'bn' ? c.nameBn : c.name}
                    </Link>
                  ))}
                </div>

                <p className="eyebrow mb-2 mt-6">{t('helpSupport')}</p>
                <ul className="space-y-1 text-sm">
                  <li>
                    <Link to="/returns" className="block rounded-xl px-3.5 py-2.5 hover:bg-cream-200 dark:hover:bg-green-800">
                      {t('returns')}
                    </Link>
                  </li>
                  <li>
                    <Link to="/privacy" className="block rounded-xl px-3.5 py-2.5 hover:bg-cream-200 dark:hover:bg-green-800">
                      {t('privacy')}
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="border-t border-cream-300 p-4 text-xs text-ink-soft dark:border-green-800 dark:text-green-200">
                <p className="flex items-center gap-2">
                  <Icon name="phone" size={14} className="text-green-800" />
                  {SITE.phoneDisplay}
                </p>
                <p className="mt-1.5 flex items-center gap-2">
                  <Icon name="mail" size={14} className="text-green-800" />
                  {SITE.email}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  )
}

/** Small numeric badge used on the header icons. */
function Badge({ count, tone = 'yellow' }) {
  if (!count) return null
  const tones = {
    yellow: 'bg-yellow-400 text-ink',
    green: 'bg-green-700 text-cream-50 dark:bg-green-400 dark:text-green-950',
  }
  return (
    <motion.span
      key={count}
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={cn(
        'absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 text-[10px] font-bold',
        tones[tone],
      )}
    >
      {count > 99 ? '99+' : count}
    </motion.span>
  )
}
