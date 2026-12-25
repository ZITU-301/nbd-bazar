import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Icon from '../ui/Icon'
import LazyImage from '../ui/LazyImage'
import SectionHeading from '../ui/SectionHeading'
import { useStore } from '../../context/StoreContext'
import { useSettings } from '../../context/SettingsContext'
import { photoUrl, svgToDataUri, productArtSvg } from '../../utils/productArt'
import { staggerContainer, staggerItem } from '../ui/Reveal'

/** Category tiles — big photo cards, one per aisle. */
export default function CategoryGrid() {
  const { categories, catalog } = useStore()
  const { t, lang } = useSettings()
  const reduce = useReducedMotion()

  return (
    <section className="container-x section">
      <SectionHeading
        eyebrow={lang === 'bn' ? 'ঘুরে দেখুন' : 'Browse'}
        title={t('exploreCategories')}
        subtitle={lang === 'bn' ? 'ছয়টি গলি, প্রতিটিতে আলাদা কারুশিল্প।' : 'Six aisles, each with its own craft.'}
        action={
          <Link to="/shop" className="btn-ghost shrink-0">
            {t('viewAllProducts')}
            <Icon name="arrowRight" size={15} />
          </Link>
        }
      />

      <motion.div
        variants={reduce ? undefined : staggerContainer}
        initial={reduce ? undefined : 'hidden'}
        whileInView={reduce ? undefined : 'show'}
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
      >
        {categories.map((c) => {
          const count = catalog.filter((p) => p.category === c.id).length
          const src = c.image
            ? photoUrl(c.image)
            : svgToDataUri(productArtSvg({ id: `cat-${c.id}`, category: c.id, accent: c.accent }, 2, 400))
          const name = lang === 'bn' ? c.nameBn : c.name

          return (
            <motion.div key={c.id} variants={reduce ? undefined : staggerItem}>
              <Link
                to={`/shop?category=${c.id}`}
                className="card group relative flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <LazyImage
                  src={src}
                  alt={name}
                  ratio="4/5"
                  className="rounded-t-2xl"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <span
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 rounded-t-2xl"
                  style={{ background: 'linear-gradient(to top, rgba(6,33,24,0.92), rgba(6,33,24,0))' }}
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                  <span className="min-w-0">
                    <span className="block truncate font-display text-base font-bold text-cream-50">
                      {name}
                    </span>
                    <span className="mt-0.5 block text-xs font-medium text-cream-100/80">
                      {count} {lang === 'bn' ? 'পণ্য' : 'items'}
                    </span>
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-yellow-400 text-ink transition-transform duration-300 group-hover:translate-x-0.5">
                    <Icon name="arrowRight" size={15} />
                  </span>
                </span>
              </Link>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
