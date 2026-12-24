import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Icon from '../ui/Icon'
import { useSettings } from '../../context/SettingsContext'
import { useStore } from '../../context/StoreContext'
import { photoUrl } from '../../utils/productArt'
import { formatBDT } from '../../utils/format'

/**
 * HeroSlider — three auto-rotating editorial slides.
 * Includes keyboard arrows, dots and pause-on-hover.
 *
 * Each slide shows a real product photo and a "From ৳…" badge that is
 * derived from the live catalogue, so photo, copy and price always agree.
 */
export default function HeroSlider() {
  const { t, lang } = useSettings()
  const { catalog } = useStore()
  const reduce = useReducedMotion()

  const slides = [
    {
      key: 'craft',
      eyebrow: lang === 'bn' ? 'হাতে তৈরি · সারা দেশ' : 'Handmade · nationwide',
      title: t('hero1Title'),
      text: t('hero1Text'),
      cta: t('shopNow'),
      to: '/shop',
      accent: '#C1602C',
      image: photoUrl('hero-craft.jpg'),
      alt: lang === 'bn' ? 'হাতে বোনা টসর সিল্ক শাড়ি' : 'Handwoven tasar silk sarees',
      /** whole catalogue — this slide introduces the store */
      match: () => true,
    },
    {
      key: 'tangail',
      eyebrow: lang === 'bn' ? 'টাঙ্গাইল তাঁত' : 'Tangail pit loom',
      title: t('hero2Title'),
      text: t('hero2Text'),
      cta: t('shopNow'),
      to: '/shop?category=tangail',
      accent: '#0E5238',
      image: photoUrl('hero-tangail.jpg'),
      alt: lang === 'bn' ? 'টাঙ্গাইলের তাঁতে বুনন' : 'Weaving on a Tangail handloom',
      match: (p) => p.category === 'tangail' && /saree/i.test(p.name),
    },
    {
      key: 'jute',
      eyebrow: lang === 'bn' ? 'সোনালি আঁশ' : 'The golden fibre',
      title: t('hero3Title'),
      text: t('hero3Text'),
      cta: t('exploreCategories'),
      to: '/shop?category=jute',
      accent: '#B08927',
      image: photoUrl('hero-jute.jpg'),
      alt: lang === 'bn' ? 'প্রাকৃতিক পাটের শপার ব্যাগ' : 'Natural jute shopper bag',
      match: (p) => p.category === 'jute',
    },
  ]

  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || reduce) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000)
    return () => clearInterval(id)
  }, [paused, reduce, slides.length])

  const go = (dir) => setIndex((i) => (i + dir + slides.length) % slides.length)
  const slide = slides[index]

  /** Lowest live price in the group this slide talks about. */
  const group = catalog.filter(slide.match)
  const fromPrice = group.length ? Math.min(...group.map((p) => p.price)) : null

  return (
    <section className="container-x pt-5 sm:pt-6" aria-roledescription="carousel" aria-label="Highlights">
      <div
        className="relative overflow-hidden rounded-4xl border border-cream-300 bg-cream-50 shadow-soft dark:border-green-800 dark:bg-green-900"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        tabIndex={-1}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1)
          if (e.key === 'ArrowLeft') go(-1)
        }}
      >
        {/* background wash */}
        <div
          className="absolute inset-0 transition-colors duration-700"
          style={{
            background: `linear-gradient(120deg, ${slide.accent}1f 0%, transparent 52%), radial-gradient(circle at 88% 18%, ${slide.accent}29, transparent 55%)`,
          }}
        />
        <div className="texture-dots absolute inset-0 opacity-35" />

        <div className="relative grid items-center gap-5 p-5 sm:p-6 lg:grid-cols-2 lg:gap-8 lg:p-8">
          {/* copy */}
          <div className="order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.key}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="chip-accent mb-3">
                  <Icon name="sparkles" size={13} />
                  {slide.eyebrow}
                </span>
                <h1 className="text-balance font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink dark:text-cream-50 sm:text-4xl lg:text-[2.6rem]">
                  {slide.title}
                </h1>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink dark:text-green-100 sm:text-base">
                  {slide.text}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link to={slide.to} className="btn-accent">
                    {slide.cta}
                    <Icon name="arrowRight" size={16} />
                  </Link>
                  <Link to="/shop" className="btn-ghost">
                    {t('viewAllProducts')}
                  </Link>
                </div>

                {/* trust row */}
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ink dark:text-green-100">
                  <span className="flex items-center gap-1.5">
                    <Icon name="truck" size={14} className="text-orange-500" />
                    {t('why1Title')}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Icon name="shield" size={14} className="text-orange-500" />
                    {t('why2Title')}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Icon name="leaf" size={14} className="text-orange-500" />
                    {lang === 'bn' ? 'হাতে বোনা' : 'Handmade'}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* product photo */}
          <div className="order-1 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.key + '-art'}
                initial={reduce ? false : { opacity: 0, scale: 0.94, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto max-w-[300px] sm:max-w-[340px]"
              >
                <div className="animate-floaty">
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className="aspect-[5/4] w-full rounded-3xl border border-cream-300 object-cover shadow-lift dark:border-green-700"
                    loading="eager"
                  />
                </div>
                {/* floating price chip — always matches the live catalogue */}
                {fromPrice !== null && (
                  <div className="absolute -bottom-3 left-2 rounded-2xl border border-cream-300 bg-cream-50/95 px-3.5 py-2 shadow-lift backdrop-blur dark:border-green-700 dark:bg-green-900/95">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-orange-600 dark:text-orange-400">
                      {lang === 'bn' ? 'শুরু' : 'From'}
                    </p>
                    <p className="font-display text-lg font-bold text-ink dark:text-cream-50">
                      {formatBDT(fromPrice, lang)}
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* controls */}
        <div className="relative flex items-center justify-between gap-3 px-5 pb-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2" role="tablist" aria-label="Slides">
            {slides.map((s, i) => (
              <button
                key={s.key}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? 'w-7 bg-orange-500' : 'w-2 bg-ink-mute/40 hover:bg-ink-mute/70'
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="grid h-8 w-8 place-items-center rounded-full border border-cream-300 bg-cream-50/80 transition hover:bg-cream-200 dark:border-green-700 dark:bg-green-900/80 dark:hover:bg-green-800"
            >
              <Icon name="chevronLeft" size={16} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next slide"
              className="grid h-8 w-8 place-items-center rounded-full border border-cream-300 bg-cream-50/80 transition hover:bg-cream-200 dark:border-green-700 dark:bg-green-900/80 dark:hover:bg-green-800"
            >
              <Icon name="chevronRight" size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
