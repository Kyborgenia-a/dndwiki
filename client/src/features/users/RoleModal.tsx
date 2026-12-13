import { Save } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { usersApi } from '../../api/forum'
import type { Role, User } from '../../api/types'
import { roleLabels } from '../../auth/permissions'
import { Modal } from '../../components/Modal'
import { useFormSubmit } from '../../forms/useFormSubmit'

const roleDescriptions: Record<Role, string> = {
  Member: 'Rašo įrašus ir komentarus, taiso tik savo turinį.',
  Moderator: 'Papildomai gali taisyti ir šalinti bet kurį įrašą ar komentarą.',
  Admin: 'Pilnos teisės: kategorijos ir naudotojų valdymas.',
}

const roles: Role[] = ['Member', 'Moderator', 'Admin']

interface RoleModalProps {
  user: User
  onClose: () => void
  onSaved: () => void
}

export function RoleModal({ user, onClose, onSaved }: RoleModalProps) {
  const [role, setRole] = useState<Role>(user.role)
  const { isSubmitting, submit } = useFormSubmit<{ role: Role }>()

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit({
      validate: () => ({}),
      action: () => usersApi.changeRole(user.id, role),
      successMessage: `${user.userName} rolė pakeista į „${roleLabels[role]}“.`,
      onSuccess: onSaved,
    })
  }

  return (
    <Modal
      title={`Keisti rolę: ${user.userName}`}
      onClose={onClose}
      size="small"
      footer={
        <>
          <button type="button" className="button button--ghost" onClick={onClose}>
            Atšaukti
          </button>
          <button type="submit" form="role-form" className="button button--primary" disabled={isSubmitting || role === user.role}>
            <Save size={16} aria-hidden="true" /> Išsaugoti
          </button>
        </>
      }
    >
      <form id="role-form" className="form" onSubmit={handleSubmit}>
        <fieldset className="radio-group">
          <legend className="field__label">Rolė</legend>
          {roles.map((option) => (
            <label key={option} className={`radio-card${role === option ? ' is-selected' : ''}`}>
              <input type="radio" name="role" value={option} checked={role === option} onChange={() => setRole(option)} />
              <span>
                <strong>{roleLabels[option]}</strong>
                <small>{roleDescriptions[option]}</small>
              </span>
            </label>
          ))}
        </fieldset>
        <p className="field__hint">Pakeitus rolę, naudotojas atjungiamas ir turi prisijungti iš naujo.</p>
      </form>
    </Modal>
  )
}
