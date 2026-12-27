import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { OrderSummary, OrderTimeline } from '../components/OrderStatus'
import { findOrder, inr, listOrders, ORDER_STEPS, saveOrder } from '../data/orders'

export default function TrackOrder() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [, refresh] = useState(0)
  const orders = listOrders()
  const order = id ? findOrder(id) : orders[0]

  function search(e: FormEvent) {
    e.preventDefault()
    if (query.trim()) navigate(`/track/${encodeURIComponent(query.trim().toUpperCase())}`)
  }

  function setStep(step: number) {
    saveOrder({ ...order!, step })
    refresh((n) => n + 1)
  }

  return (
    <div className="bg-warm">
      <div className="wrap max-w-5xl py-10 sm:py-14">
        <h1 className="display text-6xl text-emerald sm:text-8xl">Track your order.</h1>
        <p className="mt-2">Demo tracking: there is no live kitchen connection yet.</p>
        <form onSubmit={search} className="mt-6 flex max-w-md gap-2">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Order number, e.g. PNO-AB12C" aria-label="Order number" className="field min-w-0" />
          <button type="submit" className="btn btn-green">Find</button>
        </form>

        {!order ? (
          <div className="py-16 text-center">
            <p className="display text-4xl">{id ? 'No order with that number.' : 'No orders yet.'}</p>
            <p className="mt-2 text-ink/70">Demo orders are only stored in the browser where they were placed.</p>
            <Link to="/menu" className="btn btn-green mt-5">Order now</Link>
          </div>
        ) : (
          <>
            <section className="mt-10 rounded-xl bg-white p-5 sm:p-8" aria-label="Order progress">
              <h2 className="display mb-8 text-3xl">{order.id}</h2>
              <p className="sr-only" aria-live="polite">Status: {ORDER_STEPS[order.step].title}</p>
              <OrderTimeline step={order.step} />
              <div className="mt-8 flex flex-wrap items-center gap-3 rounded-lg bg-butter p-4">
                <p className="mr-auto text-sm font-bold">Demo controls: move this order along yourself.</p>
                <button type="button" className="btn btn-green" disabled={order.step === ORDER_STEPS.length - 1} onClick={() => setStep(order.step + 1)}>Next status</button>
                <button type="button" className="btn btn-outline hover:bg-ink hover:text-white" disabled={order.step === 0} onClick={() => setStep(0)}>Reset</button>
              </div>
            </section>
            <div className="mt-6">
              <OrderSummary order={order} />
            </div>
          </>
        )}

        {orders.length > 1 && (
          <nav className="mt-10" aria-label="Recent demo orders">
            <h2 className="display mb-3 text-2xl">Recent orders</h2>
            <ul className="flex flex-wrap gap-2">
              {orders.map((o) => (
                <li key={o.id}>
                  <Link to={`/track/${o.id}`} aria-current={o.id === order?.id ? 'page' : undefined} className="block rounded-lg border-2 border-ink px-4 py-2 font-bold aria-[current]:bg-ink aria-[current]:text-white">
                    {o.id} · {inr(o.total)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </div>
  )
}
