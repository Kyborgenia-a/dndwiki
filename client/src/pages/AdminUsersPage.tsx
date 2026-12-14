import { ShieldCheck, Trash2 } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { usersApi } from '../api/forum'
import type { User } from '../api/types'
import { useAuth } from '../auth/useAuth'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { Pagination } from '../components/Pagination'
import { SkeletonList } from '../components/Skeleton'
import { ErrorState } from '../components/StateMessages'
import { Avatar, RoleBadge } from '../components/UserBadges'
import { RoleModal } from '../features/users/RoleModal'
import { useApiData } from '../hooks/useApiData'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatDate } from '../utils/format'
import { isSystemAuthor } from '../utils/systemAuthor'

const USERS_PER_PAGE = 10

export function AdminUsersPage() {
  useDocumentTitle('Naudotojai')
  const { user: currentUser } = useAuth()
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState<User | null>(null)
  const [deleting, setDeleting] = useState<User | null>(null)
  const users = useApiData((signal) => usersApi.list({ page, pageSize: USERS_PER_PAGE }, signal), [page])

  return (
    <>
      <h1 className="page-title">Naudotojai</h1>
      <p className="page-lead">Rolių valdymas ir paskyrų šalinimas. Savo paskyros keisti negalima.</p>

      {users.isLoading && users.data === null && <SkeletonList count={4} variant="row" />}
      {users.error && <ErrorState error={users.error} onRetry={users.reload} />}

      {users.data && (
        <div className="card table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Naudotojas</th>
                <th scope="col">El. paštas</th>
                <th scope="col">Rolė</th>
                <th scope="col">Užsiregistravo</th>
                <th scope="col">
                  <span className="visually-hidden">Veiksmai</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {users.data.items.map((user, index) => {
                const isSelf = user.id === currentUser?.id
                const isSystem = isSystemAuthor(user.userName)
                const isLocked = isSelf || isSystem
                return (
                  <tr key={user.id} className="list-enter" style={{ '--i': index } as CSSProperties}>
                    <td data-label="Naudotojas">
                      <span className="author">
                        <Avatar name={user.userName} size="small" /> {user.userName}
                        {isSelf && <span className="tag tag--muted">Jūs</span>}
                        {isSystem && <span className="tag tag--muted">Sistema</span>}
                      </span>
                    </td>
                    <td data-label="El. paštas">{user.email}</td>
                    <td data-label="Rolė">
                      <RoleBadge role={user.role} />
                    </td>
                    <td data-label="Užsiregistravo">{formatDate(user.createdAt)}</td>
                    <td className="data-table__actions">
                      <button type="button" className="button button--secondary button--small" onClick={() => setEditing(user)} disabled={isLocked}>
                        <ShieldCheck size={16} aria-hidden="true" /> Rolė
                      </button>
                      <button type="button" className="button button--danger-outline button--small" onClick={() => setDeleting(user)} disabled={isLocked}>
                        <Trash2 size={16} aria-hidden="true" /> Šalinti
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {users.data && <Pagination page={page} totalPages={users.data.totalPages} onChange={setPage} />}

      {editing && (
        <RoleModal
          user={editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null)
            users.reload()
          }}
        />
      )}
      {deleting && (
        <ConfirmDialog
          title="Pašalinti naudotoją?"
          confirmLabel="Pašalinti"
          successMessage={`Naudotojas ${deleting.userName} pašalintas.`}
          onConfirm={() => usersApi.remove(deleting.id)}
          onClose={() => setDeleting(null)}
          onDone={() => {
            setDeleting(null)
            users.reload()
          }}
        >
          <p>
            Naudotojas <strong>{deleting.userName}</strong> bus pašalintas kartu su visais jo įrašais ir komentarais.
          </p>
        </ConfirmDialog>
      )}
    </>
  )
}
