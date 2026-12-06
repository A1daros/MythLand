import { z } from 'zod'

// discountPercent comes from the API with the prices: the frontend never calculates discounts.
export const priceSchema = z.object({
  amount: z.number().nonnegative(),
  oldAmount: z.number().nonnegative().nullable(),
  discountPercent: z.number().int().positive().nullable(),
})

export const availabilitySchema = z.enum(['in_stock', 'made_to_order'])

export const heightRangeSchema = z.object({
  from: z.number().positive(),
  to: z.number().positive(),
})

export const figurineSummarySchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  pantheon: z.string(),
  characterType: z.string(),
  priceFrom: priceSchema,
  heightCm: heightRangeSchema,
  availability: availabilitySchema,
  image: z.object({ url: z.string(), alt: z.string() }),
})

export const figurineListSchema = z.object({
  items: z.array(figurineSummarySchema),
})

export type Price = z.infer<typeof priceSchema>
export type Availability = z.infer<typeof availabilitySchema>
export type HeightRange = z.infer<typeof heightRangeSchema>
export type FigurineSummary = z.infer<typeof figurineSummarySchema>
export type FigurineList = z.infer<typeof figurineListSchema>
