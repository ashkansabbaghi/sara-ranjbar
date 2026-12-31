import test from 'node:test'
import assert from 'node:assert/strict'
import { inYear, monthLength, monthStart, normalizePhone, persianDate, tehranToday } from '../app/utils/occasions.ts'

test('Tehran midnight at Nowruz', () => {
  assert.deepEqual(persianDate(tehranToday(new Date('2025-03-20T20:29:59Z'))), { y: 1403, m: 12, d: 30 })
  assert.deepEqual(persianDate(tehranToday(new Date('2025-03-20T20:30:00Z'))), { y: 1404, m: 1, d: 1 })
})

test('Month boundaries round trip through the Persian calendar', () => {
  for (let y = 1280; y <= 1420; y++) {
    for (let m = 1; m <= 12; m++) {
      const d = monthLength(y, m)
      assert.deepEqual(persianDate(monthStart(y, m) + d - 1), { y, m, d })
    }
  }
})

test('Leap day repeats on the last day of Esfand, one-time ceremonies do not repeat', () => {
  const item = { date: monthStart(1403, 12) + 29, annual: true }
  assert.equal(inYear(item, 1402), undefined)
  assert.equal(inYear(item, 1404), monthStart(1405, 1) - 1)
  assert.equal(inYear({ ...item, annual: false }, 1404), undefined)
})

test('Persian, Arabic and international mobile numbers', () => {
  for (const phone of ['۰۹۱۲۱۲۳۴۵۶۷', '٠٩١٢١٢٣٤٥٦٧', '+98 912-123-4567', '00989121234567'])
    assert.equal(normalizePhone(phone), '989121234567')
})
