interface SkeletonListProps {
  count: number
  variant: 'card' | 'row'
}

/** Placeholder blocks with a shimmer animation, shown before the first data arrives. */
export function SkeletonList({ count, variant }: SkeletonListProps) {
  return (
    <div className={variant === 'card' ? 'card-grid' : 'stack'} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className={`skeleton skeleton--${variant}`} />
      ))}
    </div>
  )
}
