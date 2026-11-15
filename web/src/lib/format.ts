import type {OpeningHours} from '@/lib/types'

export const telHref = (n: string) => `tel:+91${n.replace(/^\+?91/, '')}`
export const waHref = (n: string) => `https://wa.me/${n.replace(/^\+/, '')}`

// Collapses identical timings across days into one line, e.g. "Daily: 8 AM - 10 PM".
export function summariseHours(hours: OpeningHours[] = []) {
  if (!hours.length) return []
  return hours.every((h) => h.time === hours[0].time) && hours.length === 7
    ? [{day: 'Every day', time: hours[0].time}]
    : hours
}
