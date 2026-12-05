import { describe, expect, it } from 'vitest'
import { ApiError } from '@/shared/api'
import { shouldRetry } from './queryClient'

describe('shouldRetry', () => {
  it('retries network and server errors up to two times', () => {
    expect(shouldRetry(0, new TypeError('Failed to fetch'))).toBe(true)
    expect(shouldRetry(1, new ApiError(503, 'GET /figurines failed'))).toBe(true)
    expect(shouldRetry(2, new ApiError(503, 'GET /figurines failed'))).toBe(false)
  })

  it('does not retry client errors', () => {
    expect(shouldRetry(0, new ApiError(404, 'GET /figurines/x failed'))).toBe(false)
    expect(shouldRetry(0, new ApiError(400, 'GET /figurines failed'))).toBe(false)
  })
})
