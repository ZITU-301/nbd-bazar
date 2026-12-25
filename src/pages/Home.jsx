import { Link } from 'react-router-dom'
import Icon from '../components/ui/Icon'
import SectionHeading from '../components/ui/SectionHeading'
import ProductGrid from '../components/ProductGrid'
import { ProductGridSkeleton } from '../components/ui/Skeleton'
import HeroSlider from '../components/home/HeroSlider'
import TrustStrip from '../components/home/TrustStrip'
import CategoryGrid from '../components/home/CategoryGrid'
import OfferBanners from '../components/home/OfferBanners'
import FlashSale from '../components/home/FlashSale'
import CategoryRows from '../components/home/CategoryRows'
import ReviewsSection from '../components/home/ReviewsSection'
import WhyChooseUs from '../components/home/WhyChooseUs'
import { useStore } from '../context/StoreContext'
import { useSettings } from '../context/SettingsContext'
import { discountPercent } from '../utils/format'
import useDelayedReady from '../hooks/useDelayedReady'

/** Home — the storefront front page. */
export default function Home() {
  const { catalog } = useStore()
  const { t, lang } = useSettings()
  const ready = useDelayedReady(450)

  const deals = [...catalog]
    .filter((p) => p.oldPrice > p.price)
    .sort((a, b) => discountPercent(b.price, b.oldPrice) - discountPercent(a.price, a.oldPrice))
    .slice(0, 4)

  const featured = catalog.filter((p) => p.tags?.includes('featured')).slice(0, 8)
  const fresh = catalog.filter((p) => p.tags?.includes('new')).slice(0, 4)
  const best = catalog.filter((p) => p.tags?.includes('best')).slice(0, 4)

  const rails = [
    { key: 'deals', title: t('topDeals'), sub: t('topDealsSub'), items: deals, to: '/shop?sort=priceLow' },
    { key: 'featured', title: t('featured'), sub: t('featuredSub'), items: featured, to: '/shop?sort=featured' },
    { key: 'new', title: t('newArrivals'), sub: t('newArrivalsSub'), items: fresh, to: '/shop?sort=new' },
    { key: 'best', title: t('bestSelling'), sub: t('bestSellingSub'), items: best, to: '/shop?sort=rating' },
  ]

  return (
    <>
      <HeroSlider />
      <TrustStrip />
      <CategoryGrid />
      <OfferBanners />
      <FlashSale />

      {rails.map((rail) => (
        <section key={rail.key} className="container-x section pt-0">
          <SectionHeading
            eyebrow={
              rail.key === 'deals'
                ? lang === 'bn'
                  ? 'সেভ করুন'
                  : 'Save more'
                : lang === 'bn'
                  ? 'নির্বাচিত'
                  : 'Curated'
            }
            title={rail.title}
            subtitle={rail.sub}
            action={
              <Link to={rail.to} className="btn-ghost shrink-0">
                {t('viewAllProducts')}
                <Icon name="arrowRight" size={15} />
              </Link>
            }
          />
          {ready ? <ProductGrid products={rail.items} /> : <ProductGridSkeleton count={4} />}
        </section>
      ))}

      <CategoryRows />

      <WhyChooseUs />
      <ReviewsSection />
    </>
  )
}
