import Icon from './Icon'
import { cn } from '../../utils/format'

/**
 * Rating — star display with fractional support.
 * `interactive` turns it into an accessible radio-style picker.
 */
export default function Rating({ value = 0, size = 15, count, className = '', interactive = false, onChange }) {
  const stars = [1, 2, 3, 4, 5]

  if (interactive) {
    return (
      <div className={cn('flex items-center gap-1', className)} role="radiogroup" aria-label="Rating">
        {stars.map((s) => (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={value === s}
            aria-label={`${s} star${s > 1 ? 's' : ''}`}
            onClick={() => onChange?.(s)}
            className="rounded p-0.5 transition hover:scale-110 active:scale-95"
          >
            <Icon
              name="star"
              size={size + 8}
              strokeWidth={1.4}
              className={s <= value ? 'text-orange-500' : 'text-ink-mute/50'}
              style={s <= value ? { fill: 'currentColor' } : undefined}
            />
          </button>
        ))}
      </div>
    )
  }

  return (
    <span className={cn('inline-flex items-center gap-1', className)}>
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {stars.map((s) => {
          const fillPct = Math.max(0, Math.min(1, value - (s - 1))) * 100
          return (
            <span key={s} className="relative inline-block" style={{ width: size, height: size }}>
              <Icon name="star" size={size} strokeWidth={1.6} className="absolute inset-0 text-ink-mute/40" />
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fillPct}%` }}>
                <Icon
                  name="star"
                  size={size}
                  strokeWidth={1.6}
                  className="text-orange-500"
                  style={{ fill: 'currentColor' }}
                />
              </span>
            </span>
          )
        })}
      </span>
      <span className="sr-only">{value} out of 5 stars</span>
      {typeof count === 'number' && (
        <span className="text-xs font-medium text-ink-soft dark:text-green-200">
          {value.toFixed(1)}
          {count >= 0 && ` (${count})`}
        </span>
      )}
    </span>
  )
}
