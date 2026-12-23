/* Các giờ kỵ truyền thống của trẻ nhỏ */
import { CHI, mod12 } from './dia-chi'
import { yearInfo } from './can-chi'
import type { Sex } from './van-han'

export type PhamStatus = 'pham' | 'bang' | 'ok'
export interface PhamResult { name: string; status: PhamStatus; note: string; major?: boolean }

/* Giờ kỵ theo mùa: Xuân, Hạ, Thu, Đông */
const TUONG_QUAN = [[4, 10, 9], [0, 3, 7], [2, 6, 1], [8, 5, 11]]
const DIEM_VUONG = [[1, 7], [4, 10], [0, 6], [3, 9]]
const DA_DE = [[6], [9], [0], [3]]
const THIN_TUAT = [4, 10], SUU_MUI = [1, 7]

export function phamGio({ year, sex, month, day, gio }: { year: number; sex: Sex; month: number; day: number; gio: number }): PhamResult[] {
  // Kim sà: từ Tuất kể là Tý, thuận theo năm → nghịch theo tháng → thuận theo ngày → nghịch theo giờ
  const kimSa = mod12(10 + yearInfo(year).chi - (month - 1) + (day - 1) - gio)
  const [pham, bang] = sex === 'nam' ? [THIN_TUAT, SUU_MUI] : [SUU_MUI, THIN_TUAT]
  const kimSaStatus: PhamStatus = pham.includes(kimSa) ? 'pham' : bang.includes(kimSa) ? 'bang' : 'ok'
  const kimSaText = { pham: 'Phạm giờ Kim sà.', bang: 'Phạm “bàng giờ” — nhẹ hơn.', ok: 'Không phạm.' }[kimSaStatus]

  const quanSat = mod12(month + 4), season = Math.floor((month - 1) / 3)
  const bySeason = (name: string, table: number[][]): PhamResult => ({
    name, status: table[season].includes(gio) ? 'pham' : 'ok', note: `Mùa này kỵ giờ ${table[season].map((c) => CHI[c]).join(', ')}.`,
  })
  return [
    { name: 'Kim sà thiết tỏa', status: kimSaStatus, note: `Đếm ra cung ${CHI[kimSa]}. ${kimSaText}`, major: true },
    { name: 'Quan sát', status: gio === quanSat ? 'pham' : 'ok', note: `Tháng ${month} kỵ giờ ${CHI[quanSat]}.`, major: true },
    bySeason('Tướng quân', TUONG_QUAN),
    bySeason('Diêm vương', DIEM_VUONG),
    bySeason('Dạ đề (khóc đêm)', DA_DE),
  ]
}
