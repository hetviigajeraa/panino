import { motion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'

export function FoodImage({ src, alt, className = '', eager }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])
  if (failed)
    return (
      <div role="img" aria-label={alt} className={`display grid place-items-center bg-butter p-4 text-center text-2xl text-emerald ${className}`}>
        {alt}
      </div>
    )
  return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} className={className} />
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function VegMark() {
  return (
    <span role="img" aria-label="Vegetarian" title="Vegetarian" className="inline-grid size-4 shrink-0 place-items-center border-2 border-emerald bg-white">
      <span className="size-1.5 rounded-full bg-emerald" />
    </span>
  )
}

export function Quantity({ value, onChange, label, min = 1 }: { value: number; onChange: (n: number) => void; label: string; min?: number }) {
  const btn = 'grid size-11 place-items-center text-xl font-bold hover:bg-butter disabled:opacity-30'
  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border-2 border-ink bg-white text-ink" role="group" aria-label={`Quantity of ${label}`}>
      <button type="button" className={btn} disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={`Decrease ${label}`}>
        −
      </button>
      <span className="w-8 text-center font-bold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} disabled={value >= 20} onClick={() => onChange(value + 1)} aria-label={`Increase ${label}`}>
        +
      </button>
    </div>
  )
}

/** Escape to close, background scroll lock, and focus moved in and then restored. */
export function useOverlay(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  const closeRef = useRef(close)
  closeRef.current = close
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return closeRef.current()
      if (e.key !== 'Tab' || !ref.current) return
      const items = [...ref.current.querySelectorAll<HTMLElement>('a[href],button:not(:disabled),input,textarea,select')]
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      previous?.focus()
    }
  }, [open])
  return ref
}

export function CloseButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="grid size-11 place-items-center rounded-full bg-ink text-2xl leading-none text-white hover:bg-emerald">
      ×
    </button>
  )
}
