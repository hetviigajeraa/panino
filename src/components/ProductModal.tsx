import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { categoryLabel, type Product } from '../data/menu'
import { inr } from '../data/orders'
import { ProductPhoto } from './ProductCard'
import { CloseButton, Quantity, useOverlay, VegMark } from './ui'

function Details({ product, close }: { product: Product; close: () => void }) {
  const { add } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [choices, setChoices] = useState<string[]>(() => (product.options ?? []).map((g) => g.choices[0].label))
  const [note, setNote] = useState('')
  const extra = (product.options ?? []).reduce((a, g, i) => a + (g.choices.find((c) => c.label === choices[i])?.extra ?? 0), 0)

  return (
    <div className="grid md:grid-cols-2">
      <ProductPhoto product={product} className="aspect-[4/3] md:aspect-auto md:min-h-[480px]" />
      <div className="flex flex-col gap-4 p-6 sm:p-8">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald">
          {product.veg && <VegMark />}
          {product.group === categoryLabel(product.category) ? product.group : `${categoryLabel(product.category)} · ${product.group}`}
        </p>
        <h2 id="product-title" className="display text-4xl sm:text-5xl">{product.name}</h2>
        <p className="text-ink/70">{product.description}</p>
        {product.sample && <p className="rounded-lg bg-butter p-3 text-sm">Sample combo for the prototype. It is not on the current printed menu.</p>}
        {product.options?.map((group, i) => (
          <fieldset key={group.name}>
            <legend className="mb-2 font-bold">{group.name}</legend>
            {group.choices.map((c) => (
              <label key={c.label} className="flex min-h-11 items-center gap-3">
                <input type="radio" name={group.name} checked={choices[i] === c.label} onChange={() => setChoices(choices.map((v, j) => (j === i ? c.label : v)))} className="accent-emerald" />
                {c.label}
                {c.extra > 0 && ` (+${inr(c.extra)})`}
              </label>
            ))}
          </fieldset>
        ))}
        <label className="block text-sm font-bold">
          Note for this item <span className="font-normal text-ink/60">(optional, e.g. allergies)</span>
          <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={120} className="field mt-1 font-normal" />
        </label>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
          <Quantity value={quantity} onChange={setQuantity} label={product.name} />
          <button
            type="button"
            className="btn btn-green flex-1 whitespace-nowrap"
            onClick={() => {
              add(product, quantity, choices, note.trim())
              close()
            }}
          >
            Add to cart · {inr((product.price + extra) * quantity)}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ProductModal() {
  const { detail, showDetail } = useCart()
  const close = () => showDetail(null)
  const ref = useOverlay(!!detail, close)
  return (
    <AnimatePresence>
      {detail && (
        <motion.div key="backdrop" className="fixed inset-0 z-50 flex items-end justify-center bg-ink/70 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
          <motion.div
            ref={ref}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-title"
            className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-2xl bg-warm outline-none sm:rounded-2xl"
            initial={{ y: 60, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 60, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute right-3 top-3 z-10">
              <CloseButton onClick={close} label="Close product details" />
            </div>
            <Details key={detail.id} product={detail} close={close} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
