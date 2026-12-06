import { describe, expect, it } from 'vitest'
import { useFavoritesStore } from './store'

describe('favorites store', () => {
  it('adds a figurine and removes it on the second toggle', () => {
    const { toggle } = useFavoritesStore.getState()

    toggle('fig-1')
    toggle('fig-2')
    expect(useFavoritesStore.getState().ids).toEqual(['fig-1', 'fig-2'])

    toggle('fig-1')
    expect(useFavoritesStore.getState().ids).toEqual(['fig-2'])
  })

  it('persists favorites to localStorage', () => {
    useFavoritesStore.getState().toggle('fig-3')

    expect(JSON.parse(localStorage.getItem('mythland-favorites') ?? '{}')).toMatchObject({
      state: { ids: ['fig-3'] },
    })
  })
})
