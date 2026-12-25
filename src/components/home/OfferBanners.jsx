import { Link } from 'react-router-dom'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import { useSettings } from '../../context/SettingsContext'
import { photoUrl } from '../../utils/productArt'

/** Offer banners — three promotional tiles: coupon, free delivery and jute. */
export default function OfferBanners() {
  const { t } = useSettings()

  return (
    <section className="container-x section pt-0">
      <div className="grid gap-4 lg:grid-cols-3">
        {/* big green banner with a real photo behind */}
        <Reveal className="lg:col-span-2">
          <div className="relative h-full min-h-[240px] overflow-hidden rounded-3xl border border-green-800 bg-green-700 shadow-soft">
            <img
              src={photoUrl('hero-craft.jpg')}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-green-700 via-green-700/85 to-green-700/35" />
            <div className="relative flex h-full flex-col justify-center gap-2.5 p-6 sm:p-8">
              <span className="chip bg-yellow-400 text-ink">
                {t('offerEyebrow')}
              </span>
              <h3 className="max-w-md text-2xl font-extrabold text-cream-50 sm:text-3xl">
                {t('offer1Title')}
              </h3>
              <p className="max-w-md text-base text-cream-100/85">{t('offer1Text')}</p>
              <div className="mt-1.5">
                <Link to="/cart" className="btn-accent">
                  {t('offer1Cta')}
                  <Icon name="arrowRight" size={16} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* yellow delivery banner — dark text on yellow */}
        <Reveal>
          <div className="relative h-full min-h-[140px] overflow-hidden rounded-3xl border border-green-700/45 bg-yellow-400 p-6 shadow-soft">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-green-700 text-yellow-300">
              <Icon name="truck" size={23} />
            </span>
            <h3 className="mt-3.5 text-xl font-extrabold text-ink">{t('offer2Title')}</h3>
            <p className="mt-1.5 text-base text-ink/75">{t('offer2Text')}</p>
            <Link
              to="/shop"
              className="mt-3.5 inline-flex items-center gap-2 text-base font-bold text-green-800 underline-offset-4 hover:underline"
            >
              {t('offer2Cta')}
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        </Reveal>

        {/* coral jute banner — white text on coral */}
        <Reveal className="lg:col-span-3">
          <div className="relative overflow-hidden rounded-3xl bg-coral-400 p-6 shadow-soft sm:p-7">
            <div className="texture-dots absolute inset-0 opacity-25" />
            <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/25 text-white">
                  <Icon name="leaf" size={23} />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-white sm:text-2xl">{t('offer3Title')}</h3>
                  <p className="mt-1 max-w-xl text-base text-white/85">{t('offer3Text')}</p>
                </div>
              </div>
              <Link
                to={`/shop?category=jute`}
                className="btn shrink-0 border border-white/50 text-white hover:bg-white/15"
              >
                {t('offer3Cta')}
                <Icon name="arrowRight" size={16} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
