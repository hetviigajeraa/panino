import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { inr } from '../data/orders'
import { CloseButton, FoodImage, Quantity, useOverlay } from './ui'

export function CartLines() {
  const { lines, setQuantity } = useCart()
  return (
    <ul className="divide-y divide-ink/10">
      {lines.map((l) => (
        <li key={l.key} className="flex gap-3 py-4">
          <FoodImage src={l.product.image} alt="" className={`size-20 shrink-0 rounded-lg bg-mist ${l.product.cutout ? 'object-contain p-1' : 'object-cover'}`} />
          <div className="min-w-0 flex-1">
            <div className="flex justify-between gap-2">
              <p className="font-bold leading-tight">{l.product.name}</p>
              <p className="font-bold tabular-nums">{inr(l.unitPrice * l.quantity)}</p>
            </div>
            <p className="text-sm text-ink/60">{[l.product.group, ...l.choices, l.note && `“${l.note}”`].filter(Boolean).join(' · ')}</p>
            <div className="mt-2 flex items-center justify-between">
              <Quantity value={l.quantity} onChange={(n) => setQuantity(l.key, n)} label={l.product.name} />
              <button type="button" onClick={() => setQuantity(l.key, 0)} className="min-h-11 px-2 text-sm underline hover:text-emerald" aria-label={`Remove ${l.product.name}`}>
                Remove
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function CartDrawer() {
  const { isOpen, setOpen, count, subtotal } = useCart()
  const { key } = useLocation()
  useEffect(() => setOpen(false), [key])
  const close = () => setOpen(false)
  const ref = useOverlay(isOpen, close)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div key="backdrop" className="fixed inset-0 z-50 bg-ink/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
          <motion.aside
            ref={ref}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Your cart"
            className="ml-auto flex h-full w-full max-w-md flex-col bg-warm outline-none"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-emerald px-5 py-4 text-white">
              <h2 className="display text-3xl">Your cart ({count})</h2>
              <CloseButton onClick={close} label="Close cart" />
            </div>
            {count === 0 ? (
              <div className="grid flex-1 place-content-center justify-items-center gap-4 p-8 text-center">
                <FoodImage src={`${import.meta.env.BASE_URL}images/sandwich.webp`} alt="" className="w-56" />
                <p className="display text-3xl">Nothing here yet.</p>
                <p className="text-ink/70">Your next break deserves better than an empty bag.</p>
                <Link to="/menu" onClick={close} className="btn btn-green">Browse the menu</Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5">
                  <CartLines />
                </div>
                <div className="space-y-3 border-t-2 border-ink p-5">
                  <p className="display flex justify-between text-2xl">
                    <span>Subtotal</span>
                    <span>{inr(subtotal)}</span>
                  </p>
                  <p className="text-sm text-ink/60">Pickup at the Panino counter. Choose your time next.</p>
                  <Link to="/checkout" onClick={close} className="btn btn-green w-full">Checkout →</Link>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
