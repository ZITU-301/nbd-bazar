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
      accent: '#0F5132',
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
      accent: '#0C4229',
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
      accent: '#96700A',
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
    <section className="relative w-full" aria-roledescription="carousel" aria-label="Highlights">
      <div
        className="relative isolate overflow-hidden bg-green-950"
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
        {/* full-bleed background photo */}
        <AnimatePresence mode="wait">
          <motion.img
            key={slide.key + '-bg'}
            src={slide.image}
            alt={slide.alt}
            loading="eager"
            initial={reduce ? false : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        {/* legibility wash + brand tint */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(100deg, ${slide.accent}cc 0%, rgba(6,33,24,0.86) 42%, rgba(6,33,24,0.34) 100%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 via-transparent to-green-950/25" />
        <div className="texture-dots absolute inset-0 opacity-20" />

        {/* copy */}
        <div className="container-x relative flex min-h-[520px] flex-col justify-center py-12 sm:min-h-[580px] lg:min-h-[660px] lg:py-16 xl:min-h-[700px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.key}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <span className="chip-accent mb-4">
                <Icon name="sparkles" size={13} />
                {slide.eyebrow}
              </span>
              <h1 className="text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-cream-50 sm:text-5xl lg:text-6xl xl:text-7xl">
                {slide.title}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-cream-100/90 sm:text-lg">
                {slide.text}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link to={slide.to} className="btn-accent">
                  {slide.cta}
                  <Icon name="arrowRight" size={16} />
                </Link>
                <Link
                  to="/shop"
                  className="btn border border-cream-50/40 text-cream-50 hover:bg-cream-50/15"
                >
                  {t('viewAllProducts')}
                </Link>
                {/* live "From ৳" price — always matches the catalogue */}
                {fromPrice !== null && (
                  <span className="inline-flex items-baseline gap-2 rounded-full border border-cream-50/25 bg-cream-50/10 px-4 py-2 backdrop-blur">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-yellow-300">
                      {lang === 'bn' ? 'শুরু' : 'From'}
                    </span>
                    <span className="font-display text-lg font-bold text-cream-50">
                      {formatBDT(fromPrice, lang)}
                    </span>
                  </span>
                )}
              </div>

              {/* trust row */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-cream-100">
                <span className="flex items-center gap-1.5">
                  <Icon name="truck" size={15} className="text-yellow-400" />
                  {t('why1Title')}
                </span>
                <span className="flex items-center gap-1.5">
                  <Icon name="shield" size={15} className="text-yellow-400" />
                  {t('why2Title')}
                </span>
                <span className="flex items-center gap-1.5">
                  <Icon name="leaf" size={15} className="text-yellow-400" />
                  {lang === 'bn' ? 'হাতে বোনা' : 'Handmade'}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* controls */}
        <div className="container-x relative flex items-center justify-between gap-3 pb-5">
          <div className="flex items-center gap-2" role="tablist" aria-label="Slides">
            {slides.map((s, i) => (
              <button
                key={s.key}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-yellow-400' : 'w-2.5 bg-cream-50/45 hover:bg-cream-50/80'
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="grid h-10 w-10 place-items-center rounded-full border border-cream-50/35 bg-cream-50/10 text-cream-50 backdrop-blur transition hover:bg-cream-50/25"
            >
              <Icon name="chevronLeft" size={17} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next slide"
              className="grid h-10 w-10 place-items-center rounded-full border border-cream-50/35 bg-cream-50/10 text-cream-50 backdrop-blur transition hover:bg-cream-50/25"
            >
              <Icon name="chevronRight" size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
