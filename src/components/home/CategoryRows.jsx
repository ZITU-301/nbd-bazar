import { Link } from 'react-router-dom'
import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'
import ProductGrid from '../ProductGrid'
import { useStore } from '../../context/StoreContext'
import { useSettings } from '../../context/SettingsContext'

/** Category rows — a curated row of products for a few key aisles. */
const ROW_CATEGORIES = ['tangail', 'jute', 'tea']

export default function CategoryRows() {
  const { catalog, categories } = useStore()
  const { t, lang } = useSettings()

  const rows = ROW_CATEGORIES.map((id) => {
    const cat = categories.find((c) => c.id === id)
    const items = catalog.filter((p) => p.category === id).slice(0, 4)
    return cat && items.length ? { cat, items } : null
  }).filter(Boolean)

  if (!rows.length) return null

  return (
    <>
      {rows.map(({ cat, items }) => (
        <section key={cat.id} className="container-x section pt-0">
          <SectionHeading
            eyebrow={t('shopByCategory')}
            title={lang === 'bn' ? cat.nameBn : cat.name}
            subtitle={t('shopByCategorySub')}
            action={
              <Link to={`/shop?category=${cat.id}`} className="btn-ghost shrink-0">
                {t('viewAllProducts')}
                <Icon name="arrowRight" size={15} />
              </Link>
            }
          />
          <ProductGrid products={items} />
        </section>
      ))}
    </>
  )
}
