import Icon from '../components/ui/Icon'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import { useSettings } from '../context/SettingsContext'
import { SITE } from '../data/site'

/* Privacy copy — short, honest and specific to a no-backend demo store. */
const SECTIONS = {
  en: [
    {
      h: 'What we store',
      p: 'NBD Bazar is a front-end demo with no server. Your cart, wishlist, compare list, orders and settings (theme and language) live only in your own browser’s localStorage. Nothing is uploaded anywhere.',
    },
    {
      h: 'What we never ask for',
      p: 'We will never ask for your bKash or Nagad PIN, OTP, password, card number or any banking secret. The bKash and Nagad options on the checkout are clearly marked as DEMO ONLY.',
    },
    {
      h: 'Order details you enter',
      p: 'During checkout you type a name, phone number and delivery address. This information stays on your device and is used only to build the demo invoice and order-tracking screens.',
    },
    {
      h: 'Cookies & tracking',
      p: 'We do not use advertising cookies, trackers or third-party analytics. No data is shared with anyone, because none leaves your device.',
    },
    {
      h: 'Clearing your data',
      p: 'You can erase everything at any time by clearing your browser’s site data, or by using the “Reset demo data” button inside the demo admin dashboard.',
    },
    {
      h: 'Children’s privacy',
      p: 'This store is meant for adult shoppers. We knowingly collect no personal information from children.',
    },
    {
      h: 'Contact us',
      p: `For any privacy question, write to ${SITE.email} or call ${SITE.phoneDisplay}.`,
    },
  ],
  bn: [
    {
      h: 'আমরা কী সংরক্ষণ করি',
      p: 'এনবিডি বাজার একটি ফ্রন্ট-এন্ড ডেমো, কোনো সার্ভার নেই। আপনার কার্ট, পছন্দের তালিকা, তুলনা, অর্ডার ও সেটিংস (থিম ও ভাষা) শুধু আপনার ব্রাউজারের localStorage-এ থাকে। কোথাও কিছু আপলোড হয় না।',
    },
    {
      h: 'যা আমরা কখনো চাই না',
      p: 'আমরা কখনো আপনার বিকাশ বা নগদের পিন, ওটিপি, পাসওয়ার্ড, কার্ড নম্বর বা কোনো ব্যাংকিং গোপন তথ্য চাইব না। চেকআউটের বিকাশ ও নগদ স্পষ্টভাবে শুধু ডেমো হিসেবে চিহ্নিত।',
    },
    {
      h: 'আপনার দেওয়া অর্ডার তথ্য',
      p: 'চেকআউটে আপনি নাম, ফোন ও ঠিকানা লেখেন। এই তথ্য আপনার ডিভাইসেই থাকে এবং শুধু ডেমো ইনভয়েস ও অর্ডার ট্র্যাকিং স্ক্রিন তৈরি করতে ব্যবহৃত হয়।',
    },
    {
      h: 'কুকি ও ট্র্যাকিং',
      p: 'আমরা কোনো বিজ্ঞাপন কুকি, ট্র্যাকার বা তৃতীয় পক্ষের অ্যানালিটিক্স ব্যবহার করি না। কোনো তথ্য কারও সঙ্গে শেয়ার হয় না, কারণ কিছুই আপনার ডিভাইস ছাড়ে না।',
    },
    {
      h: 'আপনার ডেটা মুছুন',
      p: 'ব্রাউজারের সাইট ডেটা মুছে দিলে, অথবা ডেমো অ্যাডমিন ড্যাশবোর্ডের “ডেমো ডেটা রিসেট” বাটন দিয়ে আপনি যেকোনো সময় সব মুছে ফেলতে পারেন।',
    },
    {
      h: 'শিশুদের গোপনীয়তা',
      p: 'এই দোকান প্রাপ্তবয়স্ক ক্রেতাদের জন্য। আমরা সচেতনভাবে শিশুদের কোনো ব্যক্তিগত তথ্য সংগ্রহ করি না।',
    },
    {
      h: 'যোগাযোগ',
      p: `গোপনীয়তা সংক্রান্ত যেকোনো প্রশ্নে ${SITE.email}-এ লিখুন বা ${SITE.phoneDisplay}-এ কল করুন।`,
    },
  ],
}

export default function Privacy() {
  const { t, lang } = useSettings()
  const sections = SECTIONS[lang] || SECTIONS.en

  return (
    <div className="container-x py-6 sm:py-9">
      <Breadcrumbs items={[{ label: t('home'), to: '/' }, { label: t('privacyTitle') }]} />

      <div className="mx-auto max-w-3xl">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-200">
          <Icon name="lock" size={24} />
        </span>
        <h1 className="mt-4 text-2xl font-bold sm:text-3xl">{t('privacyTitle')}</h1>
        <p className="mt-1.5 text-xs uppercase tracking-wide text-ink-mute">
          {t('lastUpdated')}: 25 Dec 2026
        </p>

        <div className="card mt-6 divide-y divide-cream-200 p-6 dark:divide-green-800 sm:p-8">
          {sections.map((s) => (
            <div key={s.h} className="py-5 first:pt-0 last:pb-0">
              <h2 className="text-base font-semibold sm:text-lg">{s.h}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-green-200">{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
