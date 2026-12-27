import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import { categoryLabel, type Product } from '../data/menu'
import { inr } from '../data/orders'
import { FoodImage, Quantity, VegMark } from './ui'

export function ProductPhoto({ product, className = '' }: { product: Product; className?: string }) {
  return (
    <div className={`overflow-hidden ${product.cutout ? 'bg-mist' : ''} ${className}`}>
      <FoodImage
        src={product.image}
        alt={product.name}
        className={`size-full transition-transform duration-500 group-hover:scale-[1.07] ${product.cutout ? 'object-contain p-4 drop-shadow-[0_18px_18px_rgb(0_0_0/0.22)]' : 'object-cover'}`}
      />
    </div>
  )
}

export function AddButton({ product, quantity = 1, className = '' }: { product: Product; quantity?: number; className?: string }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 1200)
    return () => clearTimeout(t)
  }, [added])
  return (
    <button
      type="button"
      className={`btn ${added ? 'bg-butter text-ink' : 'btn-green'} ${className}`}
      onClick={() => {
        add(product, quantity)
        setAdded(true)
      }}
      aria-label={`Add ${product.name} to cart`}
    >
      {added ? 'Added ✓' : 'Add +'}
    </button>
  )
}

export default function ProductCard({ product, withQuantity }: { product: Product; withQuantity?: boolean }) {
  const { showDetail } = useCart()
  const [quantity, setQuantity] = useState(1)
  return (
    <article className="group flex h-full flex-col">
      <button type="button" onClick={() => showDetail(product)} className="relative block w-full overflow-hidden rounded-xl" aria-label={`View ${product.name}`}>
        <ProductPhoto product={product} className="aspect-[4/3] w-full" />
        {(product.jain || product.sample) && (
          <span className="display absolute left-3 top-3 -rotate-3 bg-butter px-3 py-1 text-sm">{product.sample ? 'Sample combo' : 'Jain menu'}</span>
        )}
      </button>
      <div className="flex flex-1 flex-col border-b-2 border-ink pb-4 pt-3">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald">
          {product.veg && <VegMark />}
          {categoryLabel(product.category)}
        </p>
        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="display text-2xl">
            <button type="button" className="text-left uppercase hover:text-emerald" onClick={() => showDetail(product)}>
              {product.name}
            </button>
          </h3>
          <p className="display text-2xl text-emerald">{inr(product.price)}</p>
        </div>
        <p className="mt-1 text-sm text-ink/70">{product.description}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          {withQuantity && <Quantity value={quantity} onChange={setQuantity} label={product.name} />}
          <AddButton product={product} quantity={withQuantity ? quantity : 1} className="flex-1" />
        </div>
      </div>
    </article>
  )
}
