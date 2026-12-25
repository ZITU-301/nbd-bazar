import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import { useSettings } from '../../context/SettingsContext'

/** Trust strip — delivery, cash on delivery and easy returns, right under the hero. */
export default function TrustStrip() {
  const { t } = useSettings()

  const items = [
    { icon: 'truck', title: t('trustDelivery'), text: t('trustDeliveryText') },
    { icon: 'checkCircle', title: t('trustCod'), text: t('trustCodText') },
    { icon: 'refresh', title: t('trustReturn'), text: t('trustReturnText') },
  ]

  return (
    <section className="container-x mt-8 sm:mt-10">
      <Reveal>
        <div className="card grid divide-y divide-cream-300/80 overflow-hidden sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-green-800">
          {items.map((item) => (
            <div key={item.title} className="flex items-center gap-3.5 p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-yellow-100 text-yellow-800 dark:bg-yellow-400/15 dark:text-yellow-300">
                <Icon name={item.icon} size={23} />
              </span>
              <div>
                <p className="font-display text-base font-bold text-green-700 dark:text-green-100">
                  {item.title}
                </p>
                <p className="text-sm text-ink-soft dark:text-green-200">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
