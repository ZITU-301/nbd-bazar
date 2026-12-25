import { NavLink } from 'react-router-dom'
import Icon from '../ui/Icon'
import { useStore } from '../../context/StoreContext'
import { useSettings } from '../../context/SettingsContext'
import { cn } from '../../utils/format'

/**
 * BottomNav — thumb-friendly navigation for mobile screens.
 * The cart button opens the drawer instead of navigating.
 */
export default function BottomNav() {
  const { cartCount, wishlist, setCartOpen } = useStore()
  const { t } = useSettings()

  const items = [
    { to: '/', icon: 'home', label: t('home'), end: true },
    { to: '/shop', icon: 'store', label: t('shop') },
    { type: 'cart', icon: 'cart', label: t('cart'), count: cartCount },
    { to: '/wishlist', icon: 'heart', label: t('wishlist'), count: wishlist.length },
    { to: '/track', icon: 'package', label: t('track') },
  ]

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-[65] border-t border-cream-300 bg-cream-50/95 backdrop-blur-lg dark:border-green-800 dark:bg-green-900/95 lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      aria-label={t('menu')}
    >
      <ul className="grid grid-cols-5">
        {items.map((item) => {
          const content = (
            <>
              <span className="relative">
                <Icon name={item.icon} size={21} />
                {item.count > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-yellow-400 px-1 text-[9px] font-bold text-ink">
                    {item.count > 9 ? '9+' : item.count}
                  </span>
                )}
              </span>
              <span className="mt-0.5 text-[10px] font-medium leading-tight">{item.label}</span>
            </>
          )

          if (item.type === 'cart') {
            return (
              <li key="cart">
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="flex w-full flex-col items-center justify-center gap-0.5 py-2.5 text-ink-soft transition active:scale-95 dark:text-green-200"
                >
                  {content}
                </button>
              </li>
            )
          }

          return (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'flex flex-col items-center justify-center gap-0.5 py-2.5 transition active:scale-95',
                    isActive
                      ? 'font-semibold text-green-700 dark:text-yellow-400'
                      : 'text-ink-soft dark:text-green-200',
                  )
                }
              >
                {content}
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
