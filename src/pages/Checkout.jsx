import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from '../components/ui/Icon'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import CartLine from '../components/cart/CartLine'
import { useStore, deliveryChargeFor } from '../context/StoreContext'
import { useSettings } from '../context/SettingsContext'
import { useToast } from '../context/ToastContext'
import { DISTRICTS, districtZone } from '../data/districts'
import { COMMERCE } from '../data/site'
import { cn, formatBDT } from '../utils/format'

const PHONE_RE = /^01[3-9]\d{8}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const EMPTY = {
  name: '',
  phone: '',
  email: '',
  address: '',
  district: '',
  area: '',
  notes: '',
}

/** Checkout — Cash on Delivery, with bKash/Nagad shown as clearly-marked demos. */
export default function Checkout() {
  const { cartItems, subtotal, discount, coupon, placeOrder } = useStore()
  const { t, lang } = useSettings()
  const { toast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [payment, setPayment] = useState('cod')
  const [agree, setAgree] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const zone = districtZone(form.district)
  const delivery = deliveryChargeFor(form.district, subtotal)
  const total = Math.max(0, subtotal - discount + delivery)

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 3) next.name = t('nameError')
    if (!PHONE_RE.test(form.phone.trim())) next.phone = t('phoneError')
    if (form.email.trim() && !EMAIL_RE.test(form.email.trim())) next.email = t('emailError')
    if (form.address.trim().length < 10) next.address = t('addressError')
    if (!form.district) next.district = t('districtError')
    if (form.notes.length > 200) next.notes = t('notesError')
    if (!agree) next.agree = t('agreementError')
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = (e) => {
    e.preventDefault()
    if (!validate()) {
      toast(lang === 'bn' ? 'তথ্যগুলো আবার দেখুন।' : 'Please review the highlighted fields.', { type: 'error' })
      const firstError = document.querySelector('[aria-invalid="true"]')
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      firstError?.focus?.()
      return
    }

    setSubmitting(true)
    // Demo "processing" pause so the success animation has something to follow.
    setTimeout(async () => {
      const order = await placeOrder({
        customer: {
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          address: form.address.trim(),
          area: form.area.trim(),
          district: form.district,
          notes: form.notes.trim(),
        },
        payment: { method: payment, demo: payment !== 'cod' },
        items: cartItems,
        totals: { subtotal, discount, coupon, delivery, total },
        zone,
      })
      if (!order) return setSubmitting(false)
      setSubmitting(false)
      navigate(`/order-success/${order.id}`)
    }, 700)
  }

  if (!cartItems.length) {
    return (
      <div className="container-x py-10 text-center">
        <h1 className="text-2xl font-bold">{t('cartEmpty')}</h1>
        <p className="mt-2 text-sm text-ink-soft dark:text-green-200">{t('cartEmptyText')}</p>
        <Link to="/shop" className="btn-primary mt-5">{t('shopNow')}</Link>
      </div>
    )
  }

  return (
    <div className="container-x py-6 sm:py-9">
      <Breadcrumbs items={[{ label: t('home'), to: '/' }, { label: t('cartTitle'), to: '/cart' }, { label: t('checkoutTitle') }]} />

      <header className="mb-6">
        <h1 className="text-2xl font-bold sm:text-3xl">{t('checkoutTitle')}</h1>
        <p className="mt-1 flex items-center gap-2 text-sm text-ink-soft dark:text-green-200">
          <Icon name="truck" size={15} className="text-green-800" />
          {t('checkoutSub')}
        </p>
      </header>

      {/* demo banner — never ask for secrets */}
      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-yellow-300 bg-yellow-50 p-4 text-sm dark:border-yellow-700 dark:bg-yellow-900/25">
        <Icon name="info" size={18} className="mt-0.5 shrink-0 text-green-700 dark:text-yellow-300" />
        <p className="text-yellow-800 dark:text-yellow-100">
          <b className="mr-1 uppercase tracking-wide">{t('demoOnly')}.</b>
          {t('demoPayText')}
        </p>
      </div>

      <form onSubmit={submit} className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_380px]" noValidate>
        <div className="space-y-5">
          {/* contact */}
          <section className="card p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-green-800 text-xs font-bold text-cream-50 dark:bg-green-400 dark:text-green-950">1</span>
              {t('contactInfo')}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                id="ck-name"
                label={t('fullName')}
                value={form.name}
                onChange={(v) => set('name', v)}
                error={errors.name}
                placeholder={lang === 'bn' ? 'যেমন: নুসরাত জাহান' : 'e.g. Nusrat Jahan'}
                autoComplete="name"
              />
              <Field
                id="ck-phone"
                label={t('phone')}
                value={form.phone}
                onChange={(v) => set('phone', v.replace(/[^\d]/g, '').slice(0, 11))}
                error={errors.phone}
                placeholder="01XXXXXXXXX"
                inputMode="numeric"
                autoComplete="tel"
              />
              <Field
                id="ck-email"
                label={`${t('email')} (${t('optional')})`}
                value={form.email}
                onChange={(v) => set('email', v)}
                error={errors.email}
                placeholder="you@example.com"
                type="email"
                autoComplete="email"
                className="sm:col-span-2"
              />
            </div>
          </section>

          {/* address */}
          <section className="card p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-green-800 text-xs font-bold text-cream-50 dark:bg-green-400 dark:text-green-950">2</span>
              {t('shippingInfo')}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                id="ck-address"
                label={t('address')}
                value={form.address}
                onChange={(v) => set('address', v)}
                error={errors.address}
                placeholder={lang === 'bn' ? 'বাসা ১২, রোড ৫, সেক্টর ৭' : 'House 12, Road 5, Sector 7'}
                autoComplete="street-address"
                className="sm:col-span-2"
              />
              <div>
                <label className="label" htmlFor="ck-district">{t('district')} *</label>
                <div className="relative">
                  <select
                    id="ck-district"
                    value={form.district}
                    onChange={(e) => set('district', e.target.value)}
                    aria-invalid={Boolean(errors.district)}
                    className={cn('input cursor-pointer appearance-none pr-9', errors.district && 'border-green-700 focus:border-green-700 focus:ring-green-700/25')}
                  >
                    <option value="">{t('selectDistrict')}</option>
                    {DISTRICTS.map((d) => (
                      <option key={d.name} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                  <Icon name="chevronDown" size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-mute" />
                </div>
                {errors.district && <FieldError>{errors.district}</FieldError>}
              </div>
              <Field
                id="ck-area"
                label={`${t('cityArea')} (${t('optional')})`}
                value={form.area}
                onChange={(v) => set('area', v)}
                placeholder={lang === 'bn' ? 'উত্তরা, তেজগাঁও' : 'Uttara, Tejgaon'}
              />
              <div className="sm:col-span-2">
                <label className="label" htmlFor="ck-notes">
                  {t('notes')} ({t('optional')}) — {form.notes.length}/200
                </label>
                <textarea
                  id="ck-notes"
                  rows={3}
                  maxLength={220}
                  value={form.notes}
                  onChange={(e) => set('notes', e.target.value)}
                  aria-invalid={Boolean(errors.notes)}
                  placeholder={t('notesPlaceholder')}
                  className="input resize-none"
                />
                {errors.notes && <FieldError>{errors.notes}</FieldError>}
              </div>
            </div>
          </section>

          {/* payment */}
          <section className="card p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-green-800 text-xs font-bold text-cream-50 dark:bg-green-400 dark:text-green-950">3</span>
              {t('paymentMethod')}
            </h2>
            <div className="space-y-3">
              {/* COD */}
              <button
                type="button"
                onClick={() => setPayment('cod')}
                aria-pressed={payment === 'cod'}
                className={cn(
                  'flex w-full items-start gap-3 rounded-2xl border-2 p-4 text-left transition',
                  payment === 'cod'
                    ? 'border-green-700 bg-green-50 dark:border-green-400 dark:bg-green-800/40'
                    : 'border-cream-300 hover:border-green-500 dark:border-green-700',
                )}
              >
                <span className={cn('mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2', payment === 'cod' ? 'border-green-700 dark:border-green-400' : 'border-ink-mute')}>
                  {payment === 'cod' && <span className="h-2.5 w-2.5 rounded-full bg-green-700 dark:bg-green-400" />}
                </span>
                <span>
                  <span className="flex items-center gap-2 font-semibold">
                    <Icon name="truck" size={17} className="text-green-700 dark:text-green-300" />
                    {t('cod')}
                  </span>
                  <span className="mt-1 block text-sm text-ink-soft dark:text-green-200">{t('codText')}</span>
                </span>
              </button>

              {/* demo wallets */}
              {[
                { id: 'bkash', label: t('bkash'), tone: 'from-pink-600 to-pink-500' },
                { id: 'nagad', label: t('nagad'), tone: 'from-yellow-600 to-yellow-500' },
              ].map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setPayment(w.id)}
                  aria-pressed={payment === w.id}
                  className={cn(
                    'flex w-full items-start gap-3 rounded-2xl border-2 p-4 text-left transition',
                    payment === w.id
                      ? 'border-green-700 bg-yellow-50 dark:bg-yellow-900/25'
                      : 'border-cream-300 hover:border-yellow-400 dark:border-green-700',
                  )}
                >
                  <span className={cn('mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2', payment === w.id ? 'border-green-700' : 'border-ink-mute')}>
                    {payment === w.id && <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />}
                  </span>
                  <span className="flex-1">
                    <span className="flex flex-wrap items-center gap-2 font-semibold">
                      <span className={cn('rounded-md bg-gradient-to-r px-2 py-0.5 text-xs font-bold text-white', w.tone)}>
                        {w.label}
                      </span>
                      <span className="chip bg-coral-400 text-white">{t('demoOnly')}</span>
                    </span>
                    <span className="mt-1 block text-sm text-ink-soft dark:text-green-200">{t('demoPayText')}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* summary */}
        <aside className="space-y-4 lg:sticky lg:top-32 lg:self-start">
          <div className="card p-5">
            <h2 className="text-base font-semibold">{t('orderSummary')}</h2>
            <div className="mt-3 max-h-72 divide-y divide-cream-300/70 overflow-y-auto dark:divide-green-800">
              {cartItems.map((line) => (
                <CartLine key={line.lineId} line={line} />
              ))}
            </div>

            <dl className="mt-4 space-y-2.5 border-t border-dashed border-cream-300 pt-4 text-sm dark:border-green-700">
              <Row label={t('subtotal')} value={formatBDT(subtotal, lang)} />
              {discount > 0 && <Row label={`${t('discount')} · ${coupon}`} value={`− ${formatBDT(discount, lang)}`} good />}
              <Row
                label={t('delivery')}
                value={
                  !form.district
                    ? <span className="text-xs text-ink-mute">{lang === 'bn' ? 'জেলা নির্বাচন করুন' : 'Select district'}</span>
                    : delivery === 0
                      ? <span className="text-green-600 dark:text-green-300">{t('free')}</span>
                      : formatBDT(delivery, lang)
                }
                hint={form.district ? (zone === 'inside' ? t('deliveryInside') : t('deliveryOutside')) : null}
              />
              <div className="border-t border-dashed border-cream-300 pt-3 dark:border-green-700">
                <div className="flex items-center justify-between">
                  <dt className="font-semibold">{t('total')}</dt>
                  <dd className="font-display text-xl font-bold text-green-900 dark:text-green-50">{formatBDT(total, lang)}</dd>
                </div>
              </div>
            </dl>
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => {
                setAgree(e.target.checked)
                setErrors((x) => ({ ...x, agree: undefined }))
              }}
              aria-invalid={Boolean(errors.agree)}
              className="mt-0.5 h-4 w-4 rounded border-cream-300 accent-green-700 dark:border-green-600"
            />
            <span className="text-ink-soft dark:text-green-200">{t('agreement')}</span>
          </label>
          {errors.agree && <FieldError>{errors.agree}</FieldError>}

          <motion.button
            type="submit"
            whileTap={{ scale: 0.98 }}
            disabled={submitting}
            className="btn-accent w-full !py-3.5 text-base"
          >
            {submitting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                {t('loading')}
              </>
            ) : (
              <>
                <Icon name="checkCircle" size={19} />
                {t('placeOrder')} · {formatBDT(total, lang)}
              </>
            )}
          </motion.button>

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-ink-mute">
            <Icon name="lock" size={13} />
            {lang === 'bn'
              ? 'আমরা কখনো আপনার পিন, ওটিপি বা পাসওয়ার্ড চাইব না।'
              : 'We will never ask for your PIN, OTP or password.'}
          </p>
        </aside>
      </form>
    </div>
  )
}

/* ------------------------------ small helpers ------------------------------ */

function Field({ id, label, value, onChange, error, className = '', type = 'text', ...rest }) {
  return (
    <div className={className}>
      <label className="label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn('input', error && 'border-green-700 focus:border-green-700 focus:ring-green-700/25')}
        {...rest}
      />
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  )
}

function FieldError({ children, id }) {
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-green-700 dark:text-yellow-400">
      <Icon name="alert" size={13} />
      {children}
    </p>
  )
}

function Row({ label, value, hint, good }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className={cn('text-ink-soft dark:text-green-200', good && 'text-green-700 dark:text-green-300')}>
        {label}
        {hint && <span className="mt-0.5 block text-[11px] text-ink-mute">{hint}</span>}
      </dt>
      <dd className={cn('font-semibold', good && 'text-green-700 dark:text-green-300')}>{value}</dd>
    </div>
  )
}
