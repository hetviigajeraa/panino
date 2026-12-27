/** Demo orders live in this browser only. Swap these functions for API calls later. */

export const ORDER_STEPS = [
  { title: 'Order received', text: 'Your demo order has been recorded.' },
  { title: 'Preparing', text: 'The kitchen would be working on it now.' },
  { title: 'Ready for pickup', text: 'Head to the Panino counter.' },
  { title: 'Collected', text: 'Enjoy your break.' },
]

export interface Order {
  id: string
  name: string
  contact: string
  notes: string
  date: string
  time: string
  payment: 'counter' | 'online'
  items: { name: string; quantity: number; unitPrice: number; detail: string }[]
  total: number
  step: number
}

const STORAGE = 'panino-orders-v1'

export function listOrders(): Order[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE) ?? '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export const findOrder = (id: string) => listOrders().find((o) => o.id.toLowerCase() === id.trim().toLowerCase())

export function saveOrder(order: Order) {
  const rest = listOrders().filter((o) => o.id !== order.id)
  localStorage.setItem(STORAGE, JSON.stringify([order, ...rest].slice(0, 10)))
}

export const newOrderId = () => `PNO-${Math.random().toString(36).slice(2, 7).toUpperCase()}`

export const inr = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)
