/**
 * MOCK pickup availability. Replace `getSlots` with an API call when a backend exists;
 * the UI only depends on the Slot shape. Hours and capacity are placeholders.
 */

export interface Slot {
  time: string // "HH:MM", 24h
  label: string
  status: 'open' | 'full' | 'past'
}

const OPEN = 9 * 60
const CLOSE = 17 * 60
const STEP = 15
const LEAD_MINUTES = 15

const pad = (n: number) => String(n).padStart(2, '0')

export const dateKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function formatTime(time: string) {
  const [h, m] = time.split(':').map(Number)
  return `${h % 12 || 12}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`
}

export function formatDate(key: string) {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
}

export function getSlots(date: string, now = new Date()): Slot[] {
  const today = dateKey(now)
  const earliest = now.getHours() * 60 + now.getMinutes() + LEAD_MINUTES
  const slots: Slot[] = []
  for (let t = OPEN; t < CLOSE; t += STEP) {
    const time = `${pad(Math.floor(t / 60))}:${pad(t % 60)}`
    // Stable pseudo-random "full" slots so the demo does not change on every render.
    const seed = [...`${date}${time}`].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7)
    const past = date < today || (date === today && t < earliest)
    slots.push({ time, label: formatTime(time), status: past ? 'past' : seed % 6 === 0 ? 'full' : 'open' })
  }
  return slots
}

/** The next few days (Sundays skipped, as a placeholder) that still have an open slot. */
export function getPickupDates(now = new Date()): string[] {
  const dates: string[] = []
  for (let i = 0; dates.length < 5; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
    const key = dateKey(d)
    if (d.getDay() !== 0 && getSlots(key, now).some((s) => s.status === 'open')) dates.push(key)
  }
  return dates
}
