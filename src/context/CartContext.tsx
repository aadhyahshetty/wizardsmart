
// src/context/CartContext.tsx
import { createContext, useContext, useState, ReactNode } from "react"
import type { Product } from "../data/products"

// --- Types ---
export type CartItem = {
  product: Product
  qty: number
}

export type CartContextType = {
  items: CartItem[]
  add: (product: Product, qty?: number) => void
  change: (productId: number, qty: number) => void
  remove: (productId: number) => void
  clear: () => void
  total: number
}

// --- Context ---
const CartContext = createContext<CartContextType | undefined>(undefined)

// --- Provider ---
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  // Add item (or increase qty if it exists)
  const add = (product: Product, qty: number = 1) => {
    setItems(prev => {
      const existing = prev.find(ci => ci.product.id === product.id)
      if (existing) {
        return prev.map(ci =>
          ci.product.id === product.id ? { ...ci, qty: ci.qty + qty } : ci
        )
      }
      return [...prev, { product, qty }]
    })
  }

  // Change quantity directly
  const change = (productId: number, qty: number) => {
    if (qty <= 0) return remove(productId)
    setItems(prev =>
      prev.map(ci =>
        ci.product.id === productId ? { ...ci, qty } : ci
      )
    )
  }

  // Remove item completely
  const remove = (productId: number) => {
    setItems(prev => prev.filter(ci => ci.product.id !== productId))
  }

  // Clear cart
  const clear = () => setItems([])

  // Calculate total
  const total = items.reduce((sum, ci) => sum + ci.product.price * ci.qty, 0)

  return (
    <CartContext.Provider value={{ items, add, change, remove, clear, total }}>
      {children}
    </CartContext.Provider>
  )
}

// --- Hook ---
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within a CartProvider")
  return ctx
}
