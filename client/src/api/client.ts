import type { AuthResponse } from './types'

/**
 * HTTP client for the forum API.
 * The access token is kept only in memory (not localStorage), so a script injected into the page
 * cannot read it from storage. The refresh token lives in an HttpOnly cookie that the browser sends
 * to /api/auth/refresh by itself.
 */

type FieldErrors = Record<string, string[]>

interface ProblemDetails {
  title?: string
  detail?: string
  status?: number
  errors?: FieldErrors
}

// The API writes problem titles in English; the UI shows these instead.
const statusMessages: Record<number, string> = {
  0: 'Nepavyko pasiekti serverio. Patikrinkite interneto ryšį.',
  400: 'Užklausa neteisinga.',
  401: 'Sesija baigėsi. Prisijunkite iš naujo.',
  403: 'Neturite teisės atlikti šio veiksmo.',
  404: 'Įrašas nerastas. Galbūt jis jau ištrintas.',
  409: 'Toks įrašas jau egzistuoja.',
  422: 'Patikrinkite pažymėtus laukus.',
}

export class ApiError extends Error {
  readonly status: number
  readonly problemTitle: string | undefined
  readonly fieldErrors: FieldErrors

  constructor(status: number, problem: ProblemDetails) {
    super(statusMessages[status] ?? `Serverio klaida (${status}). Bandykite vėliau.`)
    this.status = status
    this.problemTitle = problem.title
    this.fieldErrors = normalizeFieldErrors(problem.errors ?? {})
  }

  static async fromResponse(response: Response): Promise<ApiError> {
    const isJson = response.headers.get('Content-Type')?.includes('json') ?? false
    const problem: ProblemDetails = isJson ? await response.json().catch(() => ({})) : {}
    return new ApiError(response.status, problem)
  }
}

// The API reports fields as "Title" or "$.title"; forms use "title".
function normalizeFieldErrors(errors: FieldErrors): FieldErrors {
  const normalized: FieldErrors = {}
  for (const [key, messages] of Object.entries(errors)) {
    const field = key.replace(/^\$\.?/, '')
    const name = field.length === 0 ? 'body' : field.charAt(0).toLowerCase() + field.slice(1)
    normalized[name] = [...(normalized[name] ?? []), ...messages]
  }
  return normalized
}

type SessionListener = (session: AuthResponse | null) => void

let accessToken: string | null = null
let refreshInFlight: Promise<AuthResponse | null> | null = null
const sessionListeners = new Set<SessionListener>()

export function onSessionChange(listener: SessionListener): () => void {
  sessionListeners.add(listener)
  return () => sessionListeners.delete(listener)
}

export function setSession(session: AuthResponse | null): void {
  accessToken = session?.accessToken ?? null
  sessionListeners.forEach((listener) => listener(session))
}

/**
 * Exchanges the refresh-token cookie for a new access token.
 * Parallel callers share one request, because the API rotates the refresh token
 * and a second request with the old cookie would be treated as token theft.
 */
export function refreshSession(): Promise<AuthResponse | null> {
  refreshInFlight ??= requestNewTokens().finally(() => {
    refreshInFlight = null
  })
  return refreshInFlight
}

async function requestNewTokens(): Promise<AuthResponse | null> {
  try {
    const response = await fetch('/api/auth/refresh', { method: 'POST', credentials: 'same-origin' })
    const session = response.ok ? ((await response.json()) as AuthResponse) : null
    setSession(session)
    return session
  } catch {
    setSession(null)
    return null
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: unknown
  signal?: AbortSignal
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  let response = await send(path, options)

  // An expired access token is renewed once, then the original request is repeated.
  if (response.status === 401 && accessToken !== null) {
    const session = await refreshSession()
    if (session !== null) {
      response = await send(path, options)
    }
  }

  if (!response.ok) {
    throw await ApiError.fromResponse(response)
  }

  return response.status === 204 ? (undefined as T) : ((await response.json()) as T)
}

function send(path: string, { method = 'GET', body, signal }: RequestOptions): Promise<Response> {
  const headers: Record<string, string> = { Accept: 'application/json' }
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }
  if (accessToken !== null) {
    headers.Authorization = `Bearer ${accessToken}`
  }

  return fetch(path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
    credentials: 'same-origin',
  })
}

export function toQueryString(params: object): string {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value))
    }
  }
  const text = query.toString()
  return text.length > 0 ? `?${text}` : ''
}
