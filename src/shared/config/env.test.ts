import { describe, expect, it } from 'vitest'
import { parseEnv } from './env'

describe('parseEnv', () => {
  it('parses a valid environment', () => {
    expect(parseEnv({ VITE_API_URL: 'https://api.mythland.ua', VITE_API_MOCKS: 'true' })).toEqual({
      VITE_API_URL: 'https://api.mythland.ua',
      VITE_API_MOCKS: true,
    })
  })

  it('turns mocks off when VITE_API_MOCKS is missing', () => {
    expect(parseEnv({ VITE_API_URL: 'https://api.mythland.ua' }).VITE_API_MOCKS).toBe(false)
  })

  it('throws a readable error when VITE_API_URL is missing', () => {
    expect(() => parseEnv({})).toThrow(/Invalid environment variables[\s\S]*VITE_API_URL/)
  })

  it('rejects an invalid URL and an unknown mocks value', () => {
    expect(() => parseEnv({ VITE_API_URL: 'not a url' })).toThrow(/VITE_API_URL/)
    expect(() =>
      parseEnv({ VITE_API_URL: 'https://api.mythland.ua', VITE_API_MOCKS: 'yes' }),
    ).toThrow(/VITE_API_MOCKS/)
  })
})
