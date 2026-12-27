import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getProduct, type Product } from '../data/menu'

export interface CartLine {
  key: string
  productId: string
  quantity: number
  choices: string[]
  note: string
  unitPrice: number
}

interface Cart {
  lines: (CartLine & { product: Product })[]
  count: number
  subtotal: number
  add: (product: Product, quantity?: number, choices?: string[], note?: string) => void
  setQuantity: (key: string, quantity: number) => void
  clear: () => void
  isOpen: boolean
  setOpen: (open: boolean) => void
  detail: Product | null
  showDetail: (product: Product | null) => void
  announcement: string
}

const CartContext = createContext<Cart | null>(null)
const STORAGE = 'panino-cart-v1'

function load(): CartLine[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE) ?? '[]')
    return Array.isArray(saved) ? saved.filter((l) => getProduct(l.productId)) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useState<CartLine[]>(load)
  const [isOpen, setOpen] = useState(false)
  const [detail, showDetail] = useState<Product | null>(null)
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => localStorage.setItem(STORAGE, JSON.stringify(stored)), [stored])

  const value = useMemo<Cart>(() => {
    // Prices come from the current menu, so a menu update never leaves stale prices behind.
    const lines = stored.map((l) => {
      const product = getProduct(l.productId)!
      const extras = (product.options ?? []).flatMap((g) => g.choices).filter((c) => l.choices.includes(c.label))
      return { ...l, product, unitPrice: product.price + extras.reduce((a, c) => a + c.extra, 0) }
    })
    return {
      lines,
      count: lines.reduce((a, l) => a + l.quantity, 0),
      subtotal: lines.reduce((a, l) => a + l.quantity * l.unitPrice, 0),
      add: (product, quantity = 1, choices = [], note = '') => {
        const key = [product.id, ...choices, note].join('|')
        setStored((prev) =>
          prev.some((l) => l.key === key)
            ? prev.map((l) => (l.key === key ? { ...l, quantity: Math.min(20, l.quantity + quantity) } : l))
            : [...prev, { key, productId: product.id, quantity, choices, note, unitPrice: product.price }],
        )
        setAnnouncement(`${quantity} × ${product.name} added to cart`)
      },
      setQuantity: (key, quantity) =>
        setStored((prev) =>
          quantity < 1
            ? prev.filter((l) => l.key !== key)
            : prev.map((l) => (l.key === key ? { ...l, quantity: Math.min(20, quantity) } : l)),
        ),
      clear: () => setStored([]),
      isOpen,
      setOpen,
      detail,
      showDetail,
      announcement,
    }
  }, [stored, isOpen, detail, announcement])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart must be used inside CartProvider')
  return cart
}
