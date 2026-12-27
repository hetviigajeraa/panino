import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CartLines } from '../components/CartDrawer'
import PickupSlotSelector from '../components/PickupSlotSelector'
import { useCart } from '../context/CartContext'
import { inr, newOrderId, saveOrder, type Order } from '../data/orders'
import { formatDate, formatTime, getPickupDates, getSlots } from '../data/pickupSlots'

type Errors = Partial<Record<'name' | 'contact' | 'time', string>>

function Step({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="border-t-2 border-ink pt-5">
      <h2 className="display mb-5 text-3xl">
        <span className="text-emerald">{n}</span> {title}
      </h2>
      {children}
    </section>
  )
}

export default function Checkout() {
  const { lines, count, subtotal, clear } = useCart()
  const navigate = useNavigate()
  const [dates] = useState(() => getPickupDates())
  const [form, setForm] = useState({ name: '', contact: '', notes: '', date: dates[0], time: '', payment: 'counter' as Order['payment'] })
  const [errors, setErrors] = useState<Errors>({})
  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }))

  if (count === 0)
    return (
      <div className="wrap py-24 text-center">
        <h1 className="display text-6xl">Your cart is empty.</h1>
        <p className="mt-3 text-ink/70">Add something tasty before checking out.</p>
        <Link to="/menu" className="btn btn-green mt-6">Browse the menu</Link>
      </div>
    )

  function submit(e: FormEvent) {
    e.preventDefault()
    const contact = form.contact.trim()
    const next: Errors = {}
    if (form.name.trim().length < 2) next.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) && !/^(\+91[\s-]?)?\d{5}[\s-]?\d{5}$/.test(contact))
      next.contact = 'Enter a college email or a 10-digit mobile number.'
    // Re-check at submit time: the chosen slot may have passed while the form was open.
    if (!getSlots(form.date).some((s) => s.time === form.time && s.status === 'open')) next.time = 'Choose an available pickup slot.'
    setErrors(next)
    const first = Object.keys(next)[0]
    if (first) {
      document.getElementById(first)?.focus()
      document.getElementById(first)?.scrollIntoView({ block: 'center' })
      return
    }
    const order: Order = {
      ...form,
      id: newOrderId(),
      name: form.name.trim(),
      contact,
      notes: form.notes.trim(),
      items: lines.map((l) => ({ name: l.product.name, quantity: l.quantity, unitPrice: l.unitPrice, detail: [l.product.group, ...l.choices, l.note].filter(Boolean).join(' · ') })),
      total: subtotal,
      step: 0,
    }
    saveOrder(order)
    navigate(`/order/${order.id}`)
    clear()
  }

  const error = (key: keyof Errors) =>
    errors[key] && <p id={`${key}-error`} role="alert" className="mt-1 text-sm font-bold text-ink underline decoration-butter decoration-4">{errors[key]}</p>
  const input = (key: 'name' | 'contact', label: string, props: object) => (
    <label className="block font-bold">
      {label}
      <input id={key} value={form[key]} onChange={(e) => { set({ [key]: e.target.value }); setErrors((x) => ({ ...x, [key]: undefined })) }} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-error` : undefined} className="field mt-1 font-normal aria-[invalid=true]:border-ink" {...props} />
      {error(key)}
    </label>
  )

  return (
    <div className="bg-warm">
      <div className="wrap py-10 sm:py-14">
        <h1 className="display text-6xl text-emerald sm:text-8xl">Checkout.</h1>
        <p className="mt-2">Pickup only, at the Panino counter. This is a demo: nothing is sent to the café and no money is taken.</p>
        <form onSubmit={submit} noValidate className="mt-8 grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="min-w-0 space-y-10">
            <Step n="01" title="Your details">
              <div className="grid gap-4 sm:grid-cols-2">
                {input('name', 'Student name', { autoComplete: 'name', maxLength: 60, placeholder: 'Your full name' })}
                {input('contact', 'College email or mobile', { maxLength: 80, placeholder: 'you@college.edu' })}
              </div>
              <label className="mt-4 block font-bold">
                Notes <span className="font-normal text-ink/60">(optional)</span>
                <textarea value={form.notes} onChange={(e) => set({ notes: e.target.value })} rows={3} maxLength={300} className="field mt-1 py-3 font-normal" />
              </label>
            </Step>
            <Step n="02" title="Pickup time">
              <div id="time" tabIndex={-1}>
                <PickupSlotSelector dates={dates} date={form.date} time={form.time} onDate={(date) => set({ date, time: '' })} onTime={(time) => { set({ time }); setErrors((x) => ({ ...x, time: undefined })) }} />
                {error('time')}
              </div>
            </Step>
            <Step n="03" title="Payment">
              <fieldset className="grid gap-3 sm:grid-cols-2">
                <legend className="sr-only">Payment method</legend>
                {([['counter', 'Pay at counter', 'Pay when you collect.'], ['online', 'Online payment', 'Placeholder only. No gateway is connected.']] as const).map(([value, title, text]) => (
                  <label key={value} className="flex cursor-pointer gap-3 rounded-lg border-2 border-mist bg-white p-4 has-checked:border-emerald">
                    <input type="radio" name="payment" checked={form.payment === value} onChange={() => set({ payment: value })} className="mt-1 size-4 accent-emerald" />
                    <span>
                      <span className="block font-bold">{title}</span>
                      <span className="text-sm text-ink/60">{text}</span>
                    </span>
                  </label>
                ))}
              </fieldset>
            </Step>
          </div>

          <aside className="rounded-xl border-2 border-ink bg-white p-5 lg:sticky lg:top-24" aria-label="Order summary">
            <h2 className="display text-3xl">Order summary</h2>
            <div className="max-h-[42vh] overflow-y-auto">
              <CartLines />
            </div>
            <dl className="space-y-2 border-t-2 border-ink pt-4">
              <div className="flex justify-between gap-3">
                <dt>Pickup</dt>
                <dd className="text-right font-bold" aria-live="polite">{form.time ? `${formatDate(form.date)}, ${formatTime(form.time)}` : 'Not selected yet'}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd>{inr(subtotal)}</dd>
              </div>
              <div className="display flex justify-between text-3xl">
                <dt>Total</dt>
                <dd>{inr(subtotal)}</dd>
              </div>
            </dl>
            <button type="submit" className="btn btn-green mt-4 w-full">Place demo order</button>
          </aside>
        </form>
      </div>
    </div>
  )
}
