import Icon from '../ui/Icon'
import Rating from '../ui/Rating'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { useSettings } from '../../context/SettingsContext'
import seedData from '../../data/products.json'

const AVATAR_TONES = [
  'bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-200',
  'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100',
  'bg-cream-200 text-green-900 dark:bg-green-700 dark:text-cream-50',
]

/** Social proof: real-looking reviews stored with the catalogue. */
export default function ReviewsSection() {
  const { t, lang, L } = useSettings()
  const reviews = seedData.reviews

  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
  const total = reviews.length

  return (
    <section className="container-x section">
      <SectionHeading
        eyebrow={lang === 'bn' ? 'ক্রেতার কথা' : 'Social proof'}
        title={t('reviewsTitle')}
        subtitle={t('reviewsSub')}
        center
      />

      {/* summary pill */}
      <Reveal className="mb-8 flex justify-center">
        <div className="card flex flex-wrap items-center justify-center gap-5 px-6 py-4">
          <div className="text-center">
            <div className="font-display text-3xl font-extrabold text-green-900 dark:text-green-50">
              {avg.toFixed(1)}
            </div>
            <Rating value={avg} size={14} />
          </div>
          <span className="hidden h-10 w-px bg-cream-300 dark:bg-green-700 sm:block" />
          <p className="text-sm text-ink-soft dark:text-green-200">
            {t('basedOn', { n: total })}
            <br />
            <span className="text-xs">
              {lang === 'bn' ? '৬৪ জেলার ক্রেতা' : 'Shoppers from all 64 districts'}
            </span>
          </p>
        </div>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r, i) => (
          <Reveal key={r.id} delay={i * 0.06}>
            <figure className="card flex h-full flex-col p-5">
              <Rating value={r.rating} size={15} />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft dark:text-green-100">
                “{lang === 'bn' ? r.textBn : r.text}”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3 border-t border-dashed border-cream-300 pt-4 dark:border-green-700">
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold ${AVATAR_TONES[i % 3]}`}
                >
                  {(lang === 'bn' ? r.nameBn : r.name).charAt(0)}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">
                    {lang === 'bn' ? r.nameBn : r.name}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-ink-mute">
                    <Icon name="pin" size={12} />
                    {r.city}
                  </span>
                </span>
                <Icon name="checkCircle" size={18} className="ml-auto shrink-0 text-green-500" />
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
