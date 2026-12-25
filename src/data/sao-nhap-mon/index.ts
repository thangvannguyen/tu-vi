/* Nghĩa đầy đủ của 14 chính tinh và 97 phụ tinh theo “Tử Vi cho người không chuyên”, Phần IV (trang 125–259) */
import chinh1 from './chinh-1'
import chinh2 from './chinh-2'
import chinh3 from './chinh-3'
import { parseNhapMon, type Muc, type SaoNhapMon } from './parse'
import phu1 from './phu-1'
import phu2 from './phu-2'
import phu3 from './phu-3'

export type { Muc, MucRow, MucTone, SaoNhapMon } from './parse'

export const hasBody = (m: Muc) => m.ps.length + m.rows.length + m.phu.length + m.notes.length > 0
export const SAO_NHAP_MON: SaoNhapMon[] = [chinh1, chinh2, chinh3, phu1, phu2, phu3].flatMap(parseNhapMon)

/** Mục của một sao. Tên lấy từ data/stars, bỏ phần trong ngoặc */
export function nhapMon(star: string): SaoNhapMon | undefined {
  const name = star.replace(/ \(.*\)/, '')
  return SAO_NHAP_MON.find((s) => s.stars.includes(name))
}
