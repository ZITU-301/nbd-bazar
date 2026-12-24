import { Link } from 'react-router-dom'
import Icon from '../ui/Icon'
import LazyImage from '../ui/LazyImage'
import QuantityStepper from '../ui/QuantityStepper'
import { useStore } from '../../context/StoreContext'
import { useSettings } from '../../context/SettingsContext'
import { formatBDT } from '../../utils/format'
import { productImage } from '../../utils/productArt'

/** One row in the cart — used by both the drawer and the cart page. */
export default function CartLine({ line, onNavigate }) {
  const { lang, t, L } = useSettings()
  const { updateQty, removeFromCart } = useStore()
  const p = line.product

  return (
    <div className="flex gap-3 py-3">
      <Link
        to={`/product/${p.slug}`}
        onClick={onNavigate}
        className="shrink-0 overflow-hidden rounded-xl"
      >
        <LazyImage
          src={productImage(p, 0)}
          alt={L(p, 'name')}
          className="h-20 w-20 rounded-xl"
          ratio="none"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              to={`/product/${p.slug}`}
              onClick={onNavigate}
              className="line-clamp-2 text-sm font-semibold leading-snug transition hover:text-orange-600"
            >
              {L(p, 'name')}
            </Link>
            <p className="mt-0.5 text-xs text-ink-soft dark:text-green-200">
              {[line.color, line.size].filter(Boolean).join(' · ')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => removeFromCart(line.lineId)}
            aria-label={t('remove')}
            className="rounded-full p-1.5 text-ink-mute transition hover:bg-orange-50 hover:text-orange-600 dark:hover:bg-green-800"
          >
            <Icon name="trash" size={15} />
          </button>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <QuantityStepper
            value={line.qty}
            max={p.stock}
            size="sm"
            onChange={(n) => updateQty(line.lineId, n)}
          />
          <div className="text-right">
            <div className="text-sm font-bold text-green-900 dark:text-green-50">
              {formatBDT(p.price * line.qty, lang)}
            </div>
            {line.qty > 1 && (
              <div className="text-[11px] text-ink-mute">
                {formatBDT(p.price, lang)} × {line.qty}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
