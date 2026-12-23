/* Vận hạn: đại vận, lưu niên đại hạn, tiểu hạn, nguyệt hạn */
import { CHI_HANH, mod12, tamHopHanh, xungChieu } from './dia-chi'
import { yearInfo } from './can-chi'
import { relation, type HanhId, type RelationId } from './ngu-hanh'

export type Sex = 'nam' | 'nu'
export type Direction = 1 | -1

/* Điểm theo quan hệ ngũ hành */
export const THIEN_THOI: Record<RelationId, number> = { hoa: 10, sinhnhap: 8, sinhxuat: 6, khacxuat: 4, khacnhap: 2 }
export const DIA_LOI: Record<RelationId, number> = { sinhnhap: 10, hoa: 8, sinhxuat: 6, khacxuat: 4, khacnhap: 2 }
export const NHAN_HOA_DEFAULT = 5

/** Dương nam, âm nữ đi thuận; âm nam, dương nữ đi nghịch */
export const daiVanDirection = (year: number, sex: Sex): Direction => (yearInfo(year).duong === (sex === 'nam') ? 1 : -1)

/** Chấm 9 đại vận đầu. nhanHoa: điểm tự chấm theo Chi của cung */
export function daiVanRows({ year, sex, menh, cucN, nhanHoa }: { year: number; sex: Sex; menh: number; cucN: number; nhanHoa: Record<number, number> }) {
  const birth = yearInfo(year), dir = daiVanDirection(year, sex)
  return Array.from({ length: 9 }, (_, i) => {
    const chi = mod12(menh + i * dir), hanhTamHop: HanhId = tamHopHanh(chi)
    const thienThoi = THIEN_THOI[relation(tamHopHanh(birth.chi), hanhTamHop)]
    const diaLoi = DIA_LOI[relation(birth.hanh, CHI_HANH[chi])]
    const nh = nhanHoa[chi] ?? NHAN_HOA_DEFAULT
    // Làm tròn 2 số lẻ để sai số dấu phẩy động không làm lệch số hiển thị (6,45 → 6,5)
    const total = Math.round((thienThoi * 0.6 + diaLoi * 0.1 + nh * 0.3) * 100) / 100
    return { chi, hanhTamHop, thienThoi, diaLoi, nhanHoa: nh, total, from: cucN + i * 10 }
  })
}

/** Lưu niên đại hạn: năm đầu ở cung đại vận, năm 2 sang xung chiếu, năm 3 lùi 1 cung, rồi tiến đều */
export function luuNienDaiHan(daiVanChi: number, dir: Direction, yearIndex: number) {
  if (yearIndex === 0) return daiVanChi
  const opposite = xungChieu(daiVanChi)
  return yearIndex === 1 ? opposite : mod12(opposite + (yearIndex - 3) * dir)
}

/* Khởi tiểu hạn theo tam hợp tuổi: Dần Ngọ Tuất tại Thìn, Thân Tý Thìn tại Tuất, Tỵ Dậu Sửu tại Mùi, Hợi Mão Mùi tại Sửu */
const TIEU_HAN_START: Partial<Record<HanhId, number>> = { hoa: 4, thuy: 10, kim: 7, moc: 1 }

/** Chi của cung tiểu hạn: nam đi thuận, nữ đi nghịch */
export const tieuHan = (birthChi: number, sex: Sex, yearChi: number) =>
  mod12(TIEU_HAN_START[tamHopHanh(birthChi)]! + (sex === 'nam' ? 1 : -1) * (yearChi - birthChi))

/** Chi của năm có tiểu hạn đi qua một cung (ngược của tieuHan) */
export const tieuHanYearAt = (birthChi: number, sex: Sex, chi: number) =>
  mod12(birthChi + (sex === 'nam' ? 1 : -1) * (chi - TIEU_HAN_START[tamHopHanh(birthChi)]!))

/** Cung của tháng Giêng: từ cung tiểu hạn lùi theo tháng sinh, rồi tiến theo giờ sinh */
export const thangGieng = (tieuHanChi: number, birthMonth: number, birthGio: number) => mod12(tieuHanChi - (birthMonth - 1) + birthGio)

/* Trẻ 1–12 tuổi: tuổi được xem tại từng cung, theo thứ tự 12 cung từ Mệnh */
export const AU_NHI_AGE = [1, 11, 5, 12, 6, 7, 8, 3, 2, 9, 4, 10]
