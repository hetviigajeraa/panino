import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'
import { categories, categoryLabel, products } from '../data/menu'
import { inr } from '../data/orders'

export default function Menu() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [jain, setJain] = useState(false)
  const { count, subtotal, setOpen } = useCart()
  const requested = params.get('category')
  const category = categories.some((c) => c.id === requested) ? requested! : 'all'
  const tabs = useRef<HTMLDivElement>(null)

  // Keep the active filter visible in the scrollable bar on phones.
  useEffect(() => {
    const bar = tabs.current
    const tab = bar?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (bar && tab) bar.scrollTo({ left: tab.offsetLeft - 16, behavior: 'smooth' })
  }, [category])

  const q = query.trim().toLowerCase()
  const matches = products.filter(
    (p) =>
      (category === 'all' || p.category === category) &&
      (!jain || p.jain) &&
      (!q || `${p.name} ${p.group} ${categoryLabel(p.category)} ${p.description}`.toLowerCase().includes(q)),
  )
  const order = categories.map((c) => c.id)
  const sorted = [...matches].sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category))
  const groups = [...new Set(sorted.map((p) => p.group))]

  return (
    <>
      <header className="bg-emerald text-white">
        <div className="wrap py-10 sm:py-16">
          <h1 className="display text-6xl text-butter sm:text-8xl lg:text-9xl">The menu.</h1>
          <p className="mt-3 max-w-xl text-lg">All vegetarian. Add what you like, pick a time, collect at the counter. Prices in INR, as printed on the Panino menu.</p>
        </div>
      </header>

      <div className="sticky top-[72px] z-30 border-b border-mist bg-white">
        <div className="wrap flex flex-col gap-2 py-3 xl:flex-row xl:items-center">
          <div ref={tabs} className="relative -mx-4 flex gap-1 overflow-x-auto px-4 [scrollbar-width:none] xl:mx-0 xl:flex-1 xl:px-0" role="group" aria-label="Menu categories">
            {[{ id: 'all', label: 'All' }, ...categories].map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={category === c.id}
                onClick={() => setParams({ category: c.id }, { replace: true })}
                className="display relative min-h-11 shrink-0 rounded-lg px-4 text-lg aria-pressed:text-white"
              >
                {category === c.id && <motion.span layoutId="tab" className="absolute inset-0 rounded-lg bg-emerald" />}
                <span className="relative">{c.label}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the menu" aria-label="Search the menu" className="field min-w-0 flex-1 xl:w-64" />
            <button type="button" aria-pressed={jain} onClick={() => setJain(!jain)} className="min-h-12 shrink-0 rounded-lg border-2 border-emerald px-4 font-bold text-emerald aria-pressed:bg-emerald aria-pressed:text-white">
              Jain only
            </button>
          </div>
        </div>
      </div>

      <div className="wrap min-h-[50vh] py-10">
        <p className="sr-only" aria-live="polite">{matches.length} items</p>
        {groups.length === 0 ? (
          <div className="py-16 text-center">
            <p className="display text-4xl">No matches.</p>
            <p className="mt-2 text-ink/70">Try another word or clear the filters.</p>
            <button type="button" className="btn btn-green mt-5" onClick={() => { setQuery(''); setJain(false); setParams({ category: 'all' }) }}>
              Clear filters
            </button>
          </div>
        ) : (
          <motion.div key={`${category}-${jain}`} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-14">
            {groups.map((g) => {
              const items = sorted.filter((p) => p.group === g)
              return (
                <section key={g} aria-label={g}>
                  <h2 className="display mb-5 flex items-baseline gap-3 text-4xl text-emerald sm:text-5xl">
                    {g}
                    <span className="whitespace-nowrap font-sans text-sm font-bold normal-case text-ink/50">{items.length} items</span>
                  </h2>
                  {g === 'Sample Combos' && <p className="mb-5 max-w-xl rounded-lg bg-butter p-4 text-sm">These are sample combos to show how combos would work. They are not on the current printed menu, and each is priced as the sum of its items.</p>}
                  <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {items.map((p) => (
                      <ProductCard key={p.id} product={p} withQuantity />
                    ))}
                  </div>
                </section>
              )
            })}
          </motion.div>
        )}
        <p className="mt-12 text-sm text-ink/60">Please tell the counter about any allergies. Photos are for representation; descriptions are placeholder copy.</p>
      </div>

      {count > 0 && (
        <div className="sticky bottom-0 z-30 p-3 sm:pointer-events-none sm:flex sm:justify-end sm:p-5">
          <button type="button" onClick={() => setOpen(true)} className="btn btn-green pointer-events-auto w-full justify-between shadow-xl sm:w-80">
            <span>View cart · {count}</span>
            <span>{inr(subtotal)}</span>
          </button>
        </div>
      )}
    </>
  )
}
