import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { useSettings } from '../../context/SettingsContext'

/** Four reasons-to-buy cards. */
export default function WhyChooseUs() {
  const { t, lang } = useSettings()

  const items = [
    { icon: 'truck', title: t('why1Title'), text: t('why1Text'), tone: 'bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300' },
    { icon: 'refresh', title: t('why2Title'), text: t('why2Text'), tone: 'bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-200' },
    { icon: 'leaf', title: t('why3Title'), text: t('why3Text'), tone: 'bg-cream-200 text-green-800 dark:bg-green-700 dark:text-cream-50' },
    { icon: 'clock', title: t('why4Title'), text: t('why4Text'), tone: 'bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300' },
  ]

  return (
    <section className="relative overflow-hidden">
      <div className="texture-dots absolute inset-0 opacity-50" />
      <div className="container-x section relative">
        <SectionHeading
          eyebrow={lang === 'bn' ? 'ভরসা' : 'Our promise'}
          title={t('whyTitle')}
          subtitle={t('whySub')}
          center
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.07}>
              <div className="card group h-full p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${item.tone}`}>
                  <Icon name={item.icon} size={23} />
                </span>
                <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft dark:text-green-200">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
