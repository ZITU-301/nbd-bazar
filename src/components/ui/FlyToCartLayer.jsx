import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FLY_EVENT } from '../../utils/flyToCart'

/**
 * FlyToCartLayer — listens for the fly event and animates a small product
 * thumbnail from the clicked button to the header cart icon.
 */
export default function FlyToCartLayer() {
  const [flies, setFlies] = useState([])
  const reduce = useReducedMotion()

  useEffect(() => {
    const onFly = (e) => {
      const { x, y, image } = e.detail || {}
      const anchor = document.getElementById('cart-anchor')
      if (!anchor) return
      const target = anchor.getBoundingClientRect()
      const id = Date.now() + Math.random()
      setFlies((list) => [
        ...list,
        {
          id,
          image,
          from: { x, y },
          to: { x: target.left + target.width / 2, y: target.top + target.height / 2 },
        },
      ])
      setTimeout(() => setFlies((list) => list.filter((f) => f.id !== id)), 900)
      // Give the header badge a little bounce
      anchor.classList.remove('animate-badge-bounce')
      requestAnimationFrame(() => anchor.classList.add('animate-badge-bounce'))
      setTimeout(() => anchor.classList.remove('animate-badge-bounce'), 600)
    }
    window.addEventListener(FLY_EVENT, onFly)
    return () => window.removeEventListener(FLY_EVENT, onFly)
  }, [])

  if (reduce) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[95]" aria-hidden="true">
      <AnimatePresence>
        {flies.map((f) => (
          <motion.img
            key={f.id}
            src={f.image}
            alt=""
            className="absolute h-14 w-14 rounded-full border-2 border-yellow-400 object-cover shadow-lift"
            initial={{ left: f.from.x - 28, top: f.from.y - 28, opacity: 1, scale: 1 }}
            animate={{
              left: [f.from.x - 28, (f.from.x + f.to.x) / 2 - 28, f.to.x - 28],
              top: [f.from.y - 28, Math.min(f.from.y, f.to.y) - 90, f.to.y - 28],
              scale: [1, 0.7, 0.15],
              opacity: [1, 1, 0.2],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.3, 0, 0.7, 1] }}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
