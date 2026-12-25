/* Nhận ra sao nào được nhắc trong một câu điều kiện: sách hay gọi tắt (Không Kiếp, Tả Hữu, Kỵ, Hình…).
   Tên có thể hiểu hai cách (Tướng, Không, Tử, Thai…) thì bỏ qua, thà thiếu còn hơn nối nhầm. */
import { STARS } from './stars'

export const saoName = (s: string) => s.replace(/ \(.*\)/, '')
const FULL = STARS.map((s) => saoName(s.name))
const SHORT: Record<string, string[]> = {
  'Tử Phủ Vũ Tướng': ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng'], 'Cơ Nguyệt Đồng Lương': ['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'],
  'Sát Phá Liêm Tham': ['Thất Sát', 'Phá Quân', 'Liêm Trinh', 'Tham Lang'], 'Sát Phá Tham': ['Thất Sát', 'Phá Quân', 'Tham Lang'],
  'Tử Phủ': ['Tử Vi', 'Thiên Phủ'], 'Đồng Lương': ['Thiên Đồng', 'Thiên Lương'], 'Cự Nhật': ['Cự Môn', 'Thái Dương'], 'Nhật Nguyệt': ['Thái Dương', 'Thái Âm'],
  'Khoa Quyền Lộc': ['Hóa Khoa', 'Hóa Quyền', 'Hóa Lộc'], 'Khoa Quyền': ['Hóa Khoa', 'Hóa Quyền'], 'Song Lộc': ['Hóa Lộc', 'Lộc Tồn'], 'Lộc Mã': ['Hóa Lộc', 'Lộc Tồn', 'Thiên Mã'],
  'Tả Hữu': ['Tả Phù', 'Hữu Bật'], 'Xương Khúc': ['Văn Xương', 'Văn Khúc'], 'Khôi Việt': ['Thiên Khôi', 'Thiên Việt'],
  'Không Kiếp': ['Địa Không', 'Địa Kiếp'], 'Không, Kiếp': ['Địa Không', 'Địa Kiếp'], 'Kình Đà': ['Kình Dương', 'Đà La'], 'Hỏa Linh': ['Hỏa Tinh', 'Linh Tinh'],
  'Đào Hồng': ['Đào Hoa', 'Hồng Loan'], 'Hồng Đào': ['Đào Hoa', 'Hồng Loan'], 'Long Phượng': ['Long Trì', 'Phượng Các'], 'Thai Tọa': ['Tam Thai', 'Bát Tọa'], 'Quang Quý': ['Ân Quang', 'Thiên Quý'],
  'Quan Phúc': ['Thiên Quan', 'Thiên Phúc'], 'Khốc Hư': ['Thiên Khốc', 'Thiên Hư'], 'Song Hao': ['Đại Hao', 'Tiểu Hao'], 'Đại Tiểu Hao': ['Đại Hao', 'Tiểu Hao'], 'Tang Hổ': ['Tang Môn', 'Bạch Hổ'],
  'Cô Quả': ['Cô Thần', 'Quả Tú'], 'Thương Sứ': ['Thiên Thương', 'Thiên Sứ'], 'Hình Riêu': ['Thiên Hình', 'Thiên Riêu'], 'Tuần Triệt': ['Tuần', 'Triệt'],
  'Nhật': ['Thái Dương'], 'Nguyệt': ['Thái Âm'], 'Liêm': ['Liêm Trinh'], 'Tham': ['Tham Lang'], 'Cự': ['Cự Môn'], 'Lương': ['Thiên Lương'], 'Cơ': ['Thiên Cơ'],
  'Kỵ': ['Hóa Kỵ'], 'Hình': ['Thiên Hình'], 'Riêu': ['Thiên Riêu'], 'Kiếp': ['Địa Kiếp'], 'Kình': ['Kình Dương'], 'Đà': ['Đà La'], 'Hỏa': ['Hỏa Tinh'], 'Linh': ['Linh Tinh'],
  'Tuế': ['Thái Tuế'], 'Mã': ['Thiên Mã'], 'Tang': ['Tang Môn'], 'Hổ': ['Bạch Hổ'], 'Khốc': ['Thiên Khốc'], 'Hư': ['Thiên Hư'], 'Đào': ['Đào Hoa'], 'Hồng': ['Hồng Loan'], 'Hỷ': ['Thiên Hỷ'],
  'Quyền': ['Hóa Quyền'], 'Khoa': ['Hóa Khoa'], 'Khôi': ['Thiên Khôi'], 'Việt': ['Thiên Việt'], 'Phục': ['Phục Binh'], 'Phượng': ['Phượng Các'], 'Y': ['Thiên Y'], 'Cái': ['Hoa Cái'], 'Tấu': ['Tấu Thư'], 'Ấn': ['Quốc Ấn'],
}
/* Tên một chữ của vòng Tràng Sinh trùng với cung, bệnh… nên chỉ nhận trong mục viết riêng về vòng ấy */
const ONE = FULL.filter((n) => !n.includes(' ') && n !== 'Tuần' && n !== 'Triệt')
const KEYS = [...FULL.filter((n) => !ONE.includes(n)), ...Object.keys(SHORT)].sort((a, b) => b.length - a.length)
const RE = new RegExp(`(?<!\\p{L})(?:${KEYS.join('|')})(?!\\p{L})`, 'gu')
const RING = new RegExp(`(?<!\\p{L})(?:${[...ONE, ...KEYS].sort((a, b) => b.length - a.length).join('|')})(?!\\p{L})`, 'gu')

/** Các sao được nhắc tên trong câu. ring: câu nằm trong mục của vòng Tràng Sinh */
export const saoNhac = (text: string, ring = false) => new Set([...text.matchAll(ring ? RING : RE)].flatMap(([m]) => SHORT[m] ?? [m]))
