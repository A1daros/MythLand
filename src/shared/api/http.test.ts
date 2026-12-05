import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { z, ZodError } from 'zod'
import { server } from '@/mocks/server'
import { ApiError, apiRequest, apiUrl } from './http'

const itemSchema = z.object({ id: z.string() })

describe('apiUrl', () => {
  it('joins the base URL and the path', () => {
    expect(apiUrl('/figurines')).toBe('http://localhost:3000/api/figurines')
  })
})

describe('apiRequest', () => {
  it('returns parsed data for a valid response', async () => {
    server.use(http.get(apiUrl('/item'), () => HttpResponse.json({ id: '1', extra: true })))

    await expect(apiRequest('/item', itemSchema)).resolves.toEqual({ id: '1' })
  })

  it('throws ApiError with the status for a failed response', async () => {
    server.use(http.get(apiUrl('/item'), () => new HttpResponse(null, { status: 404 })))

    const error = await apiRequest('/item', itemSchema).catch((e: unknown) => e)

    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({ status: 404 })
  })

  it('throws ZodError when the response has an unexpected shape', async () => {
    server.use(http.get(apiUrl('/item'), () => HttpResponse.json({ id: 1 })))

    await expect(apiRequest('/item', itemSchema)).rejects.toBeInstanceOf(ZodError)
  })

  it('sends the method and keeps custom headers', async () => {
    let received: Request | undefined
    server.use(
      http.post(apiUrl('/item'), ({ request }) => {
        received = request
        return HttpResponse.json({ id: '2' })
      }),
    )

    await apiRequest('/item', itemSchema, { method: 'POST', headers: { 'X-Test': 'yes' } })

    expect(received?.headers.get('Accept')).toBe('application/json')
    expect(received?.headers.get('X-Test')).toBe('yes')
  })
})
