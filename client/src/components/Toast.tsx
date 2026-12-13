import { CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { createContext, useCallback, useMemo, useState, type ReactNode } from 'react'

type ToastKind = 'success' | 'error' | 'info'

interface ToastMessage {
  id: number
  kind: ToastKind
  text: string
}

interface ToastApi {
  success: (text: string) => void
  error: (text: string) => void
  info: (text: string) => void
}

const TOAST_LIFETIME_MS = 4500

const icons = { success: CheckCircle2, error: XCircle, info: Info }

export const ToastContext = createContext<ToastApi | null>(null)

let nextToastId = 1

/** Non-blocking feedback about the user's actions, used instead of browser alert() windows. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const show = useCallback(
    (kind: ToastKind, text: string) => {
      const id = nextToastId++
      setToasts((current) => [...current, { id, kind, text }])
      window.setTimeout(() => dismiss(id), TOAST_LIFETIME_MS)
    },
    [dismiss],
  )

  const api = useMemo<ToastApi>(
    () => ({
      success: (text) => show('success', text),
      error: (text) => show('error', text),
      info: (text) => show('info', text),
    }),
    [show],
  )

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="toast-stack" aria-live="polite" aria-atomic="false">
        {toasts.map((toast) => {
          const Icon = icons[toast.kind]
          return (
            <div key={toast.id} className={`toast toast--${toast.kind}`} role="status">
              <Icon size={20} aria-hidden="true" />
              <p>{toast.text}</p>
              <button type="button" className="toast__close" onClick={() => dismiss(toast.id)} aria-label="Uždaryti pranešimą">
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}
