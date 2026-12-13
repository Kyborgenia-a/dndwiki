import { AlertTriangle, Trash2 } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { ApiError } from '../api/client'
import { Modal } from './Modal'
import { useToast } from './useToast'

interface ConfirmDialogProps {
  title: string
  children: ReactNode
  confirmLabel: string
  successMessage: string
  onConfirm: () => Promise<void>
  onClose: () => void
  onDone: () => void
}

export function ConfirmDialog({ title, children, confirmLabel, successMessage, onConfirm, onClose, onDone }: ConfirmDialogProps) {
  const [isWorking, setIsWorking] = useState(false)
  const toast = useToast()

  const confirm = async () => {
    setIsWorking(true)
    try {
      await onConfirm()
      toast.success(successMessage)
      onDone()
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : 'Veiksmo atlikti nepavyko.')
      setIsWorking(false)
    }
  }

  return (
    <Modal
      title={title}
      onClose={onClose}
      size="small"
      footer={
        <>
          <button type="button" className="button button--ghost" onClick={onClose} disabled={isWorking}>
            Atšaukti
          </button>
          <button type="button" className="button button--danger" onClick={confirm} disabled={isWorking}>
            <Trash2 size={16} aria-hidden="true" /> {isWorking ? 'Trinama…' : confirmLabel}
          </button>
        </>
      }
    >
      <div className="confirm">
        <AlertTriangle className="confirm__icon" size={32} aria-hidden="true" />
        <div>{children}</div>
      </div>
    </Modal>
  )
}
