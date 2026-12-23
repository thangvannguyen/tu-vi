/* An sao lập lá số theo 9 bước của Cẩm nang Quyển 2 (chưa gồm các sao lưu theo năm) */
import { yearInfo } from './can-chi'
import { CHI, mod12 } from './dia-chi'
import { CUC } from './la-so'
import type { HanhId } from './ngu-hanh'
import { daiVanDirection, type Sex } from './van-han'

export interface Birth { year: number; month: number; day: number; gio: number; sex: Sex }

/* Hành của Cục: hàng theo cung an Mệnh, cột theo Can năm sinh (Giáp Kỷ, Ất Canh, Bính Tân, Đinh Nhâm, Mậu Quý) */
const CUC_ROW = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 1, 1]
const CUC_TABLE: HanhId[][] = [
  ['thuy', 'hoa', 'tho', 'moc', 'kim'],
  ['hoa', 'tho', 'moc', 'kim', 'thuy'],
  ['moc', 'kim', 'thuy', 'hoa', 'tho'],
  ['tho', 'moc', 'kim', 'thuy', 'hoa'],
  ['kim', 'thuy', 'hoa', 'tho', 'moc'],
]
/* Khoảng cách so với Tử Vi và Thiên Phủ, tính theo chiều thuận */
const TU_VI_GROUP: [string, number][] = [['Tử Vi', 0], ['Liêm Trinh', 4], ['Thiên Đồng', 7], ['Vũ Khúc', 8], ['Thái Dương', 9], ['Thiên Cơ', 11]]
const THIEN_PHU_GROUP: [string, number][] = [['Thiên Phủ', 0], ['Thái Âm', 1], ['Tham Lang', 2], ['Cự Môn', 3], ['Thiên Tướng', 4], ['Thiên Lương', 5], ['Thất Sát', 6], ['Phá Quân', 10]]

const CHINH_AT = [...TU_VI_GROUP.map(([name, d]) => ({ name, d, k: 1 })), ...THIEN_PHU_GROUP.map(([name, d]) => ({ name, d: d + 4, k: -1 }))]
/** Những Chi mà hai chính tinh gặp nhau cùng cung (rỗng nếu không bao giờ gặp) */
export function cungCung(a: string, b: string) {
  const x = CHINH_AT.find((s) => s.name === a), y = CHINH_AT.find((s) => s.name === b)
  if (!x || !y) return []
  return CHI.map((_, tuVi) => tuVi).filter((t) => mod12(x.d + x.k * t) === mod12(y.d + y.k * t)).map((t) => mod12(x.d + x.k * t))
}

const THAI_TUE = ['Thái Tuế', 'Thiếu Dương', 'Tang Môn', 'Thiếu Âm', 'Quan Phù', 'Tử Phù', 'Tuế Phá', 'Long Đức', 'Bạch Hổ', 'Phúc Đức', 'Điếu Khách', 'Trực Phù']
const BAC_SI = ['Bác Sĩ', 'Lực Sĩ', 'Thanh Long', 'Tiểu Hao', 'Tướng Quân', 'Tấu Thư', 'Phi Liêm', 'Hỷ Thần', 'Bệnh Phù', 'Đại Hao', 'Phục Binh', 'Quan Phủ']
const TRUONG_SINH = ['Tràng Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng']
const TRUONG_SINH_START: Record<HanhId, number> = { thuy: 8, tho: 8, moc: 11, kim: 5, hoa: 2 }

/* Bảng tra theo Can năm sinh, Giáp → Quý */
const LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0]
const KHOI = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3]
const VIET = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5]
const THIEN_QUAN = [7, 4, 5, 2, 3, 9, 11, 9, 10, 6]
const THIEN_PHUC = [9, 8, 0, 11, 3, 2, 6, 5, 6, 5]
const LUU_HA = [9, 10, 7, 8, 5, 6, 4, 3, 11, 2]
const THIEN_TRU = [5, 6, 0, 5, 6, 8, 2, 6, 9, 10]
const VAN_TINH = [5, 6, 8, 9, 8, 9, 11, 0, 2, 3]
const HOA = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ']
export const TU_HOA = [
  ['Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'],
  ['Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'],
  ['Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'],
  ['Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'],
  ['Tham Lang', 'Thái Âm', 'Hữu Bật', 'Thiên Cơ'],
  ['Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'],
  ['Thái Dương', 'Vũ Khúc', 'Thái Âm', 'Thiên Đồng'],
  ['Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'],
  ['Thiên Lương', 'Tử Vi', 'Tả Phù', 'Vũ Khúc'],
  ['Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang'],
]
/* Bảng tra theo tam hợp tuổi: Thân Tý Thìn, Tỵ Dậu Sửu, Dần Ngọ Tuất, Hợi Mão Mùi */
const HOA_TINH = [2, 3, 1, 9]
const LINH_TINH = [10, 10, 3, 10]
const DAO_HOA = [9, 6, 3, 0]
const THIEN_MA = [2, 11, 8, 5]
const HOA_CAI = [4, 1, 10, 7]
const KIEP_SAT = [5, 2, 11, 8]

