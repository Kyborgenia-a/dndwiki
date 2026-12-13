import { useState } from 'react'
import { ApiError } from '../api/client'
import { useToast } from '../components/useToast'
import { hasErrors, type FieldErrors } from './validation'

interface SubmitOptions<TValues, TResult> {
  validate: () => FieldErrors<TValues>
  action: () => Promise<TResult>
  successMessage: string
  onSuccess: (result: TResult) => void
  /** Messages for specific HTTP statuses of this form, e.g. 409 for a taken name. */
  errorMessages?: Partial<Record<number, string>>
}

/**
 * Runs client-side validation, sends the request and maps the API's 422 field errors
 * back onto the form. Other errors are shown as a toast.
 */
export function useFormSubmit<TValues>() {
  const [errors, setErrors] = useState<FieldErrors<TValues>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const toast = useToast()

  async function submit<TResult>({ validate, action, successMessage, onSuccess, errorMessages }: SubmitOptions<TValues, TResult>) {
    const clientErrors = validate()
    setErrors(clientErrors)
    if (hasErrors(clientErrors)) {
      return
    }

    setIsSubmitting(true)
    try {
      const result = await action()
      toast.success(successMessage)
      onSuccess(result)
    } catch (error) {
      if (error instanceof ApiError && Object.keys(error.fieldErrors).length > 0) {
        const serverErrors: Record<string, string> = {}
        for (const [field, messages] of Object.entries(error.fieldErrors)) {
          serverErrors[field] = messages[0]
        }
        setErrors(serverErrors as FieldErrors<TValues>)
      } else {
        const message = error instanceof ApiError ? (errorMessages?.[error.status] ?? error.message) : 'Nepavyko susisiekti su serveriu.'
        toast.error(message)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return { errors, isSubmitting, submit }
}
