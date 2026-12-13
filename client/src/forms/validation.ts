export type FieldErrors<T> = Partial<Record<keyof T, string>>

/** Same limits as the API DTOs, so most mistakes are shown before the request is sent. */
export const limits = {
  categoryName: { min: 2, max: 100 },
  categoryDescription: { max: 500 },
  postTitle: { min: 3, max: 200 },
  postContent: { min: 10, max: 10000 },
  commentContent: { min: 1, max: 2000 },
  userName: { min: 3, max: 50 },
  password: { min: 8, max: 128 },
}

export function lengthError(value: string, label: string, { min = 0, max }: { min?: number; max: number }) {
  const length = value.trim().length
  if (min > 0 && length === 0) return `${label} yra privalomas.`
  if (length < min) return `${label} turi būti bent ${min} simb.`
  if (length > max) return `${label} negali viršyti ${max} simb.`
  return undefined
}

export const hasErrors = <T,>(errors: FieldErrors<T>) => Object.values(errors).some(Boolean)

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
