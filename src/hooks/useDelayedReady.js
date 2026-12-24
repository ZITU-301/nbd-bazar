import { useEffect, useState } from 'react'

/**
 * useDelayedReady — flips to `true` after `delay` ms.
 *
 * The catalogue is bundled with the app, so there is no real network wait.
 * This hook powers the skeleton placeholders so the loading experience is
 * consistent with a real store (and easy to swap for a fetch later).
 */
export default function useDelayedReady(delay = 450) {
  const [ready, setReady] = useState(delay <= 0)

  useEffect(() => {
    if (delay <= 0) {
      setReady(true)
      return undefined
    }
    const id = setTimeout(() => setReady(true), delay)
    return () => clearTimeout(id)
  }, [delay])

  return ready
}
