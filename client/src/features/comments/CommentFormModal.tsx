import { Save } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { commentsApi } from '../../api/forum'
import type { Comment, CommentInput } from '../../api/types'
import { describedBy, FormField } from '../../components/FormField'
import { Modal } from '../../components/Modal'
import { useFormSubmit } from '../../forms/useFormSubmit'
import { lengthError, limits } from '../../forms/validation'

interface CommentFormModalProps {
  categoryId: number
  comment: Comment
  onClose: () => void
  onSaved: () => void
}

export function CommentFormModal({ categoryId, comment, onClose, onSaved }: CommentFormModalProps) {
  const [content, setContent] = useState(comment.content)
  const { errors, isSubmitting, submit } = useFormSubmit<CommentInput>()

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit({
      validate: () => ({ content: lengthError(content, 'Komentaras', limits.commentContent) }),
      action: () => commentsApi.update(categoryId, comment.postId, comment.id, { content: content.trim() }),
      successMessage: 'Komentaras atnaujintas.',
      errorMessages: { 403: 'Redaguoti galima tik savo komentarus.' },
      onSuccess: onSaved,
    })
  }

  return (
    <Modal
      title="Redaguoti komentarą"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="button button--ghost" onClick={onClose}>
            Atšaukti
          </button>
          <button type="submit" form="comment-edit-form" className="button button--primary" disabled={isSubmitting}>
            <Save size={16} aria-hidden="true" /> {isSubmitting ? 'Saugoma…' : 'Išsaugoti'}
          </button>
        </>
      }
    >
      <form id="comment-edit-form" className="form" onSubmit={handleSubmit} noValidate>
        <FormField id="comment-edit" label="Komentaras" error={errors.content} required>
          <textarea
            id="comment-edit"
            className="input textarea"
            rows={5}
            value={content}
            maxLength={limits.commentContent.max}
            onChange={(event) => setContent(event.target.value)}
            aria-invalid={errors.content !== undefined}
            aria-describedby={describedBy('comment-edit', errors.content)}
          />
        </FormField>
      </form>
    </Modal>
  )
}
