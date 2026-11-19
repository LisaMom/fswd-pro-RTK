// lib/cart/cart-store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CartItem = {
  id: number
  title: string
  price: number
  image: string
  qty: number
  selected: boolean
}

type CartState = {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'qty' | 'selected'>) => void
  setQty: (id: number, qty: number) => void
  toggle: (id: number) => void
  remove: (id: number) => void
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((s) => {
          const existing = s.items.find((i) => i.id === item.id)
          if (existing) {
            return {
              items: s.items.map((i) =>
                i.id === item.id ? { ...i, qty: i.qty + 1 } : i
              ),
            }
          }
          return { items: [...s.items, { ...item, qty: 1, selected: true }] }
        }),
      setQty: (id, qty) =>
        set((s) => ({
          items: s.items.map((i) => (i.id === id ? { ...i, qty } : i)),
        })),
      toggle: (id) =>
        set((s) => ({
          items: s.items.map((i) =>
            i.id === id ? { ...i, selected: !i.selected } : i
          ),
        })),
      remove: (id) =>
        set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
    }),
    { name: 'cart' }
  )
)