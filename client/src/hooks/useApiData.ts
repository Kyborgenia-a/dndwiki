import { useCallback, useEffect, useState, type DependencyList } from 'react'
import { ApiError } from '../api/client'

interface ApiData<T> {
  data: T | null
  error: ApiError | null
  isLoading: boolean
  reload: () => void
}

/**
 * Loads data from the API when a dependency changes. A newer request aborts the older one,
 * so a slow response cannot overwrite the result of a newer filter.
 */
export function useApiData<T>(load: (signal: AbortSignal) => Promise<T>, dependencies: DependencyList): ApiData<T> {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<ApiError | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [reloadCount, setReloadCount] = useState(0)

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const stableLoad = useCallback(load, dependencies)

  useEffect(() => {
    const controller = new AbortController()
    setIsLoading(true)
    setError(null)

    stableLoad(controller.signal)
      .then((result) => setData(result))
      .catch((reason: unknown) => {
        if (controller.signal.aborted) {
          return
        }
        setError(reason instanceof ApiError ? reason : new ApiError(0, {}))
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      })

    return () => controller.abort()
  }, [stableLoad, reloadCount])

  const reload = useCallback(() => setReloadCount((count) => count + 1), [])

  return { data, error, isLoading, reload }
}
