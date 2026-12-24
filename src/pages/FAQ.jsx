import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/ui/Icon'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import { useSettings } from '../context/SettingsContext'

/* Question/answer pairs shown in the accordion. */
const FAQS = {
  en: [
    { q: 'How do I pay?', a: 'Cash on Delivery is the default — pay the courier when your parcel arrives. bKash and Nagad are shown as a DEMO only on this site and never ask for your PIN or OTP.' },
    { q: 'How much is delivery?', a: '৳60 inside Dhaka and ৳120 outside Dhaka. Delivery is completely free on orders over ৳3,000.' },
    { q: 'How long does delivery take?', a: '1–2 working days inside Dhaka and 2–4 working days for all other districts.' },
    { q: 'Can I return a product?', a: 'Yes. If something is not as described, request a return within 7 days of delivery for a full refund or exchange.' },
    { q: 'Do you have a coupon?', a: 'Use NBD10 at checkout for 10% off your order. One coupon per order.' },
    { q: 'How do I track my order?', a: 'Open the Track Order page and enter the order number we showed after checkout (it looks like NBD-8F3K2M).' },
    { q: 'Are the products really handmade?', a: 'Yes — our saree, jute and home items come directly from weavers, potters and cooperatives across Bangladesh.' },
    { q: 'Do I need an account?', a: 'No. There is no sign-up. Your cart, wishlist and orders are stored safely in your own browser.' },
  ],
  bn: [
    { q: 'পেমেন্ট কীভাবে করব?', a: 'ডিফল্ট হলো ক্যাশ অন ডেলিভারি — পণ্য পৌঁছালে কুরিয়ারকে টাকা দিন। বিকাশ ও নগদ এখানে শুধু ডেমো হিসেবে দেখানো হয় এবং কখনো আপনার পিন বা ওটিপি চাওয়া হয় না।' },
    { q: 'ডেলিভারি খরচ কত?', a: 'ঢাকার ভেতরে ৳৬০, ঢাকার বাইরে ৳১২০। ৳৩,০০০-এর ওপরে সম্পূর্ণ ফ্রি ডেলিভারি।' },
    { q: 'ডেলিভারিতে কত সময় লাগে?', a: 'ঢাকায় ১–২ কর্মদিবস, বাকি সব জেলায় ২–৪ কর্মদিবস।' },
    { q: 'পণ্য ফেরত দেওয়া যাবে?', a: 'হ্যাঁ। বর্ণনার মতো না হলে ডেলিভারির ৭ দিনের মধ্যে ফেরতের অনুরোধ করলে পুরো টাকা ফেরত বা বদল।' },
    { q: 'কুপন আছে?', a: 'চেকআউটে NBD10 ব্যবহার করলে ১০% ছাড়। প্রতি অর্ডারে একটি কুপন।' },
    { q: 'অর্ডার ট্র্যাক করব কীভাবে?', a: 'ট্র্যাক অর্ডার পেজে গিয়ে অর্ডার নম্বর দিন (যেমন NBD-8F3K2M)।' },
    { q: 'পণ্যগুলো সত্যিই হাতে তৈরি?', a: 'হ্যাঁ — আমাদের শাড়ি, পাট ও ঘরের জিনিস বাংলাদেশের তাঁতি, কুমোর ও সমবায় থেকে সরাসরি আসে।' },
    { q: 'অ্যাকাউন্ট লাগবে?', a: 'না। সাইন-আপ নেই। আপনার কার্ট, পছন্দের তালিকা ও অর্ডার নিজের ব্রাউজারেই সেভ থাকে।' },
  ],
}

export default function FAQ() {
  const { t, lang } = useSettings()
  const reduce = useReducedMotion()
  const items = FAQS[lang] || FAQS.en
  const [open, setOpen] = useState(0)

  return (
    <div className="container-x py-6 sm:py-9">
      <Breadcrumbs items={[{ label: t('home'), to: '/' }, { label: t('faqTitle') }]} />

      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold sm:text-3xl">{t('faqTitle')}</h1>
        <p className="mt-2 text-sm text-ink-soft dark:text-green-200 sm:text-base">
          {lang === 'bn'
            ? 'দ্রুত উত্তর খুঁজুন। না পেলে আমাদের লিখুন।'
            : 'Quick answers to the questions we hear most. Still stuck? Just ask.'}
        </p>

        <div className="mt-7 space-y-3">
          {items.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q} className="card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold sm:text-base">{item.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cream-200 text-ink-soft dark:bg-green-800"
                  >
                    <Icon name="chevronDown" size={16} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-sm leading-relaxed text-ink-soft dark:text-green-200">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        <div className="mt-9 rounded-3xl bg-green-900 px-6 py-8 text-center text-cream-50 dark:bg-green-950">
          <h2 className="text-lg font-bold">{lang === 'bn' ? 'উত্তর পাননি?' : 'Didn’t find your answer?'}</h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-cream-100/75">
            {lang === 'bn'
              ? 'আমাদের টিম এক কর্মদিবসে উত্তর দেবে।'
              : 'Our team will get back to you within one working day.'}
          </p>
          <Link to="/contact" className="btn-accent mt-5">
            <Icon name="mail" size={16} />
            {t('contactTitle')}
          </Link>
        </div>
      </div>
    </div>
  )
}
