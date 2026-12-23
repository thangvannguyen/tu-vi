/* Nghĩa đầy đủ của các sao ở 12 cung và khi vào hạn, theo Quyển 2 (trang 86–194) */
import ach from './ach'
import bao from './bao'
import di from './di'
import dien from './dien'
import han from './han'
import menh from './menh'
import no from './no'
import { parseSao, type SaoEntry, type SaoNhom } from './parse'
import phoi from './phoi'
import phu from './phu'
import phuc from './phuc'
import quan from './quan'
import tai from './tai'
import tu from './tu'

export type { SaoEntry, SaoNhom, SaoRow, SaoTone } from './parse'
export type CungId = 'menh' | 'tai' | 'quan' | 'dien' | 'phuc' | 'di' | 'ach' | 'no' | 'phu' | 'phoi' | 'tu' | 'bao' | 'han'

const cung = (name: string, raw: string) => ({ name, nhom: parseSao(raw) })
export const SAO_O_CUNG: Record<CungId, { name: string; nhom: SaoNhom[] }> = {
  menh: cung('Mệnh', menh),
  tai: cung('Tài Bạch', tai), quan: cung('Quan Lộc', quan), dien: cung('Điền Trạch', dien),
  phuc: cung('Phúc Đức', phuc), di: cung('Thiên Di', di), ach: cung('Tật Ách', ach),
  no: cung('Nô Bộc', no), phu: cung('Phụ Mẫu', phu), phoi: cung('Phu Thê', phoi),
  tu: cung('Tử Tức', tu), bao: cung('Huynh Đệ', bao), han: cung('Hạn gặp sao', han),
}
export const CUNG_IDS = Object.keys(SAO_O_CUNG) as CungId[]

/* Tên gọi chung trong sách → các sao cụ thể */
const LUC_SAT = ['Địa Không', 'Địa Kiếp', 'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh']
const GROUPS: Record<string, string[]> = {
  'Tứ Hóa': ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'],
  'Vòng Tràng Sinh': ['Tràng Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'],
  'Sát tinh': LUC_SAT,
  'Hung sát tinh nói chung': LUC_SAT,
  'Song Lộc': ['Hóa Lộc', 'Lộc Tồn'],
  'Tử (vòng Tràng Sinh)': ['Tử'],
  'Chính tinh cứu giải': ['Tử Vi', 'Thiên Phủ', 'Thiên Lương'],
}

/** Các mục nói về một sao ở một cung. Tên sao lấy từ data/stars, bỏ phần trong ngoặc */
export function saoTai(star: string, id: CungId): SaoEntry[] {
  const name = star.replace(/ \(.*\)/, '')
  return SAO_O_CUNG[id].nhom.flatMap((n) => n.entries).filter((e) => e.stars.some((s) => s === name || GROUPS[s]?.includes(name)))
}
