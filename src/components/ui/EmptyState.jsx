import { Link } from 'react-router-dom'
import Icon from './Icon'

/** Friendly empty state used by cart, wishlist, compare, orders and 404s. */
export default function EmptyState({ icon = 'box', title, text, actionLabel, actionTo, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-cream-300 bg-cream-50/60 px-6 py-14 text-center dark:border-green-700 dark:bg-green-900/40">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300">
        <Icon name={icon} size={30} />
      </span>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      {text && <p className="mt-1.5 max-w-md text-sm text-ink-soft dark:text-green-200">{text}</p>}
      {actionLabel &&
        (actionTo ? (
          <Link to={actionTo} className="btn-primary mt-5">
            {actionLabel}
            <Icon name="arrowRight" size={16} />
          </Link>
        ) : (
          <button type="button" onClick={onAction} className="btn-primary mt-5">
            {actionLabel}
          </button>
        ))}
    </div>
  )
}
