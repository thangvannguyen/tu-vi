/* Can Chi và nạp âm (Lục thập hoa giáp) của năm âm lịch */
import { CHI, isDuong } from './dia-chi'
import type { HanhId } from './ngu-hanh'

export const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý']
export const CAN_HANH: HanhId[] = ['moc', 'moc', 'hoa', 'hoa', 'tho', 'tho', 'kim', 'kim', 'thuy', 'thuy']

/* Mỗi mục ứng với 2 năm liền nhau, bắt đầu từ Giáp Tý: [tên, hành, nghĩa] */
const NAP_AM: [string, HanhId, string][] = [
  ['Hải Trung Kim', 'kim', 'Vàng trong biển'], ['Lư Trung Hỏa', 'hoa', 'Lửa trong lò'], ['Đại Lâm Mộc', 'moc', 'Gỗ rừng già'],
  ['Lộ Bàng Thổ', 'tho', 'Đất ven đường'], ['Kiếm Phong Kim', 'kim', 'Vàng mũi kiếm'], ['Sơn Đầu Hỏa', 'hoa', 'Lửa trên núi'],
  ['Giản Hạ Thủy', 'thuy', 'Nước dưới khe'], ['Thành Đầu Thổ', 'tho', 'Đất trên thành'], ['Bạch Lạp Kim', 'kim', 'Vàng chân đèn'],
  ['Dương Liễu Mộc', 'moc', 'Gỗ cây dương liễu'], ['Tuyền Trung Thủy', 'thuy', 'Nước trong suối'], ['Ốc Thượng Thổ', 'tho', 'Đất nóc nhà'],
  ['Tích Lịch Hỏa', 'hoa', 'Lửa sấm sét'], ['Tùng Bách Mộc', 'moc', 'Gỗ tùng bách'], ['Trường Lưu Thủy', 'thuy', 'Nước chảy dài'],
  ['Sa Trung Kim', 'kim', 'Vàng trong cát'], ['Sơn Hạ Hỏa', 'hoa', 'Lửa dưới núi'], ['Bình Địa Mộc', 'moc', 'Gỗ đồng bằng'],
  ['Bích Thượng Thổ', 'tho', 'Đất trên vách'], ['Kim Bạch Kim', 'kim', 'Vàng pha bạch kim'], ['Phú Đăng Hỏa', 'hoa', 'Lửa đèn lớn'],
  ['Thiên Hà Thủy', 'thuy', 'Nước trên trời'], ['Đại Trạch Thổ', 'tho', 'Đất nền lớn'], ['Thoa Xuyến Kim', 'kim', 'Vàng trang sức'],
  ['Tang Đố Mộc', 'moc', 'Gỗ cây dâu'], ['Đại Khê Thủy', 'thuy', 'Nước khe lớn'], ['Sa Trung Thổ', 'tho', 'Đất trong cát'],
  ['Thiên Thượng Hỏa', 'hoa', 'Lửa trên trời'], ['Thạch Lựu Mộc', 'moc', 'Gỗ cây lựu'], ['Đại Hải Thủy', 'thuy', 'Nước biển lớn']
]

const mod60 = (n: number) => ((n % 60) + 60) % 60
/** Năm Giáp Tý mở đầu hoa giáp chứa năm đã cho */
export const hoaGiapStart = (year: number) => year - mod60(year - 4)

export function yearInfo(year: number) {
  const n = mod60(year - 4), can = n % 10, chi = n % 12
  const [napAm, hanh, napAmMeaning] = NAP_AM[Math.floor(n / 2)]
  return { year, can, chi, canName: CAN[can], chiName: CHI[chi], name: `${CAN[can]} ${CHI[chi]}`, duong: isDuong(chi), napAm, hanh, napAmMeaning }
}
