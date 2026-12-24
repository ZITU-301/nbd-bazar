import { Link } from 'react-router-dom'
import Icon from './Icon'

/**
 * Breadcrumbs — `items` is an array of { label, to }.
 * The last item is rendered as the current page.
 */
export default function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ink-soft dark:text-green-200">
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              {last || !item.to ? (
                <span aria-current="page" className="font-semibold text-ink dark:text-green-50">
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} className="link-underline transition hover:text-orange-600">
                  {item.label}
                </Link>
              )}
              {!last && <Icon name="chevronRight" size={13} className="opacity-50" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
