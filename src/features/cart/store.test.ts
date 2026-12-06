import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useCartStore, useIsInCart } from './store'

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

  it('removes every variant of a figurine and keeps the others', () => {
    const { add, removeFigurine } = useCartStore.getState()
    add('fig-1', 'small')
    add('fig-1', 'large')
    add('fig-2')

    removeFigurine('fig-1')

    expect(useCartStore.getState().items).toEqual([
      { figurineId: 'fig-2', variantId: null, quantity: 1 },
    ])
  })

  it('reports whether any variant of a figurine is in the cart', () => {
    const { result } = renderHook(() => useIsInCart('fig-1'))
    expect(result.current).toBe(false)

    act(() => useCartStore.getState().add('fig-1', 'large'))

    expect(result.current).toBe(true)
  })
})
