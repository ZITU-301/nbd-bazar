import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'
import { useStore } from '../../context/StoreContext'
import { useSettings } from '../../context/SettingsContext'
import { svgToDataUri, productArtSvg } from '../../utils/productArt'
import { staggerContainer, staggerItem } from '../ui/Reveal'

/** Category tiles — each tile uses the same generated SVG art system. */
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
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
      >
        {categories.map((c) => {
          const count = catalog.filter((p) => p.category === c.id).length
          return (
            <motion.div key={c.id} variants={reduce ? undefined : staggerItem}>
              <Link
                to={`/shop?category=${c.id}`}
                className="card group flex h-full flex-col items-center gap-2.5 p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="overflow-hidden rounded-2xl">
                  <img
                    src={svgToDataUri(productArtSvg({ id: `cat-${c.id}`, category: c.id, accent: c.accent }, 2, 200))}
                    alt=""
                    loading="lazy"
                    className="h-20 w-20 transition-transform duration-500 group-hover:scale-110"
                  />
                </span>
                <span className="text-sm font-semibold leading-tight">
                  {lang === 'bn' ? c.nameBn : c.name}
                </span>
                <span className="text-[11px] text-ink-mute">
                  {count} {lang === 'bn' ? 'পণ্য' : 'items'}
                </span>
              </Link>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
