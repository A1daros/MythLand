import { QueryClient } from '@tanstack/react-query'
import { ApiError } from '@/shared/api'

const MAX_RETRIES = 2

// Client errors (4xx) will not fix themselves, so only network and server errors are retried.
export const shouldRetry = (failureCount: number, error: Error) =>
  failureCount < MAX_RETRIES && !(error instanceof ApiError && error.status < 500)

export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        retry: shouldRetry,
      },
    },
  })
