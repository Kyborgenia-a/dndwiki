import { Save } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { categoriesApi, postsApi } from '../../api/forum'
import type { Post, PostInput } from '../../api/types'
import { describedBy, FormField } from '../../components/FormField'
import { Modal } from '../../components/Modal'
import { useFormSubmit } from '../../forms/useFormSubmit'
import { lengthError, limits } from '../../forms/validation'
import { useApiData } from '../../hooks/useApiData'

interface PostFormModalProps {
  categoryId: number
  post?: Post
  onClose: () => void
  onSaved: (post: Post) => void
}

type PostFormValues = PostInput & { categoryId: number }

export function PostFormModal({ categoryId, post, onClose, onSaved }: PostFormModalProps) {
  const isEditing = post !== undefined
  const [values, setValues] = useState<PostFormValues>({
    title: post?.title ?? '',
    content: post?.content ?? '',
    categoryId,
  })
  const { errors, isSubmitting, submit } = useFormSubmit<PostFormValues>()
  const categories = useApiData((signal) => categoriesApi.list({ pageSize: 50 }, signal), [])

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const input: PostInput = { title: values.title.trim(), content: values.content.trim() }
    submit({
      validate: () => ({
        title: lengthError(values.title, 'Pavadinimas', limits.postTitle),
        content: lengthError(values.content, 'Turinys', limits.postContent),
      }),
      action: () => (isEditing ? postsApi.update(post.categoryId, post.id, input) : postsApi.create(values.categoryId, input)),
      successMessage: isEditing ? 'Įrašas atnaujintas.' : 'Įrašas paskelbtas.',
      errorMessages: { 403: 'Redaguoti galima tik savo įrašus.' },
      onSuccess: onSaved,
    })
  }

  return (
    <Modal
      title={isEditing ? 'Redaguoti įrašą' : 'Naujas įrašas'}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="button button--ghost" onClick={onClose}>
            Atšaukti
          </button>
          <button type="submit" form="post-form" className="button button--primary" disabled={isSubmitting}>
            <Save size={16} aria-hidden="true" /> {isSubmitting ? 'Saugoma…' : isEditing ? 'Išsaugoti' : 'Paskelbti'}
          </button>
        </>
      }
    >
      <form id="post-form" className="form" onSubmit={handleSubmit} noValidate>
        {!isEditing && (
          <FormField id="post-category" label="Kategorija" required>
            <select
              id="post-category"
              className="input select"
              value={values.categoryId}
              onChange={(event) => setValues({ ...values, categoryId: Number(event.target.value) })}
            >
              {(categories.data?.items ?? []).map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
              {categories.data === null && <option value={categoryId}>Kraunama…</option>}
            </select>
          </FormField>
        )}
        <FormField id="post-title" label="Pavadinimas" error={errors.title} required>
          <input
            id="post-title"
            type="text"
            className="input"
            value={values.title}
            maxLength={limits.postTitle.max}
            onChange={(event) => setValues({ ...values, title: event.target.value })}
            aria-invalid={errors.title !== undefined}
            aria-describedby={describedBy('post-title', errors.title)}
          />
        </FormField>
        <FormField
          id="post-content"
          label="Turinys"
          error={errors.content}
          hint={`Bent ${limits.postContent.min} simb. Dabar: ${values.content.trim().length}.`}
          required
        >
          <textarea
            id="post-content"
            className="input textarea"
            rows={8}
            value={values.content}
            maxLength={limits.postContent.max}
            onChange={(event) => setValues({ ...values, content: event.target.value })}
            aria-invalid={errors.content !== undefined}
            aria-describedby={describedBy('post-content', errors.content, 'hint')}
          />
        </FormField>
      </form>
    </Modal>
  )
}
