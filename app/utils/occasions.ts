export const kinds = ['تولد', 'عروسی', 'سالگرد', 'سایر'] as const
export interface Occasion {
  id: string
  name: string
  phone: string
  kind: typeof kinds[number]
  title: string
  note: string
  date: number // civil day number, independent of browser timezone
  annual: boolean
  lead: number
  sent: number[]
}

const DAY = 86400000
const calendar = new Intl.DateTimeFormat('en-US-u-ca-persian', {
  timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric',
})
export const months = 'فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند'.split(' ')
export const fa = (n: number) => n.toLocaleString('fa-IR', { useGrouping: false })

export function tehranToday(now = new Date()) {
  const local = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tehran' }).format(now)
  return Date.parse(local + 'T00:00:00Z') / DAY
}

export function persianDate(day: number) {
  const parts = calendar.formatToParts(day * DAY)
  const get = (type: string) => Number(parts.find(p => p.type === type)?.value)
  return { y: get('year'), m: get('month'), d: get('day') }
}

export function dayLabel(day: number) {
  const { y, m, d } = persianDate(day)
  return fa(d) + ' ' + months[m - 1] + ' ' + fa(y)
}

const starts = new Map<number, number>()
function nowruz(y: number) {
  if (!starts.has(y)) {
    const march = Date.UTC(y + 621, 2, 23) / DAY
    starts.set(y, march - persianDate(march).d + 1)
  }
  return starts.get(y)!
}

export function monthStart(y: number, m: number) {
  return nowruz(y) + (m - 1) * 30 + Math.min(m - 1, 6)
}

export function monthLength(y: number, m: number) {
  return m <= 6 ? 31 : m <= 11 ? 30 : nowruz(y + 1) - nowruz(y) - 336
}

export function inYear(item: Occasion, year: number) {
  const { y, m, d } = persianDate(item.date)
  if (year < y || (!item.annual && year !== y)) return
  // Celebrate 30 Esfand on the last day of shorter years.
  return monthStart(year, m) + Math.min(d, monthLength(year, m)) - 1
}

export function normalizePhone(value: string) {
  return value.replace(/[۰-۹٠-٩]/g, c => String(c.charCodeAt(0) % 16))
    .replace(/[\s()+-]/g, '').replace(/^00/, '').replace(/^0?9(?=\d{9}$)/, '989')
}

export function parseOccasions(raw: string): Occasion[] {
  const list = JSON.parse(raw)
  if (!Array.isArray(list) || list.some(e => !e || !kinds.includes(e.kind)
    || ![e.name, e.phone, e.note, e.title, e.id].every(v => typeof v === 'string')
    || !Number.isSafeInteger(e.date) || Math.abs(e.date) > 100000
    || ![0, 1, 3, 7, 14, 30].includes(e.lead) || typeof e.annual !== 'boolean'
    || !Array.isArray(e.sent) || !e.sent.every(Number.isSafeInteger))
    || new Set(list.map(e => e.id)).size !== list.length)
    throw new Error('اطلاعات تقویم معتبر نیست.')
  return list
}
