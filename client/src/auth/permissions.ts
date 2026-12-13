import type { Role, User } from '../api/types'

// Mirrors the API rules. The API still checks every request; these only decide which buttons to show.
export const isAdmin = (user: User | null) => user?.role === 'Admin'

export const canModerate = (user: User | null) => user?.role === 'Admin' || user?.role === 'Moderator'

export const canModifyContent = (user: User | null, authorId: number) =>
  user !== null && (canModerate(user) || user.id === authorId)

export const roleLabels: Record<Role, string> = {
  Admin: 'Administratorius',
  Moderator: 'Moderatorius',
  Member: 'Narys',
}
