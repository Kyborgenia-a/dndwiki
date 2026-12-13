interface SpinnerProps {
  label?: string
}

/** A rolling d20: a CSS rotation animation shown while data loads. */
export function Spinner({ label = 'Kraunama…' }: SpinnerProps) {
  return (
    <div className="spinner" role="status">
      <svg className="spinner__die" viewBox="0 0 64 64" aria-hidden="true">
        <polygon points="32,3 59,18 59,46 32,61 5,46 5,18" />
        <path d="M32 3V22L59 18M32 22L5 18" />
        <polygon points="32,22 49,44 15,44" />
        <path d="M15 44L5 46M49 44L59 46M15 44L32 61L49 44" />
      </svg>
      <span>{label}</span>
    </div>
  )
}
