import { describe, expect, it } from 'vitest'
import { useCartStore } from './store'

describe('cart store', () => {
  it('adds a new item with quantity 1 and increments it on repeat', () => {
    const { add } = useCartStore.getState()

    add('fig-1')
    add('fig-1')
    add('fig-2')

    expect(useCartStore.getState().items).toEqual([
      { figurineId: 'fig-1', variantId: null, quantity: 2 },
      { figurineId: 'fig-2', variantId: null, quantity: 1 },
    ])
  })

  it('keeps variants of the same figurine as separate items', () => {
    const { add } = useCartStore.getState()

    add('fig-1', 'small')
    add('fig-1', 'large')

    expect(useCartStore.getState().items).toHaveLength(2)
  })

  it('stores only identifiers and quantities, never prices', () => {
    useCartStore.getState().add('fig-1')

    expect(Object.keys(useCartStore.getState().items[0]).sort()).toEqual([
      'figurineId',
      'quantity',
      'variantId',
    ])
  })
})
