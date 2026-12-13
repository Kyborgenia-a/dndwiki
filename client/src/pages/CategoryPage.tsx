import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { categoriesApi, postsApi } from '../api/forum'
import { isAdmin } from '../auth/permissions'
import { useAuth } from '../auth/useAuth'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { Pagination } from '../components/Pagination'
import { SkeletonList } from '../components/Skeleton'
import { Spinner } from '../components/Spinner'
import { EmptyState, ErrorState } from '../components/StateMessages'
import { CategoryFormModal } from '../features/categories/CategoryFormModal'
import { PostCard } from '../features/posts/PostCard'
import { emptyPostFilters, PostFilters, type PostFilterValues } from '../features/posts/PostFilters'
import { PostFormModal } from '../features/posts/PostFormModal'
import { useApiData } from '../hooks/useApiData'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { categoryImage } from '../utils/categoryImages'
import { pluralize } from '../utils/format'
import { NotFoundPage } from './NotFoundPage'

type OpenDialog = 'edit-category' | 'delete-category' | 'new-post' | null

export function CategoryPage() {
  const categoryId = Number(useParams().categoryId)
  const { user } = useAuth()
  const navigate = useNavigate()
  const [filters, setFilters] = useState<PostFilterValues>(emptyPostFilters)
  const [page, setPage] = useState(1)
  const [dialog, setDialog] = useState<OpenDialog>(null)
  const search = useDebouncedValue(filters.search.trim(), 300)

  const category = useApiData((signal) => categoriesApi.get(categoryId, signal), [categoryId])
  const hasValidDateRange = !(filters.createdFrom && filters.createdTo && filters.createdFrom > filters.createdTo)
  const posts = useApiData(
    (signal) =>
      postsApi.list(
        categoryId,
        {
          page,
          pageSize: filters.pageSize,
          search,
          createdFrom: hasValidDateRange ? filters.createdFrom : undefined,
          // The date input gives a day; include that whole day.
          createdTo: hasValidDateRange && filters.createdTo ? `${filters.createdTo}T23:59:59` : undefined,
        },
        signal,
      ),
    [categoryId, page, search, filters.createdFrom, filters.createdTo, filters.pageSize, hasValidDateRange],
  )
  useDocumentTitle(category.data?.name)

  if (category.error?.status === 404) {
    return <NotFoundPage />
  }
  if (category.error) {
    return <ErrorState error={category.error} onRetry={category.reload} />
  }
  if (category.data === null) {
    return <Spinner />
  }

  const current = category.data

  return (
    <>
      <Breadcrumbs items={[{ label: 'Kategorijos', to: '/' }, { label: current.name }]} />

      <section className="page-banner">
        <img src={categoryImage(current.name)} alt="" className="page-banner__image" />
        <div className="page-banner__body">
          <h1 className="page-title">{current.name}</h1>
          <p className="page-lead">{current.description}</p>
          <div className="toolbar">
            {user !== null ? (
              <button type="button" className="button button--primary" onClick={() => setDialog('new-post')}>
                <Plus size={18} aria-hidden="true" /> Naujas įrašas
              </button>
            ) : (
              <p className="notice notice--inline">
                <Link to="/login" state={{ from: `/categories/${categoryId}` }}>
                  Prisijunk
                </Link>
                , kad galėtum rašyti.
              </p>
            )}
            {isAdmin(user) && (
              <>
                <button type="button" className="button button--secondary" onClick={() => setDialog('edit-category')}>
                  <Pencil size={16} aria-hidden="true" /> Redaguoti
                </button>
                <button type="button" className="button button--danger-outline" onClick={() => setDialog('delete-category')}>
                  <Trash2 size={16} aria-hidden="true" /> Ištrinti
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="posts-title">
        <div className="section-head">
          <h2 id="posts-title" className="section-title">
            Įrašai
            {posts.data && <span className="section-title__count">{posts.data.totalCount}</span>}
          </h2>
        </div>

        <PostFilters
          values={filters}
          onChange={(values) => {
            setFilters(values)
            setPage(1)
          }}
        />

        {posts.isLoading && posts.data === null && <SkeletonList count={3} variant="row" />}
        {posts.error && <ErrorState error={posts.error} onRetry={posts.reload} />}
        {posts.data && posts.data.items.length === 0 && (
          <EmptyState title="Įrašų nerasta">
            <p>Pakeisk filtrus arba parašyk pirmą įrašą šioje kategorijoje.</p>
          </EmptyState>
        )}
        {posts.data && posts.data.items.length > 0 && (
          <div className={`stack${posts.isLoading ? ' is-refreshing' : ''}`}>
            {posts.data.items.map((post, index) => (
              <PostCard key={post.id} post={post} index={index} />
            ))}
          </div>
        )}
        {posts.data && <Pagination page={page} totalPages={posts.data.totalPages} onChange={setPage} />}
      </section>

      {dialog === 'new-post' && (
        <PostFormModal
          categoryId={categoryId}
          onClose={() => setDialog(null)}
          onSaved={(post) => navigate(`/categories/${post.categoryId}/posts/${post.id}`)}
        />
      )}
      {dialog === 'edit-category' && (
        <CategoryFormModal
          category={current}
          onClose={() => setDialog(null)}
          onSaved={() => {
            setDialog(null)
            category.reload()
          }}
        />
      )}
      {dialog === 'delete-category' && (
        <ConfirmDialog
          title="Ištrinti kategoriją?"
          confirmLabel="Ištrinti kategoriją"
          successMessage={`Kategorija „${current.name}“ ištrinta.`}
          onConfirm={() => categoriesApi.remove(categoryId)}
          onClose={() => setDialog(null)}
          onDone={() => navigate('/')}
        >
          <p>
            Kartu su kategorija <strong>{current.name}</strong> bus ištrinti
            {posts.data ? ` ${pluralize(posts.data.totalCount, 'įrašas', 'įrašai', 'įrašų')}` : ' visi jos įrašai'} ir jų komentarai.
            Šio veiksmo atšaukti negalima.
          </p>
        </ConfirmDialog>
      )}
    </>
  )
}
