import { z } from 'zod'

const envSchema = z.object({
  VITE_API_URL: z.url(),
  VITE_API_MOCKS: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
})

export type Env = z.infer<typeof envSchema>

export const parseEnv = (source: Record<string, unknown>): Env => {
  const result = envSchema.safeParse(source)

  if (!result.success) {
    throw new Error(
      `Invalid environment variables (see .env.example):\n${z.prettifyError(result.error)}`,
    )
  }

  return result.data
}

export const env = parseEnv(import.meta.env)
