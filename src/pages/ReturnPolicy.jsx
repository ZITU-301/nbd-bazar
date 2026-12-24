import Icon from '../components/ui/Icon'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import { useSettings } from '../context/SettingsContext'
import { SITE } from '../data/site'

/* Return & refund policy — written to be clear and practical. */
const SECTIONS = {
  en: [
    {
      h: '7-day return window',
      p: 'You may request a return within 7 days of receiving your parcel if the item is damaged, defective, or not as described. The product must be unused and in its original packaging.',
    },
    {
      h: 'What can be returned',
      p: 'Sarees, jute bags, home items and unopened tea or spice packs are all eligible. For hygiene and food-safety reasons, opened tea and edible items cannot be returned unless faulty.',
    },
    {
      h: 'What cannot be returned',
      p: 'Customised or made-to-order items, and products marked “Final sale” on the product page, are not eligible for return unless they arrive damaged.',
    },
    {
      h: 'How to start a return',
      p: `Call ${SITE.phoneDisplay} or email ${SITE.email} with your order number and a short note (a photo helps). Our team will confirm and arrange a pickup.`,
    },
    {
      h: 'Refund timing',
      p: 'Once we receive and inspect the returned item, refunds are issued within 3–5 working days. Cash-on-delivery orders are refunded by bKash or Nagad to the number you provide.',
    },
    {
      h: 'Delivery charge on returns',
      p: 'If the return is due to our mistake (damaged, wrong or defective item), we cover the return delivery. Otherwise a ৳60 pickup charge applies.',
    },
    {
      h: 'Exchanges',
      p: 'Prefer a different colour or size? We can exchange instead of refunding, subject to stock availability. Just tell us when you request the return.',
    },
  ],
  bn: [
    {
      h: '৭ দিনের ফেরতের সুযোগ',
      p: 'পার্সেল পাওয়ার ৭ দিনের মধ্যে পণ্য নষ্ট, ত্রুটিপূর্ণ বা বর্ণনার সঙ্গে না মিললে ফেরতের অনুরোধ করতে পারেন। পণ্যটি অব্যবহৃত ও আগের প্যাকেজিংয়ে থাকতে হবে।',
    },
    {
      h: 'কোন পণ্য ফেরত দেওয়া যায়',
      p: 'শাড়ি, পাটের ব্যাগ, ঘরের জিনিস আর খোলা হয়নি এমন চা বা মসলার প্যাক সবই যোগ্য। পরিচ্ছন্নতা ও খাদ্য-নিরাপত্তার কারণে খোলা চা ও খাদ্যপণ্য ত্রুটিপূর্ণ না হলে ফেরত নেওয়া হয় না।',
    },
    {
      h: 'যা ফেরত নেওয়া যায় না',
      p: 'কাস্টম বা অর্ডারে বানানো পণ্য, এবং পণ্যের পাতায় “Final sale” লেখা জিনিস, নষ্ট হয়ে না এলে ফেরতের জন্য যোগ্য নয়।',
    },
    {
      h: 'ফেরত কীভাবে শুরু করব',
      p: `${SITE.phoneDisplay}-এ কল করুন বা ${SITE.email}-এ অর্ডার নম্বর ও ছোট একটি নোট (ছবি থাকলে ভালো) পাঠান। আমাদের টিম নিশ্চিত করে পিকআপের ব্যবস্থা করবে।`,
    },
    {
      h: 'রিফান্ডের সময়',
      p: 'ফেরত পণ্য হাতে পাওয়া ও পরীক্ষার পর ৩–৫ কর্মদিবসে রিফান্ড দেওয়া হয়। ক্যাশ অন ডেলিভারির অর্ডার আপনি যে নম্বর দেবেন সেই বিকাশ বা নগদে ফেরত দেওয়া হয়।',
    },
    {
      h: 'ফেরতে ডেলিভারি খরচ',
      p: 'আমাদের ভুলের কারণে ফেরত হলে (নষ্ট, ভুল বা ত্রুটিপূর্ণ পণ্য) ফেরত ডেলিভারি আমরা বহন করি। নইলে ৳৬০ পিকআপ চার্জ প্রযোজ্য।',
    },
    {
      h: 'বদল',
      p: 'অন্য রং বা সাইজ চান? স্টক থাকলে রিফান্ডের বদলে বদলে দিতে পারি। ফেরতের সময় শুধু জানিয়ে দিন।',
    },
  ],
}

export default function ReturnPolicy() {
  const { t, lang } = useSettings()
  const sections = SECTIONS[lang] || SECTIONS.en

  return (
    <div className="container-x py-6 sm:py-9">
      <Breadcrumbs items={[{ label: t('home'), to: '/' }, { label: t('returnsTitle') }]} />

      <div className="mx-auto max-w-3xl">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300">
          <Icon name="refresh" size={24} />
        </span>
        <h1 className="mt-4 text-2xl font-bold sm:text-3xl">{t('returnsTitle')}</h1>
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
