import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import type { Role } from '../api/types'
import { Spinner } from '../components/Spinner'
import { useAuth } from './useAuth'

interface RequireAuthProps {
  children: ReactNode
  roles?: Role[]
}

export function RequireAuth({ children, roles }: RequireAuthProps) {
  const { user, isRestoring } = useAuth()
  const location = useLocation()

  if (isRestoring) {
    return <Spinner label="Tikrinama sesija…" />
  }

  if (user === null) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (roles !== undefined && !roles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  return children
}
