import { AlertTriangle, RotateCcw } from 'lucide-react'
import type { ReactNode } from 'react'
import type { ApiError } from '../api/client'

interface EmptyStateProps {
  title: string
  children?: ReactNode
}

export function EmptyState({ title, children }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <img src="/images/empty-scroll.svg" alt="" className="empty-state__image" />
      <h3>{title}</h3>
      {children}
    </div>
  )
}

interface ErrorStateProps {
  error: ApiError
  onRetry: () => void
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div className="error-state" role="alert">
      <AlertTriangle size={28} aria-hidden="true" />
      <div>
        <h3>Nepavyko įkelti duomenų</h3>
        <p>{error.message}</p>
      </div>
      <button type="button" className="button button--secondary" onClick={onRetry}>
        <RotateCcw size={16} aria-hidden="true" /> Bandyti dar kartą
      </button>
    </div>
  )
}
