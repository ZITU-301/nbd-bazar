import { useEffect, useMemo, useState } from 'react'
import { useSettings } from '../../context/SettingsContext'

/**
 * Countdown — flash-sale timer.
 * The target time is stable per session (midnight + 8h) so the timer never
 * jumps around between renders.
 */
export default function Countdown({ hours = 8, compact = false }) {
  const { t } = useSettings()

  const target = useMemo(() => {
    const d = new Date()
    d.setHours(d.getHours() + hours, 0, 0, 0)
    return d.getTime()
  }, [hours])

  const [remaining, setRemaining] = useState(() => Math.max(0, target - Date.now()))

  useEffect(() => {
    const id = setInterval(() => setRemaining(Math.max(0, target - Date.now())), 1000)
    return () => clearInterval(id)
  }, [target])

  const secs = Math.floor(remaining / 1000)
  const parts = [
    { label: t('days'), value: Math.floor(secs / 86400) },
    { label: t('hours'), value: Math.floor((secs % 86400) / 3600) },
    { label: t('minutes'), value: Math.floor((secs % 3600) / 60) },
    { label: t('seconds'), value: secs % 60 },
  ]

  if (compact) {
    return (
      <span className="font-mono text-sm tabular-nums">
        {parts.map((p) => String(p.value).padStart(2, '0')).join(':')}
      </span>
    )
  }

  return (
    <div className="flex items-center gap-2" role="timer" aria-live="off">
      {parts.map((p) => (
        <div
          key={p.label}
          className="min-w-[52px] rounded-xl bg-green-900/95 px-2 py-1.5 text-center text-cream-50 shadow-soft dark:bg-green-800"
        >
          <div className="font-mono text-lg font-bold tabular-nums leading-none">
            {String(p.value).padStart(2, '0')}
          </div>
          <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wide opacity-80">{p.label}</div>
        </div>
      ))}
    </div>
  )
}