/** Sao Tử Vi: thương số của ngày sinh (thêm X cho chẵn cục), X lẻ thì lùi, X chẵn thì tiến */
export function tuViAt(day: number, cucN: number) {
  const x = (cucN - (day % cucN)) % cucN
  return mod12(2 + (day + x) / cucN - 1 + (x % 2 ? -x : x))
}

export function anSao({ year, month, day, gio, sex }: Birth) {
  const birth = yearInfo(year), { can, chi } = birth, dir = daiVanDirection(year, sex), nhom = chi % 4
  const menh = mod12(1 + month - gio), than = mod12(1 + month + gio)
  const cuc = CUC.find((c) => c.hanh === CUC_TABLE[CUC_ROW[menh]][can % 5])!
  const chinh: string[][] = Array.from({ length: 12 }, () => [])
  const phu: string[][] = Array.from({ length: 12 }, () => [])
  const at: Record<string, number> = {}
  const put = (list: string[][], name: string, pos: number) => { at[name] = mod12(pos); list[at[name]].push(name) }
  const add = (name: string, pos: number) => put(phu, name, pos)

  const tuVi = tuViAt(day, cuc.n)
  TU_VI_GROUP.forEach(([name, d]) => put(chinh, name, tuVi + d))
  THIEN_PHU_GROUP.forEach(([name, d]) => put(chinh, name, 4 - tuVi + d))

  // Sao mạnh trước, vòng sao và sao nhỏ sau: ô lá số hiện theo thứ tự này
  const locTon = LOC_TON[can]
  add('Lộc Tồn', locTon); add('Kình Dương', locTon + 1); add('Đà La', locTon - 1)
  add('Địa Kiếp', 11 + gio); add('Địa Không', 11 - gio)
  add('Hỏa Tinh', HOA_TINH[nhom] + dir * gio); add('Linh Tinh', LINH_TINH[nhom] - dir * gio)
  add('Tả Phù', 3 + month); add('Hữu Bật', 11 - month)
  add('Văn Xương', 10 - gio); add('Văn Khúc', 4 + gio)
  add('Thiên Khôi', KHOI[can]); add('Thiên Việt', VIET[can])
  TU_HOA[can].forEach((star, i) => add(HOA[i], at[star]))
  add('Thiên Không', chi + 1); add('Thiên Mã', THIEN_MA[nhom])
  add('Đào Hoa', DAO_HOA[nhom]); add('Hồng Loan', 3 - chi); add('Thiên Hỷ', 9 - chi)
  add('Thiên Hình', 8 + month); add('Thiên Riêu', month); add('Thiên Y', month)
  THAI_TUE.forEach((name, i) => add(name, chi + i))
  BAC_SI.forEach((name, i) => add(name, locTon + dir * i))
  add('Thiên Đức', 9 + chi); add('Nguyệt Đức', 5 + chi)
  add('Long Trì', 4 + chi); add('Phượng Các', 10 - chi); add('Giải Thần', 10 - chi)
  add('Thiên Giải', 7 + month); add('Địa Giải', 6 + month)
  add('Thiên Khốc', 6 - chi); add('Thiên Hư', 6 + chi)
  add('Cô Thần', [2, 5, 8, 11][Math.floor(mod12(chi + 1) / 3)]); add('Quả Tú', [10, 1, 4, 7][Math.floor(mod12(chi + 1) / 3)])
  add('Thiên Quan', THIEN_QUAN[can]); add('Thiên Phúc', THIEN_PHUC[can])
  add('Quốc Ấn', locTon + 8); add('Đường Phù', locTon - 7)
  add('Tam Thai', at['Tả Phù'] + day - 1); add('Bát Tọa', at['Hữu Bật'] - day + 1)
  add('Ân Quang', at['Văn Xương'] + day - 2); add('Thiên Quý', at['Văn Khúc'] - day + 2)
  add('Thai Phụ', at['Văn Khúc'] + 2); add('Phong Cáo', at['Văn Khúc'] - 2)
  add('Thiên Tài', menh + chi); add('Thiên Thọ', than + chi)
  add('Hoa Cái', HOA_CAI[nhom]); add('Kiếp Sát', KIEP_SAT[nhom]); add('Phá Toái', [5, 1, 9][chi % 3])
  add('Lưu Hà', LUU_HA[can]); add('Thiên Trù', THIEN_TRU[can]); add('Lưu Niên Văn Tinh', VAN_TINH[can])
  add('Đẩu Quân', chi - month + 1 + gio)
  add('Thiên Thương', menh + 5); add('Thiên Sứ', menh + 7)

  // Tuần đóng ở hai chi cuối, còn thiếu của mỗi giáp; Triệt theo Can năm sinh
  const tuan = mod12(chi - can - 2), triet = 8 - (can % 5) * 2
  const palaces = chinh.map((stars, pos) => ({
    chinh: stars, phu: phu[pos],
    truongSinh: TRUONG_SINH[mod12(dir * (pos - TRUONG_SINH_START[cuc.hanh]))],
    tuan: pos === tuan || pos === tuan + 1, triet: pos === triet || pos === triet + 1,
    age: cuc.n + 10 * mod12(dir * (pos - menh)),
  }))
  return { birth, dir, menh, than, cuc, palaces }
}
export type LaSo = ReturnType<typeof anSao>
