import { motion } from 'framer-motion'
import { ORDER_STEPS, type Order } from '../data/orders'
import { inr } from '../data/orders'
import { formatDate, formatTime } from '../data/pickupSlots'

export function OrderTimeline({ step }: { step: number }) {
  return (
    <ol className="grid md:grid-cols-4">
      {ORDER_STEPS.map((s, i) => {
        const done = i <= step
        return (
          <li key={s.title} aria-current={i === step ? 'step' : undefined} className="relative flex gap-4 pb-8 last:pb-0 md:block md:pb-0 md:pr-4">
            {i < ORDER_STEPS.length - 1 && (
              <span className="absolute left-[27px] top-14 h-[calc(100%-3.5rem)] w-1 bg-mist md:left-14 md:top-[26px] md:h-1 md:w-[calc(100%-3.5rem)]" aria-hidden="true">
                <motion.span className="block size-full bg-emerald" initial={false} animate={{ opacity: i < step ? 1 : 0 }} />
              </span>
            )}
            <motion.span
              initial={false}
              animate={{ scale: i === step ? [1, 1.18, 1] : 1 }}
              className={`display relative grid size-14 shrink-0 place-items-center rounded-full text-2xl ${i === step ? 'bg-butter text-ink' : done ? 'bg-emerald text-white' : 'bg-mist text-ink/40'}`}
            >
              {i < step ? '✓' : i + 1}
            </motion.span>
            <div className={done ? '' : 'text-ink/45'}>
              <p className="display text-2xl md:mt-4">{s.title}</p>
              <p className="text-sm">{s.text}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export function OrderSummary({ order }: { order: Order }) {
  return (
    <div className="rounded-xl border-2 border-ink bg-white p-5 text-left text-ink sm:p-7">
      <dl className="grid gap-4 border-b-2 border-ink pb-5 sm:grid-cols-2">
        {[
          ['Order number', order.id],
          ['Name', order.name],
          ['Pickup slot', `${formatDate(order.date)}, ${formatTime(order.time)}`],
          ['Status', ORDER_STEPS[order.step].title],
          ['Payment', order.payment === 'counter' ? 'Pay at counter' : 'Online (placeholder, not charged)'],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="text-xs font-bold uppercase tracking-widest text-emerald">{k}</dt>
            <dd className="display break-words text-2xl">{v}</dd>
          </div>
        ))}
      </dl>
      <ul className="divide-y divide-mist">
        {order.items.map((item, i) => (
          <li key={i} className="flex justify-between gap-4 py-3">
            <span>
              <strong>{item.quantity} × {item.name}</strong>
              <span className="block text-sm text-ink/60">{item.detail}</span>
            </span>
            <span className="tabular-nums">{inr(item.quantity * item.unitPrice)}</span>
          </li>
        ))}
      </ul>
      {order.notes && <p className="mb-3 text-sm">Notes: {order.notes}</p>}
      <p className="display flex justify-between border-t-2 border-ink pt-4 text-3xl">
        <span>Total</span>
        <span>{inr(order.total)}</span>
      </p>
    </div>
  )
}
