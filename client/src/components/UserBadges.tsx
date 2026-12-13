import type { Role } from '../api/types'
import { roleLabels } from '../auth/permissions'
import { initials } from '../utils/format'

export function Avatar({ name, size = 'medium' }: { name: string; size?: 'small' | 'medium' }) {
  return (
    <span className={`avatar avatar--${size}`} aria-hidden="true">
      {initials(name)}
    </span>
  )
}

export function RoleBadge({ role }: { role: Role }) {
  return <span className={`role-badge role-badge--${role.toLowerCase()}`}>{roleLabels[role]}</span>
}
