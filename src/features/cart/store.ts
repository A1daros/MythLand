import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Only identifiers and quantities: prices always come fresh from the API (see CLAUDE.md).
export type CartItem = {
  figurineId: string
  variantId: string | null
  quantity: number
}

type CartState = {
  items: CartItem[]
  add: (figurineId: string, variantId?: string | null) => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (figurineId, variantId = null) =>
        set((state) => {
          const existing = state.items.find(
            (item) => item.figurineId === figurineId && item.variantId === variantId,
          )
          if (!existing) {
            return { items: [...state.items, { figurineId, variantId, quantity: 1 }] }
          }
          return {
            items: state.items.map((item) =>
              item === existing ? { ...item, quantity: item.quantity + 1 } : item,
            ),
          }
        }),
    }),
    { name: 'mythland-cart' },
  ),
)

export const useCartCount = () =>
  useCartStore((state) => state.items.reduce((total, item) => total + item.quantity, 0))
