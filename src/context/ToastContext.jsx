import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

/**
 * ToastContext — tiny, dependency-free toast system.
 * Toasts stack bottom-centre on mobile and bottom-right on desktop.
 */
const ToastContext = createContext(null)

let idSeq = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timers = useRef({})

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id))
    if (timers.current[id]) {
      clearTimeout(timers.current[id])
      delete timers.current[id]
    }
  }, [])

  const toast = useCallback(
    (message, { type = 'success', duration = 2600, icon = null } = {}) => {
      const id = ++idSeq
      setToasts((list) => [...list.slice(-2), { id, message, type, icon }])
      timers.current[id] = setTimeout(() => dismiss(id), duration)
      return id
    },
    [dismiss],
  )

  const value = useMemo(() => ({ toasts, toast, dismiss }), [toasts, toast, dismiss])
  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
  return ctx
}
