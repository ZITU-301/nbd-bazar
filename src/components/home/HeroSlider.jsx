import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Icon from '../ui/Icon'
import { useSettings } from '../../context/SettingsContext'
import { svgToDataUri, productArtSvg } from '../../utils/productArt'
import { useStore } from '../../context/StoreContext'

/** Hero artwork is generated SVG, matching the product illustration style. */
const art = (seed, category, accent) =>
  svgToDataUri(productArtSvg({ id: seed, category, accent }, 0, 640))

/**
 * HeroSlider — three auto-rotating editorial slides.
 * Includes keyboard arrows, dots and pause-on-hover.
 */
export default function HeroSlider() {
  const { t, lang } = useSettings()
  const { categories } = useStore()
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
      category: 'tasar',
      image: art('hero-craft', 'tasar', '#C1602C'),
    },
    {
      key: 'tangail',
      eyebrow: lang === 'bn' ? 'টাঙ্গাইল তাঁত' : 'Tangail pit loom',
      title: t('hero2Title'),
      text: t('hero2Text'),
      cta: t('shopNow'),
      to: '/shop?category=tangail',
      accent: '#0E5238',
      category: 'tangail',
      image: art('hero-tangail', 'tangail', '#0E5238'),
    },
    {
      key: 'jute',
      eyebrow: lang === 'bn' ? 'সোনালি আঁশ' : 'The golden fibre',
      title: t('hero3Title'),
      text: t('hero3Text'),
      cta: t('exploreCategories'),
      to: '/shop?category=jute',
      accent: '#B08927',
      category: 'jute',
      image: art('hero-jute', 'jute', '#B08927'),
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

  return (
    <section className="container-x pt-5 sm:pt-8" aria-roledescription="carousel" aria-label="Highlights">
      <div
        className="relative overflow-hidden rounded-4xl border border-cream-300 shadow-soft dark:border-green-800"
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
            background: `linear-gradient(120deg, ${slide.accent}22 0%, transparent 55%), radial-gradient(circle at 88% 18%, ${slide.accent}33, transparent 55%)`,
          }}
        />
        <div className="texture-dots absolute inset-0 opacity-60" />

        <div className="relative grid items-center gap-6 p-5 sm:p-8 lg:grid-cols-2 lg:gap-4 lg:p-11">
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
                <h1 className="text-balance font-display text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
                  {slide.title}
                </h1>
                <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-ink-soft dark:text-green-200 sm:text-base">
                  {slide.text}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link to={slide.to} className="btn-accent">
                    {slide.cta}
                    <Icon name="arrowRight" size={16} />
                  </Link>
                  <Link to="/shop" className="btn-ghost">
                    {t('viewAllProducts')}
                  </Link>
                </div>

                {/* trust row */}
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ink-soft dark:text-green-200">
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

          {/* artwork */}
          <div className="order-1 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.key + '-art'}
                initial={reduce ? false : { opacity: 0, scale: 0.94, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto max-w-[340px] sm:max-w-[400px]"
              >
                <div className="animate-floaty">
                  <img
                    src={slide.image}
                    alt=""
                    className="w-full rounded-3xl border border-cream-300 shadow-lift dark:border-green-700"
                    loading="eager"
                  />
                </div>
                {/* floating price chip */}
                <div className="absolute -bottom-3 left-2 rounded-2xl border border-cream-300 bg-cream-50/95 px-3.5 py-2 shadow-lift backdrop-blur dark:border-green-700 dark:bg-green-900/95">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-orange-600 dark:text-orange-400">
                    {lang === 'bn' ? 'শুরু' : 'From'}
                  </p>
                  <p className="font-display text-lg font-bold">৳690</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* controls */}
        <div className="relative flex items-center justify-between gap-3 px-5 pb-5 sm:px-8 lg:px-11">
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
              className="grid h-9 w-9 place-items-center rounded-full border border-cream-300 bg-cream-50/80 transition hover:bg-cream-200 dark:border-green-700 dark:bg-green-900/80 dark:hover:bg-green-800"
            >
              <Icon name="chevronLeft" size={17} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next slide"
              className="grid h-9 w-9 place-items-center rounded-full border border-cream-300 bg-cream-50/80 transition hover:bg-cream-200 dark:border-green-700 dark:bg-green-900/80 dark:hover:bg-green-800"
            >
              <Icon name="chevronRight" size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
