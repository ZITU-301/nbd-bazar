import Icon from './Icon'

/** Accessible quantity stepper used in the cart, drawer and product page. */
export default function QuantityStepper({ value, onChange, min = 1, max = 99, size = 'md' }) {
  const dims = size === 'sm' ? 'h-8 text-sm' : 'h-10'
  const btn = size === 'sm' ? 'w-8' : 'w-10'

  const set = (n) => onChange(Math.max(min, Math.min(max, n)))

  return (
    <div
      className={`inline-flex items-center overflow-hidden rounded-full border border-cream-300 bg-cream-50 dark:border-green-700 dark:bg-green-900 ${dims}`}
    >
      <button
        type="button"
        onClick={() => set(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={`grid ${btn} h-full place-items-center text-ink-soft transition hover:bg-cream-200 disabled:opacity-40 dark:hover:bg-green-800`}
      >
        <Icon name="minus" size={15} />
      </button>
      <input
        type="text"
        inputMode="numeric"
        value={value}
        onChange={(e) => {
          const n = parseInt(e.target.value.replace(/\D/g, ''), 10)
          set(Number.isNaN(n) ? min : n)
        }}
        aria-label="Quantity"
        className="w-9 border-0 bg-transparent text-center text-sm font-semibold outline-none"
      />
      <button
        type="button"
        onClick={() => set(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={`grid ${btn} h-full place-items-center text-ink-soft transition hover:bg-cream-200 disabled:opacity-40 dark:hover:bg-green-800`}
      >
        <Icon name="plus" size={15} />
      </button>
    </div>
  )
}
