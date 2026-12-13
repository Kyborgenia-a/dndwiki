import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { onSessionChange, refreshSession, setSession } from '../api/client'
import { authApi } from '../api/forum'
import type { LoginInput, RegisterInput, User } from '../api/types'

interface AuthState {
  user: User | null
  /** True until the first silent refresh finishes, so pages do not redirect to login too early. */
  isRestoring: boolean
  login: (input: LoginInput) => Promise<User>
  register: (input: RegisterInput) => Promise<User>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isRestoring, setIsRestoring] = useState(true)

  useEffect(() => {
    const unsubscribe = onSessionChange((session) => setUser(session?.user ?? null))
    // A page reload loses the in-memory access token; the refresh cookie brings the session back.
    refreshSession().finally(() => setIsRestoring(false))
    return unsubscribe
  }, [])

  const login = useCallback(async (input: LoginInput) => {
    const session = await authApi.login(input)
    setSession(session)
    return session.user
  }, [])

  const register = useCallback(
    async (input: RegisterInput) => {
      await authApi.register(input)
      return login({ userName: input.userName, password: input.password })
    },
    [login],
  )

  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } finally {
      setSession(null)
    }
  }, [])

  const value = useMemo(
    () => ({ user, isRestoring, login, register, logout }),
    [user, isRestoring, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
