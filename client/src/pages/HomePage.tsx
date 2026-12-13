import { Compass, Plus, Search, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { categoriesApi } from '../api/forum'
import { isAdmin } from '../auth/permissions'
import { useAuth } from '../auth/useAuth'
import { Pagination } from '../components/Pagination'
import { SkeletonList } from '../components/Skeleton'
import { EmptyState, ErrorState } from '../components/StateMessages'
import { CategoryCard } from '../features/categories/CategoryCard'
import { CategoryFormModal } from '../features/categories/CategoryFormModal'
import { useApiData } from '../hooks/useApiData'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const CATEGORIES_PER_PAGE = 6

export function HomePage() {
  useDocumentTitle(undefined)
  const { user } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [isCreating, setIsCreating] = useState(false)
  const debouncedSearch = useDebouncedValue(search.trim(), 300)

  const categories = useApiData(
    (signal) => categoriesApi.list({ page, pageSize: CATEGORIES_PER_PAGE, search: debouncedSearch }, signal),
    [page, debouncedSearch],
  )

  return (
    <>
      <section className="hero">
        <picture className="hero__picture">
          <source media="(max-width: 768px)" srcSet="/images/hero-800.png" />
          <img src="/images/hero-1600.png" alt="Pilis kalnuose po pilnatimi, virš jos skrenda drakonas" className="hero__image" />
        </picture>
        <div className="hero__content">
          <p className="hero__eyebrow">
            <Sparkles size={16} aria-hidden="true" /> Dungeons &amp; Dragons bendruomenė
          </p>
          <h1 className="hero__title">Kiekvienas nuotykis prasideda nuo pokalbio</h1>
          <p className="hero__text">
            Klasių ir rasių wiki, homebrew kūryba, burtų paaiškinimai ir patarimai žaidimų vedėjams – vienoje vietoje.
          </p>
          <div className="hero__actions">
            <a href="#categories" className="button button--primary button--large">
              <Compass size={18} aria-hidden="true" /> Naršyti kategorijas
            </a>
            {user === null && (
              <Link to="/register" className="button button--light button--large">
                Sukurti paskyrą
              </Link>
            )}
          </div>
        </div>
      </section>

      <section id="categories" className="section" aria-labelledby="categories-title">
        <div className="section-head">
          <div>
            <h2 id="categories-title" className="section-title">
              Kategorijos
            </h2>
            <p className="section-subtitle">Pasirink temą ir prisijunk prie diskusijos.</p>
          </div>
          <div className="section-head__tools">
            <div className="input-with-icon">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                className="input"
                placeholder="Ieškoti kategorijų"
                aria-label="Ieškoti kategorijų"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value)
                  setPage(1)
                }}
              />
            </div>
            {isAdmin(user) && (
              <button type="button" className="button button--primary" onClick={() => setIsCreating(true)}>
                <Plus size={18} aria-hidden="true" /> Nauja kategorija
              </button>
            )}
          </div>
        </div>

        {categories.isLoading && categories.data === null && <SkeletonList count={CATEGORIES_PER_PAGE} variant="card" />}
        {categories.error && <ErrorState error={categories.error} onRetry={categories.reload} />}

        {categories.data && categories.data.items.length === 0 && (
          <EmptyState title="Kategorijų nerasta">
            <p>Pabandyk kitą paieškos frazę.</p>
          </EmptyState>
        )}

        {categories.data && categories.data.items.length > 0 && (
          <div className={`card-grid${categories.isLoading ? ' is-refreshing' : ''}`}>
            {categories.data.items.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>
        )}

        {categories.data && <Pagination page={page} totalPages={categories.data.totalPages} onChange={setPage} />}
      </section>

      {isCreating && (
        <CategoryFormModal
          onClose={() => setIsCreating(false)}
          onSaved={(category) => navigate(`/categories/${category.id}`)}
        />
      )}
    </>
  )
}
