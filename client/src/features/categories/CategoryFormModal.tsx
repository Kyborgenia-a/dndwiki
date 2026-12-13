import { Save } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { categoriesApi } from '../../api/forum'
import type { Category, CategoryInput } from '../../api/types'
import { describedBy, FormField } from '../../components/FormField'
import { Modal } from '../../components/Modal'
import { useFormSubmit } from '../../forms/useFormSubmit'
import { lengthError, limits } from '../../forms/validation'

interface CategoryFormModalProps {
  category?: Category
  onClose: () => void
  onSaved: (category: Category) => void
}

export function CategoryFormModal({ category, onClose, onSaved }: CategoryFormModalProps) {
  const [values, setValues] = useState<CategoryInput>({
    name: category?.name ?? '',
    description: category?.description ?? '',
  })
  const { errors, isSubmitting, submit } = useFormSubmit<CategoryInput>()
  const isEditing = category !== undefined

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit({
      validate: () => ({
        name: lengthError(values.name, 'Pavadinimas', limits.categoryName),
        description: lengthError(values.description, 'Aprašymas', limits.categoryDescription),
      }),
      action: () => (isEditing ? categoriesApi.update(category.id, values) : categoriesApi.create(values)),
      successMessage: isEditing ? 'Kategorija atnaujinta.' : 'Kategorija sukurta.',
      errorMessages: { 409: `Kategorija „${values.name.trim()}“ jau egzistuoja.`, 403: 'Kategorijas valdyti gali tik administratorius.' },
      onSuccess: onSaved,
    })
  }

  return (
    <Modal
      title={isEditing ? 'Redaguoti kategoriją' : 'Nauja kategorija'}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="button button--ghost" onClick={onClose}>
            Atšaukti
          </button>
          <button type="submit" form="category-form" className="button button--primary" disabled={isSubmitting}>
            <Save size={16} aria-hidden="true" /> {isSubmitting ? 'Saugoma…' : 'Išsaugoti'}
          </button>
        </>
      }
    >
      <form id="category-form" className="form" onSubmit={handleSubmit} noValidate>
        <FormField id="category-name" label="Pavadinimas" error={errors.name} hint="Pvz. „Monstrai“. Pavadinimas turi būti unikalus." required>
          <input
            id="category-name"
            type="text"
            className="input"
            value={values.name}
            maxLength={limits.categoryName.max}
            onChange={(event) => setValues({ ...values, name: event.target.value })}
            aria-invalid={errors.name !== undefined}
            aria-describedby={describedBy('category-name', errors.name, 'hint')}
          />
        </FormField>
        <FormField id="category-description" label="Aprašymas" error={errors.description} hint={`${values.description.length}/${limits.categoryDescription.max} simb.`}>
          <textarea
            id="category-description"
            className="input textarea"
            rows={4}
            value={values.description}
            maxLength={limits.categoryDescription.max}
            onChange={(event) => setValues({ ...values, description: event.target.value })}
            aria-invalid={errors.description !== undefined}
            aria-describedby={describedBy('category-description', errors.description, 'hint')}
          />
        </FormField>
      </form>
    </Modal>
  )
}
