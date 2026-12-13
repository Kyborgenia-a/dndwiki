import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) {
    return null
  }

  return (
    <nav className="pagination" aria-label="Puslapiai">
      <button type="button" className="button button--ghost" onClick={() => onChange(page - 1)} disabled={page <= 1}>
        <ChevronLeft size={18} aria-hidden="true" /> Ankstesnis
      </button>
      <span className="pagination__status">
        {page} iš {totalPages}
      </span>
      <button type="button" className="button button--ghost" onClick={() => onChange(page + 1)} disabled={page >= totalPages}>
        Kitas <ChevronRight size={18} aria-hidden="true" />
      </button>
    </nav>
  )
}
