import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../ui/Logo'
import Icon from '../ui/Icon'
import { useSettings } from '../../context/SettingsContext'
import { useToast } from '../../context/ToastContext'
import { SITE } from '../../data/site'

export default function Footer() {
  const { t, lang } = useSettings()
  const { toast } = useToast()
  const [email, setEmail] = useState('')

  const year = new Date().getFullYear()

  const onSubscribe = (e) => {
    e.preventDefault()
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    if (!ok) {
      toast(t('invalidEmail'), { type: 'error' })
      return
    }
    toast(t('subscribed'), { type: 'success' })
    setEmail('')
  }

  const quick = [
    { to: '/shop', label: t('shop') },
    { to: '/wishlist', label: t('wishlist') },
    { to: '/compare', label: t('compare') },
    { to: '/track', label: t('track') },
    { to: '/admin', label: t('demoAdmin') },
  ]

  const help = [
    { to: '/faq', label: t('faq') },
    { to: '/returns', label: t('returns') },
    { to: '/privacy', label: t('privacy') },
    { to: '/about', label: t('about') },
    { to: '/contact', label: t('contact') },
  ]

  return (
    <footer className="mt-16 border-t border-cream-300 bg-green-700 text-cream-100 dark:border-green-800 dark:bg-green-950">
      {/* newsletter strip */}
      <div className="border-b border-white/10">
        <div className="container-x flex flex-col gap-5 py-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <h3 className="text-2xl font-bold text-cream-50">{t('newsletterTitle')}</h3>
            <p className="mt-2 text-base text-cream-100/75">{t('newsletterText')}</p>
          </div>
          <form onSubmit={onSubscribe} className="flex w-full max-w-md gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('newsletterPlaceholder')}
              aria-label={t('newsletterPlaceholder')}
              className="w-full rounded-full border border-white/15 bg-white/10 px-4 py-3 text-base text-cream-50 outline-none placeholder:text-cream-100/50 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30"
            />
            <button type="submit" className="btn-accent shrink-0">
              {t('subscribe')}
            </button>
          </form>
        </div>
      </div>

      {/* link columns */}
      <div className="container-x grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="[&_span]:!text-cream-50">
            <Logo size={40} />
          </div>
          <p className="mt-4 max-w-xs text-base leading-relaxed text-cream-100/70">{t('footerAbout')}</p>
          <div className="mt-5 flex gap-2">
            {['facebook', 'instagram', 'youtube', 'whatsapp'].map((s) => (
              <a
                key={s}
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label={s}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-cream-50 transition hover:bg-yellow-400 hover:text-ink"
              >
                <Icon name={s} size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-yellow-400">{t('quickLinks')}</h4>
          <ul className="mt-4 space-y-2.5 text-base">
            {quick.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-cream-100/75 transition hover:text-yellow-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-yellow-400">{t('helpSupport')}</h4>
          <ul className="mt-4 space-y-2.5 text-base">
            {help.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-cream-100/75 transition hover:text-yellow-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-yellow-400">{t('getInTouch')}</h4>
          <ul className="mt-4 space-y-3 text-base text-cream-100/75">
            <li className="flex gap-2.5">
              <Icon name="pin" size={17} className="mt-0.5 shrink-0 text-yellow-400" />
              <span>{lang === 'bn' ? SITE.addressBn : SITE.address}</span>
            </li>
            <li className="flex gap-2.5">
              <Icon name="phone" size={17} className="shrink-0 text-yellow-400" />
              <a href={`tel:${SITE.phone}`} className="transition hover:text-yellow-400">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Icon name="mail" size={17} className="shrink-0 text-yellow-400" />
              <a href={`mailto:${SITE.email}`} className="transition hover:text-yellow-400">
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Icon name="clock" size={17} className="shrink-0 text-yellow-400" />
              <span>{lang === 'bn' ? SITE.hoursBn : SITE.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-cream-100/60 sm:flex-row">
          <p>
            © {year} {lang === 'bn' ? SITE.nameBn : SITE.name}. {t('allRightsReserved')}
          </p>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <Icon name="heart" size={13} className="text-yellow-400" />
              {t('madeIn')}
            </span>
            <span className="hidden h-3 w-px bg-white/20 sm:block" />
            <span className="flex items-center gap-2">
              {t('paymentsAccepted')}:
              <span className="rounded bg-white/10 px-2 py-0.5 font-semibold">COD</span>
              <span className="rounded bg-white/10 px-2 py-0.5 font-semibold">bKash</span>
              <span className="rounded bg-white/10 px-2 py-0.5 font-semibold">Nagad</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
