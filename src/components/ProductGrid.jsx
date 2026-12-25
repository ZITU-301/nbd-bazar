import { motion, useReducedMotion } from 'framer-motion'
import ProductCard from './ProductCard'
import { staggerContainer } from './ui/Reveal'
import { cn } from '../utils/format'

/**
 * ProductGrid — staggered grid of ProductCards.
 * Uses `whileInView` so cards animate in as the user scrolls.
 */
export default function ProductGrid({ products = [], className = '', eagerCount = 0 }) {
  const reduce = useReducedMotion()

  if (!products.length) return null

  return (
    <motion.div
      variants={reduce ? undefined : staggerContainer}
      initial={reduce ? undefined : 'hidden'}
      whileInView={reduce ? undefined : 'show'}
      viewport={{ once: true, amount: 0.05 }}
      className={cn('grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4', className)}
    >
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} eager={i < eagerCount} />
      ))}
    </motion.div>
  )
}
