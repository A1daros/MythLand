import type { z } from 'zod'
import { env } from '@/shared/config'

export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export const apiUrl = (path: string) => `${env.VITE_API_URL.replace(/\/+$/, '')}${path}`

export const apiRequest = async <Schema extends z.ZodType>(
  path: string,
  schema: Schema,
  init?: RequestInit,
): Promise<z.output<Schema>> => {
  const response = await fetch(apiUrl(path), {
    ...init,
    headers: { Accept: 'application/json', ...init?.headers },
  })

  if (!response.ok) {
    throw new ApiError(response.status, `${init?.method ?? 'GET'} ${path} failed`)
  }

  // A shape mismatch throws a ZodError here, so a backend change fails loudly.
  return schema.parse(await response.json())
}
