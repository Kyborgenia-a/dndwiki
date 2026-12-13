import { CalendarDays, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { categoriesApi, postsApi } from '../api/forum'
import { canModifyContent } from '../auth/permissions'
import { useAuth } from '../auth/useAuth'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { Spinner } from '../components/Spinner'
import { ErrorState } from '../components/StateMessages'
import { Avatar } from '../components/UserBadges'
import { CommentsSection } from '../features/comments/CommentsSection'
import { PostFormModal } from '../features/posts/PostFormModal'
import { useApiData } from '../hooks/useApiData'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatDateTime } from '../utils/format'
import { NotFoundPage } from './NotFoundPage'

export function PostPage() {
  const params = useParams()
  const categoryId = Number(params.categoryId)
  const postId = Number(params.postId)
  const { user } = useAuth()
  const navigate = useNavigate()
  const [dialog, setDialog] = useState<'edit' | 'delete' | null>(null)

  const category = useApiData((signal) => categoriesApi.get(categoryId, signal), [categoryId])
  const post = useApiData((signal) => postsApi.get(categoryId, postId, signal), [categoryId, postId])
  useDocumentTitle(post.data?.title)

  if (post.error?.status === 404) {
    return <NotFoundPage />
  }
  if (post.error) {
    return <ErrorState error={post.error} onRetry={post.reload} />
  }
  if (post.data === null) {
    return <Spinner />
  }

  const current = post.data
  const categoryName = category.data?.name ?? 'Kategorija'

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Kategorijos', to: '/' },
          { label: categoryName, to: `/categories/${categoryId}` },
          { label: current.title },
        ]}
      />

      <article className="card article">
        <header className="article__header">
          <Link to={`/categories/${categoryId}`} className="tag">
            {categoryName}
          </Link>
          <h1 className="page-title">{current.title}</h1>
          <div className="article__meta">
            <span className="author">
              <Avatar name={current.authorName} /> {current.authorName}
            </span>
            <span>
              <CalendarDays size={16} aria-hidden="true" />
              <time dateTime={current.createdAt}>{formatDateTime(current.createdAt)}</time>
            </span>
          </div>
        </header>
        <div className="article__content">{current.content}</div>
        {canModifyContent(user, current.authorId) && (
          <footer className="toolbar article__actions">
            <button type="button" className="button button--secondary" onClick={() => setDialog('edit')}>
              <Pencil size={16} aria-hidden="true" /> Redaguoti
            </button>
            <button type="button" className="button button--danger-outline" onClick={() => setDialog('delete')}>
              <Trash2 size={16} aria-hidden="true" /> Ištrinti
            </button>
          </footer>
        )}
      </article>

      <CommentsSection categoryId={categoryId} postId={postId} />

      {dialog === 'edit' && (
        <PostFormModal
          categoryId={categoryId}
          post={current}
          onClose={() => setDialog(null)}
          onSaved={() => {
            setDialog(null)
            post.reload()
          }}
        />
      )}
      {dialog === 'delete' && (
        <ConfirmDialog
          title="Ištrinti įrašą?"
          confirmLabel="Ištrinti įrašą"
          successMessage="Įrašas ištrintas."
          onConfirm={() => postsApi.remove(categoryId, postId)}
          onClose={() => setDialog(null)}
          onDone={() => navigate(`/categories/${categoryId}`)}
        >
          <p>
            Įrašas <strong>„{current.title}“</strong> ir visi jo komentarai bus ištrinti visam laikui.
          </p>
        </ConfirmDialog>
      )}
    </>
  )
}
