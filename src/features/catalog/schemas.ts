import { z } from 'zod'

export const priceSchema = z.object({
  amount: z.number().nonnegative(),
  oldAmount: z.number().nonnegative().nullable(),
})

// A figurine can have variants with different prices, so the list shows the lowest one.
export const figurineSummarySchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  pantheon: z.string(),
  priceFrom: priceSchema,
  image: z.object({ url: z.string(), alt: z.string() }),
})

export const figurineListSchema = z.object({
  items: z.array(figurineSummarySchema),
})

export type Price = z.infer<typeof priceSchema>
export type FigurineSummary = z.infer<typeof figurineSummarySchema>
export type FigurineList = z.infer<typeof figurineListSchema>
