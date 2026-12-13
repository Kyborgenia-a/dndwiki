import { Search, X } from 'lucide-react'
import { describedBy } from '../../components/FormField'

export interface PostFilterValues {
  search: string
  createdFrom: string
  createdTo: string
  pageSize: number
}

export const emptyPostFilters: PostFilterValues = { search: '', createdFrom: '', createdTo: '', pageSize: 5 }

export const pageSizeOptions = [5, 10, 20]

interface PostFiltersProps {
  values: PostFilterValues
  onChange: (values: PostFilterValues) => void
}

export function PostFilters({ values, onChange }: PostFiltersProps) {
  const dateRangeError =
    values.createdFrom && values.createdTo && values.createdFrom > values.createdTo
      ? 'Data „nuo“ negali būti vėlesnė už datą „iki“.'
      : undefined
  const hasFilters = values.search !== '' || values.createdFrom !== '' || values.createdTo !== ''

  return (
    <form className="filters" role="search" onSubmit={(event) => event.preventDefault()}>
      <div className="filters__field filters__field--search">
        <label htmlFor="post-search">Paieška</label>
        <div className="input-with-icon">
          <Search size={18} aria-hidden="true" />
          <input
            id="post-search"
            type="search"
            className="input"
            placeholder="Pavadinimas arba tekstas"
            value={values.search}
            onChange={(event) => onChange({ ...values, search: event.target.value })}
          />
        </div>
      </div>
      <div className="filters__field">
        <label htmlFor="post-from">Sukurta nuo</label>
        <input
          id="post-from"
          type="date"
          className="input"
          value={values.createdFrom}
          max={values.createdTo || undefined}
          onChange={(event) => onChange({ ...values, createdFrom: event.target.value })}
          aria-invalid={dateRangeError !== undefined}
          aria-describedby={describedBy('post-from', dateRangeError)}
        />
      </div>
      <div className="filters__field">
        <label htmlFor="post-to">Sukurta iki</label>
        <input
          id="post-to"
          type="date"
          className="input"
          value={values.createdTo}
          min={values.createdFrom || undefined}
          onChange={(event) => onChange({ ...values, createdTo: event.target.value })}
        />
      </div>
      <div className="filters__field">
        <label htmlFor="post-page-size">Rodyti po</label>
        <select
          id="post-page-size"
          className="input select"
          value={values.pageSize}
          onChange={(event) => onChange({ ...values, pageSize: Number(event.target.value) })}
        >
          {pageSizeOptions.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>
      {hasFilters && (
        <button type="button" className="button button--ghost filters__clear" onClick={() => onChange({ ...emptyPostFilters, pageSize: values.pageSize })}>
          <X size={16} aria-hidden="true" /> Išvalyti
        </button>
      )}
      {dateRangeError && (
        <p className="field__error filters__error" id="post-from-error" role="alert">
          {dateRangeError}
        </p>
      )}
    </form>
  )
}
