import { Link } from 'react-router-dom'
import Icon from '../components/ui/Icon'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { useSettings } from '../context/SettingsContext'
import { SITE } from '../data/site'

/* Local copy for the About page. Kept here so it is easy to re-edit. */
const CONTENT = {
  en: {
    lead: 'NBD Bazar is a small, warm online bazar that brings Bangladeshi craft and everyday essentials to your door — with cash on delivery in all 64 districts.',
    storyTitle: 'Our story',
    story:
      'We started because the best things we owned — a Tangail saree from our grandmother, a jute bag from a village market, tea from Sylhet — were hard to find online. So we built a bazar that buys directly from weavers, potters and cooperatives, and ships it to you without the middleman markup.',
    valuesTitle: 'What we care about',
    values: [
      { icon: 'leaf', title: 'Honest sourcing', text: 'Direct from makers in Tangail, Rajshahi, Sylhet and beyond — never resold factory stock.' },
      { icon: 'shield', title: 'Fair prices', text: 'One clear price in taka. No hidden charges, no advance payment, just cash on delivery.' },
      { icon: 'truck', title: 'Nationwide delivery', text: '1–2 days in Dhaka, 2–4 days everywhere else, with tracking on every order.' },
      { icon: 'heart', title: 'Real support', text: 'A 7-day return window and humans on the phone if anything goes wrong.' },
    ],
    statsTitle: 'By the numbers',
    stats: [
      { value: '64', label: 'Districts served' },
      { value: '6', label: 'Craft categories' },
      { value: '7 days', label: 'Easy returns' },
      { value: '100%', label: 'Cash on delivery' },
    ],
    ctaTitle: 'Come see the whole bazar',
    ctaText: 'Browse sarees, jute craft, tea and home essentials — all in one warm aisle.',
  },
  bn: {
    lead: 'এনবিডি বাজার একটি ছোট, উষ্ণ অনলাইন বাজার — বাংলাদেশের কারুশিল্প আর দৈনন্দিন প্রয়োজনীয় জিনিস দরজায় পৌঁছে দেয়, ৬৪ জেলায় ক্যাশ অন ডেলিভারিতে।',
    storyTitle: 'আমাদের গল্প',
    story:
      'শুরু করেছিলাম কারণ আমাদের সবচেয়ে প্রিয় জিনিসগুলো — দাদির টাঙ্গাইল শাড়ি, গ্রামের বাজারের পাটের ব্যাগ, সিলেটের চা — অনলাইনে খুঁজে পাওয়া কঠিন ছিল। তাই আমরা এমন একটি বাজার বানালাম যা তাঁতি, কুমোর ও সমবায়ের কাছ থেকে সরাসরি কিনে, মাঝখানে লাভ না রেখে আপনার কাছে পাঠায়।',
    valuesTitle: 'যা আমাদের কাছে গুরুত্বপূর্ণ',
    values: [
      { icon: 'leaf', title: 'সৎ উৎস', text: 'টাঙ্গাইল, রাজশাহী, সিলেটসহ নানা জায়গার কারিগরদের কাছ থেকে সরাসরি — কারখানার মাল নয়।' },
      { icon: 'shield', title: 'ন্যায্য দাম', text: 'টাকায় এক পরিষ্কার দাম। লুকানো চার্জ নেই, অগ্রিম নেই, শুধু ক্যাশ অন ডেলিভারি।' },
      { icon: 'truck', title: 'সারাদেশে ডেলিভারি', text: 'ঢাকায় ১–২ দিন, বাইরে ২–৪ দিন, প্রতিটি অর্ডারে ট্র্যাকিং।' },
      { icon: 'heart', title: 'আসল সহায়তা', text: '৭ দিনের ফেরতের সুযোগ আর সমস্যা হলে ফোনে মানুষ।' },
    ],
    statsTitle: 'সংখ্যায়',
    stats: [
      { value: '৬৪', label: 'জেলা' },
      { value: '৬', label: 'কারুশিল্প ক্যাটাগরি' },
      { value: '৭ দিন', label: 'সহজ ফেরত' },
      { value: '১০০%', label: 'ক্যাশ অন ডেলিভারি' },
    ],
    ctaTitle: 'পুরো বাজার ঘুরে দেখুন',
    ctaText: 'শাড়ি, পাটের কারুশিল্প, চা আর ঘরের জিনিস — সব এক উষ্ণ গলিতে।',
  },
}

export default function About() {
  const { t, lang } = useSettings()
  const c = CONTENT[lang] || CONTENT.en

  return (
    <div className="pb-8">
      {/* hero */}
      <section className="border-b border-cream-300 bg-gradient-to-br from-green-900 to-green-800 py-14 text-cream-50 sm:py-20 dark:border-green-800">
        <div className="container-x max-w-3xl">
          <Breadcrumbs
            items={[{ label: t('home'), to: '/' }, { label: t('aboutTitle') }]}
          />
          <p className="eyebrow !text-orange-400">{SITE.name}</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{t('aboutTitle')}</h1>
          <p className="mt-4 text-base leading-relaxed text-cream-100/85 sm:text-lg">{c.lead}</p>
        </div>
      </section>

      <div className="container-x py-12 sm:py-16">
        {/* story */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">{c.storyTitle}</span>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{c.storyTitle}</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft dark:text-green-200 sm:text-base">
              {c.story}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-primary">
                {t('shopNow')}
                <Icon name="arrowRight" size={16} />
              </Link>
              <Link to="/contact" className="btn-ghost">
                {t('contact')}
              </Link>
            </div>
          </Reveal>

          {/* mosaic of generated art tiles */}
          <Reveal delay={0.1} className="grid grid-cols-2 gap-3">
            {['tasar', 'tangail', 'jute', 'tea'].map((k, i) => (
              <div
                key={k}
                className={`card grid aspect-square place-items-center overflow-hidden p-4 ${
                  i % 2 ? 'translate-y-4' : ''
                }`}
              >
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300">
                  <Icon name={['leaf', 'sparkles', 'box', 'star'][i]} size={30} />
                </span>
              </div>
            ))}
          </Reveal>
        </div>

        {/* values */}
        <div className="mt-16 sm:mt-20">
          <SectionHeading title={c.valuesTitle} center />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06} className="card h-full p-5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-200">
                  <Icon name={v.icon} size={22} />
                </span>
                <h3 className="mt-3.5 font-semibold">{v.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft dark:text-green-200">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* stats */}
        <div className="mt-16 rounded-3xl bg-green-900 px-6 py-10 text-cream-50 sm:px-10 dark:bg-green-950">
          <h2 className="text-center text-xl font-bold sm:text-2xl">{c.statsTitle}</h2>
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {c.stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-3xl font-extrabold text-orange-400 sm:text-4xl">{s.value}</p>
                <p className="mt-1.5 text-xs uppercase tracking-wide text-cream-100/70 sm:text-sm">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* cta */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold">{c.ctaTitle}</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-ink-soft dark:text-green-200">{c.ctaText}</p>
          <Link to="/shop" className="btn-accent mt-5">
            {t('viewAllProducts')}
            <Icon name="arrowRight" size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
