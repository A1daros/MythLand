import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type FavoritesState = {
  ids: string[]
  toggle: (figurineId: string) => void
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (figurineId) =>
        set((state) => ({
          ids: state.ids.includes(figurineId)
            ? state.ids.filter((id) => id !== figurineId)
            : [...state.ids, figurineId],
        })),
    }),
    { name: 'mythland-favorites' },
  ),
)

export const useIsFavorite = (figurineId: string) =>
  useFavoritesStore((state) => state.ids.includes(figurineId))

export const useFavoritesCount = () => useFavoritesStore((state) => state.ids.length)
