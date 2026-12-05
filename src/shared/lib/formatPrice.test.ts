import { describe, expect, it } from 'vitest'
import { formatPrice } from './formatPrice'

// Intl separates thousands and the currency sign with non-breaking spaces.
const nbsp = (text: string) => text.replace(/ /g, ' ')

describe('formatPrice', () => {
  it.each([
    [1450, '1 450 ₴'],
    [12500, '12 500 ₴'],
    [0, '0 ₴'],
    [1299.5, '1 299,50 ₴'],
    [99.99, '99,99 ₴'],
  ])('formats %d as %s', (amount, expected) => {
    expect(formatPrice(amount)).toBe(nbsp(expected))
  })
})
