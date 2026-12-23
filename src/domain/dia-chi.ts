/* 12 Địa Chi: chỉ số 0 = Tý … 11 = Hợi. Vị trí trên lá số, canh giờ và các thế hợp, xung */
import type { HanhId } from './ngu-hanh'

export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi']
export const CHI_HANH: HanhId[] = ['thuy', 'tho', 'moc', 'moc', 'tho', 'hoa', 'hoa', 'tho', 'kim', 'kim', 'tho', 'thuy']

/** Đưa số bất kỳ (kể cả âm) về 0–11 */
export const mod12 = (n: number) => ((n % 12) + 12) % 12
export const isDuong = (chi: number) => chi % 2 === 0

/* Ô cố định của mỗi Chi trên lá số: [cột, hàng] trong lưới 4×4, theo thứ tự Tý → Hợi */
export const CHI_POS: [number, number][] = [[2, 3], [1, 3], [0, 3], [0, 2], [0, 1], [0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3]]

/* Canh giờ: Tý = 23h – 1h, mỗi canh 2 tiếng */
export const GIO = CHI.map((_, i) => ({ text: `${(i * 2 + 23) % 24}h – ${(i * 2 + 1) % 24}h` }))
export const hourToChi = (hour: number, minute = 0) => Math.floor(((hour + minute / 60 + 1) % 24) / 2)

export const tamHop = (chi: number) => [chi, (chi + 4) % 12, (chi + 8) % 12]
export const xungChieu = (chi: number) => (chi + 6) % 12
export const nhiHop = (chi: number) => (13 - chi) % 12
/** Hành của bộ tam hợp là hành của Chi đứng giữa (Tý, Ngọ, Mão, Dậu) */
export const tamHopHanh = (chi: number) => CHI_HANH[tamHop(chi).find((x) => x % 3 === 0)!]

export const TAM_HOP_GROUPS: { chi: number[]; hanh: HanhId; name: string }[] = [
  { chi: [8, 0, 4], hanh: 'thuy', name: 'Thân – Tý – Thìn' },
  { chi: [2, 6, 10], hanh: 'hoa', name: 'Dần – Ngọ – Tuất' },
  { chi: [11, 3, 7], hanh: 'moc', name: 'Hợi – Mão – Mùi' },
  { chi: [5, 9, 1], hanh: 'kim', name: 'Tỵ – Dậu – Sửu' },
]
export const NHI_HOP_PAIRS = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]]
export const TU_DIA = [
  { name: 'Tứ Sinh (Tứ Mã)', chi: [2, 8, 5, 11] },
  { name: 'Tứ Bại (Tứ Chính)', chi: [0, 6, 3, 9] },
  { name: 'Tứ Mộ', chi: [4, 10, 1, 7] },
]
