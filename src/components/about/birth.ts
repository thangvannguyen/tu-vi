/* Từ ngày giờ sinh dương lịch ra lá số */
import { useState } from 'react'
import { toLunar } from '@/domain/am-lich'
import { anSao } from '@/domain/an-sao'
import { BIRTH_YEARS, THIS_YEAR } from '@/domain/can-chi'
import { CHI } from '@/domain/dia-chi'
import { hourRule } from '@/domain/doi-gio'
import type { Sex } from '@/domain/van-han'
import type { Option } from '@/figures/ui/controls'

/** gio: 0–11 là 12 canh giờ, 12 là khoảng 23h – 24h, đã thuộc giờ Tý của ngày hôm sau */
export interface Solar { d: number; m: number; y: number; gio: number; sex: Sex }

const pad = (n: number) => String(n).padStart(2, '0')
export const daysIn = (m: number, y: number) => new Date(Date.UTC(y, m, 0)).getUTCDate()
export const YEARS = BIRTH_YEARS.filter((y) => y <= THIS_YEAR && y >= 1925).map((y) => [y, String(y)] as const)
export const MONTHS: Option<number>[] = Array.from({ length: 12 }, (_, i) => [i + 1, `Tháng ${i + 1}`])
export const HOURS: Option<number>[] = [[0, '0h – 1h (Tý)'], ...CHI.slice(1).map((c, i): Option<number> => [i + 1, `${i * 2 + 1}h – ${i * 2 + 3}h (${c})`]), [12, '23h – 24h (Tý)']]

const today = new Date(), NOW = toLunar(today.getDate(), today.getMonth() + 1, today.getFullYear()).year

/** Mới vào trang: lá số của đúng lúc này, theo giờ trên máy người xem */
const rightNow = (): Solar => { const t = new Date(), h = t.getHours(); return { d: t.getDate(), m: t.getMonth() + 1, y: t.getFullYear(), gio: h === 23 ? 12 : Math.floor((h + 1) / 2), sex: 'nu' } }

export function useBirth() {
  const [v, setV] = useState(rightNow), [isNow, setIsNow] = useState(true)
  const set = (part: Partial<Solar>) => { setIsNow(false); setV((old) => { const n = { ...old, ...part }; return { ...n, d: Math.min(n.d, daysIn(n.m, n.y)) } }) }
  const next = new Date(Date.UTC(v.y, v.m - 1, v.d + (v.gio === 12 ? 1 : 0)))
  const lunar = toLunar(next.getUTCDate(), next.getUTCMonth() + 1, next.getUTCFullYear())
  const laSo = anSao({ year: lunar.year, month: lunar.month, day: lunar.day, gio: v.gio % 12, sex: v.sex })
  const age = Math.max(1, NOW - lunar.year + 1)
  const date = `${v.y}-${pad(v.m)}-${pad(v.d)}`
  const oldClock = (['nam', 'bac'] as const).some((r) => { const h = hourRule(date, r); return h.minus > 0 || h.unsure })
  return { v, set, lunar, laSo, age, oldClock, isNow }
}
export type BirthChart = ReturnType<typeof useBirth>
