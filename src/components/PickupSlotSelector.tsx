import { formatDate, getSlots } from '../data/pickupSlots'

interface Props {
  dates: string[]
  date: string
  time: string
  onDate: (date: string) => void
  onTime: (time: string) => void
}

export default function PickupSlotSelector({ dates, date, time, onDate, onTime }: Props) {
  const slots = getSlots(date)
  const periods = [
    { name: 'Morning', slots: slots.filter((s) => s.time < '12:00') },
    { name: 'Afternoon', slots: slots.filter((s) => s.time >= '12:00') },
  ].filter((p) => p.slots.some((s) => s.status !== 'past'))

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Pickup date">
        {dates.map((d) => (
          <button key={d} type="button" aria-pressed={d === date} onClick={() => onDate(d)} className="min-h-12 shrink-0 rounded-lg border-2 border-mist bg-white px-4 font-bold aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white">
            {formatDate(d)}
          </button>
        ))}
      </div>
      {periods.map((p) => (
        <fieldset key={p.name} className="mt-4">
          <legend className="mb-2 text-sm font-bold uppercase tracking-widest text-emerald">{p.name}</legend>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
            {p.slots.map((s) => (
              <button
                key={s.time}
                type="button"
                disabled={s.status !== 'open'}
                aria-pressed={s.time === time}
                aria-label={`${s.label}${s.status === 'full' ? ', fully booked' : s.status === 'past' ? ', time passed' : ''}`}
                onClick={() => onTime(s.time)}
                className="min-h-12 rounded-lg border-2 border-emerald/30 bg-white text-sm font-bold transition hover:border-emerald disabled:border-transparent disabled:bg-mist disabled:text-ink/35 aria-pressed:border-emerald aria-pressed:bg-emerald aria-pressed:text-white"
              >
                {s.label}
                {s.status === 'full' && <span className="block text-[10px] uppercase">Full</span>}
              </button>
            ))}
          </div>
        </fieldset>
      ))}
      <p className="mt-3 text-sm text-ink/60">Demo availability and hours. Live café capacity is not being checked.</p>
    </div>
  )
}
