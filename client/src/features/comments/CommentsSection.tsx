import { MessageSquare, Pencil, Send, Trash2 } from 'lucide-react'
import { useState, type CSSProperties, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { commentsApi } from '../../api/forum'
import type { Comment, CommentInput } from '../../api/types'
import { canModifyContent } from '../../auth/permissions'
import { useAuth } from '../../auth/useAuth'
import { ConfirmDialog } from '../../components/ConfirmDialog'
import { describedBy, FormField } from '../../components/FormField'
import { Pagination } from '../../components/Pagination'
import { SkeletonList } from '../../components/Skeleton'
import { EmptyState, ErrorState } from '../../components/StateMessages'
import { Avatar } from '../../components/UserBadges'
import { useFormSubmit } from '../../forms/useFormSubmit'
import { lengthError, limits } from '../../forms/validation'
import { useApiData } from '../../hooks/useApiData'
import { formatDateTime, pluralize } from '../../utils/format'
import { CommentFormModal } from './CommentFormModal'

const COMMENTS_PER_PAGE = 5

interface CommentsSectionProps {
  categoryId: number
  postId: number
}

export function CommentsSection({ categoryId, postId }: CommentsSectionProps) {
  const { user } = useAuth()
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState<Comment | null>(null)
  const [deleting, setDeleting] = useState<Comment | null>(null)
  const comments = useApiData(
    (signal) => commentsApi.list(categoryId, postId, { page, pageSize: COMMENTS_PER_PAGE }, signal),
    [categoryId, postId, page],
  )

  const afterNewComment = (totalAfterAdding: number) => {
    const lastPage = Math.ceil(totalAfterAdding / COMMENTS_PER_PAGE)
    if (lastPage === page) {
      comments.reload()
    } else {
      setPage(lastPage)
    }
  }

  return (
    <section className="comments" aria-labelledby="comments-title">
      <h2 id="comments-title" className="section-title">
        <MessageSquare size={22} aria-hidden="true" /> Komentarai
        {comments.data && <span className="section-title__count">{comments.data.totalCount}</span>}
      </h2>

      {comments.isLoading && comments.data === null && <SkeletonList count={2} variant="row" />}
      {comments.error && <ErrorState error={comments.error} onRetry={comments.reload} />}

      {comments.data && comments.data.items.length === 0 && (
        <EmptyState title="Komentarų dar nėra">
          <p>Būk pirmas, pasidalink savo nuomone.</p>
        </EmptyState>
      )}

      {comments.data && comments.data.items.length > 0 && (
        <ol className="comment-list">
          {comments.data.items.map((comment, index) => (
            <li key={comment.id} className="comment list-enter" style={{ '--i': index } as CSSProperties}>
              <Avatar name={comment.authorName} />
              <div className="comment__body">
                <header className="comment__header">
                  <strong>{comment.authorName}</strong>
                  <time dateTime={comment.createdAt}>{formatDateTime(comment.createdAt)}</time>
                </header>
                <p className="comment__text">{comment.content}</p>
                {canModifyContent(user, comment.authorId) && (
                  <div className="comment__actions">
                    <button type="button" className="text-button" onClick={() => setEditing(comment)}>
                      <Pencil size={14} aria-hidden="true" /> Redaguoti
                    </button>
                    <button type="button" className="text-button text-button--danger" onClick={() => setDeleting(comment)}>
                      <Trash2 size={14} aria-hidden="true" /> Ištrinti
                    </button>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      {comments.data && <Pagination page={page} totalPages={comments.data.totalPages} onChange={setPage} />}

      {user !== null ? (
        <NewCommentForm
          categoryId={categoryId}
          postId={postId}
          onAdded={() => afterNewComment((comments.data?.totalCount ?? 0) + 1)}
        />
      ) : (
        <p className="notice">
          <Link to="/login">Prisijunk</Link>, kad galėtum komentuoti.
        </p>
      )}

      {editing && (
        <CommentFormModal
          categoryId={categoryId}
          comment={editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null)
            comments.reload()
          }}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Ištrinti komentarą?"
          confirmLabel="Ištrinti"
          successMessage="Komentaras ištrintas."
          onConfirm={() => commentsApi.remove(categoryId, postId, deleting.id)}
          onClose={() => setDeleting(null)}
          onDone={() => {
            setDeleting(null)
            const remainingOnPage = (comments.data?.items.length ?? 1) - 1
            if (remainingOnPage === 0 && page > 1) setPage(page - 1)
            else comments.reload()
          }}
        >
          <p>
            Komentaras, kurį parašė <strong>{deleting.authorName}</strong>, bus ištrintas visam laikui.
          </p>
          <blockquote className="quote">{deleting.content}</blockquote>
        </ConfirmDialog>
      )}
    </section>
  )
}

interface NewCommentFormProps {
  categoryId: number
  postId: number
  onAdded: () => void
}

function NewCommentForm({ categoryId, postId, onAdded }: NewCommentFormProps) {
  const [content, setContent] = useState('')
  const { errors, isSubmitting, submit } = useFormSubmit<CommentInput>()

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit({
      validate: () => ({ content: lengthError(content, 'Komentaras', limits.commentContent) }),
      action: () => commentsApi.create(categoryId, postId, { content: content.trim() }),
      successMessage: 'Komentaras paskelbtas.',
      onSuccess: () => {
        setContent('')
        onAdded()
      },
    })
  }

  return (
    <form className="form comment-form card" onSubmit={handleSubmit} noValidate>
      <FormField
        id="new-comment"
        label="Naujas komentaras"
        error={errors.content}
        hint={pluralize(limits.commentContent.max - content.length, 'simbolis liko', 'simboliai liko', 'simbolių liko')}
      >
        <textarea
          id="new-comment"
          className="input textarea"
          rows={3}
          placeholder="Ką manai apie šį įrašą?"
          value={content}
          maxLength={limits.commentContent.max}
          onChange={(event) => setContent(event.target.value)}
          aria-invalid={errors.content !== undefined}
          aria-describedby={describedBy('new-comment', errors.content, 'hint')}
        />
      </FormField>
      <div className="form__actions">
        <button type="submit" className="button button--primary" disabled={isSubmitting}>
          <Send size={16} aria-hidden="true" /> {isSubmitting ? 'Siunčiama…' : 'Komentuoti'}
        </button>
      </div>
    </form>
  )
}
