import { useSettings } from '../../context/SettingsContext'

/**
 * Logo — original NBD Bazar mark: a bazar awning over a basket, in deep green
 * and warm orange. Pairs with the wordmark in both languages.
 */
export default function Logo({ size = 40, withText = true, compact = false, className = '' }) {
  const { lang } = useSettings()

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        role="img"
        aria-label="NBD Bazar"
        className="shrink-0 drop-shadow-sm"
      >
        <defs>
          <linearGradient id="nbdMark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0E5238" />
            <stop offset="1" stopColor="#06291E" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="17" fill="url(#nbdMark)" />
        {/* awning */}
        <path d="M15 23.5h34l-3.2 8.5H18.2L15 23.5Z" fill="#F97A1F" />
        <path d="M18.2 32h27.6l-2.3 15a3.2 3.2 0 0 1-3.2 2.9H23.7a3.2 3.2 0 0 1-3.2-2.9L18.2 32Z" fill="#FFF3E8" />
        {/* basket handle */}
        <path d="M24.5 23.5c0-4.6 3.3-8 7.5-8s7.5 3.4 7.5 8" fill="none" stroke="#35B57E" strokeWidth="3.4" strokeLinecap="round" />
        {/* smile dots */}
        <circle cx="27.4" cy="39.5" r="2.1" fill="#0E5238" />
        <circle cx="36.6" cy="39.5" r="2.1" fill="#0E5238" />
      </svg>

      {withText && (
        <span className="leading-none">
          <span className="block font-display text-lg font-extrabold tracking-tight text-green-900 dark:text-green-50">
            {lang === 'bn' ? 'এনবিডি বাজার' : 'NBD Bazar'}
          </span>
          <span
            className={`block text-[10px] font-semibold uppercase tracking-[0.22em] text-orange-600 dark:text-orange-400 ${
              compact ? 'hidden sm:block' : ''
            }`}
          >
            {lang === 'bn' ? 'কারুশিল্প ও নিত্যপ্রয়োজনীয়' : 'craft · everyday'}
          </span>
        </span>
      )}
    </span>
  )
}
