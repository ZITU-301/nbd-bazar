import { useState } from 'react'
import Icon from '../components/ui/Icon'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import { useSettings } from '../context/SettingsContext'
import { useToast } from '../context/ToastContext'
import { SITE } from '../data/site'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Contact — a client-only contact form (no backend). Submitting just shows a
 * success toast, but the fields are fully validated so it feels real.
 */
export default function Contact() {
  const { t, lang } = useSettings()
  const { toast } = useToast()

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2)
      next.name = lang === 'bn' ? 'আপনার নাম লিখুন।' : 'Please enter your name.'
    if (!EMAIL_RE.test(form.email.trim()))
      next.email = t('invalidEmail')
    if (form.message.trim().length < 10)
      next.message = lang === 'bn' ? 'কমপক্ষে ১০ অক্ষরের বার্তা লিখুন।' : 'Please write at least 10 characters.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    toast(t('messageSent'), { type: 'success' })
    setForm({ name: '', email: '', subject: '', message: '' })
    setErrors({})
  }

  const cards = [
    { icon: 'pin', label: t('findUs'), value: lang === 'bn' ? SITE.addressBn : SITE.address, href: null },
    { icon: 'phone', label: t('callUs'), value: SITE.phoneDisplay, href: `tel:${SITE.phone}` },
    { icon: 'mail', label: t('emailUs'), value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: 'clock', label: t('hours'), value: lang === 'bn' ? SITE.hoursBn : SITE.hours, href: null },
  ]

  return (
    <div className="container-x py-6 sm:py-9">
      <Breadcrumbs items={[{ label: t('home'), to: '/' }, { label: t('contactTitle') }]} />

      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold sm:text-3xl">{t('contactTitle')}</h1>
        <p className="mt-2 text-sm text-ink-soft dark:text-green-200 sm:text-base">
          {lang === 'bn'
            ? 'প্রশ্ন, সহায়তা বা অর্ডারের খবর — আমরা এক কর্মদিবসে উত্তর দিই।'
            : 'Questions, support or an order update — we reply within one working day.'}
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
        {/* info cards */}
        <div className="space-y-3">
          {cards.map((c) => (
            <div key={c.label} className="card flex items-start gap-3.5 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300">
                <Icon name={c.icon} size={20} />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-green-200">
                  {c.label}
                </p>
                {c.href ? (
                  <a href={c.href} className="mt-0.5 block break-words text-sm font-medium hover:text-orange-600">
                    {c.value}
                  </a>
                ) : (
                  <p className="mt-0.5 text-sm font-medium">{c.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* form */}
        <form onSubmit={onSubmit} noValidate className="card p-5 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="label">
                {t('yourName')} <span className="text-orange-500">*</span>
              </label>
              <input
                id="c-name"
                type="text"
                value={form.name}
                onChange={set('name')}
                placeholder={t('yourName')}
                aria-invalid={Boolean(errors.name)}
                className="input"
              />
              {errors.name && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="c-email" className="label">
                {t('yourEmail')} <span className="text-orange-500">*</span>
              </label>
              <input
                id="c-email"
                type="email"
                value={form.email}
                onChange={set('email')}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                className="input"
              />
              {errors.email && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="c-subject" className="label">
              {t('subject')} <span className="text-ink-mute">({t('optional')})</span>
            </label>
            <input
              id="c-subject"
              type="text"
              value={form.subject}
              onChange={set('subject')}
              placeholder={lang === 'bn' ? 'অর্ডার সংক্রান্ত' : 'About my order'}
              className="input"
            />
          </div>

          <div className="mt-4">
            <label htmlFor="c-message" className="label">
              {t('message')} <span className="text-orange-500">*</span>
            </label>
            <textarea
              id="c-message"
              rows={5}
              value={form.message}
              onChange={set('message')}
              placeholder={lang === 'bn' ? 'আপনার বার্তা লিখুন…' : 'Tell us how we can help…'}
              aria-invalid={Boolean(errors.message)}
              className="input resize-y"
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
            )}
          </div>

          <button type="submit" className="btn-primary mt-5">
            <Icon name="mail" size={17} />
            {t('sendMessage')}
          </button>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-ink-mute">
            <Icon name="lock" size={13} />
            {lang === 'bn'
              ? 'আমরা কখনো আপনার পিন, ওটিপি বা পাসওয়ার্ড চাইব না।'
              : 'We will never ask for your PIN, OTP or password.'}
          </p>
        </form>
      </div>
    </div>
  )
}
