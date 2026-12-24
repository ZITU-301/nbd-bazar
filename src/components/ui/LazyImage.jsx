import { useState } from 'react'
import { cn } from '../../utils/format'

/**
 * LazyImage — lazy-loaded image with a shimmer placeholder and a soft fade-in.
 * Used for every product image so the catalogue stays fast on mobile data.
 */
export default function LazyImage({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  eager = false,
  ratio = 'square',
}) {
  const [loaded, setLoaded] = useState(false)

  const ratios = {
    square: 'aspect-square',
    '4/3': 'aspect-[4/3]',
    '3/4': 'aspect-[3/4]',
    wide: 'aspect-[16/9]',
    none: '',
  }

  return (
    <div className={cn('relative overflow-hidden bg-cream-200 dark:bg-green-800', ratios[ratio], className)}>
      {!loaded && <div className="skeleton absolute inset-0" aria-hidden="true" />}
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable="false"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={cn(
          'h-full w-full object-cover transition-opacity duration-500',
          loaded ? 'opacity-100' : 'opacity-0',
          imgClassName,
        )}
      />
    </div>
  )
}
