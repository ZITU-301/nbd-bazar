import Reveal from './Reveal'

/** Consistent section heading with eyebrow + optional action on the right. */
export default function SectionHeading({ eyebrow, title, subtitle, action, center = false }) {
  return (
    <Reveal className={`mb-7 flex flex-col gap-3 sm:mb-9 ${center ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'}`}>
      <div className={center ? 'max-w-2xl' : ''}>
        {eyebrow && <p className="eyebrow mb-1.5">{eyebrow}</p>}
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-base text-ink-soft dark:text-green-200">{subtitle}</p>
        )}
      </div>
      {action}
    </Reveal>
  )
}
