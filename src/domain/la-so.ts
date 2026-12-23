/* Lá số: 12 cung, Thân cư, Cục và độ sáng của sao */
import type { IconName } from '@/components/icons'
import { mod12 } from './dia-chi'
import type { HanhId } from './ngu-hanh'

export interface Cung { name: string; icon: IconName; mean: string }

/* 12 cung, luôn đi thuận chiều kim đồng hồ bắt đầu từ Mệnh */
export const CUNG: Cung[] = [
  { name: 'Mệnh', icon: 'c_menh', mean: 'Tính cách, diện mạo, độ tốt xấu của bổn mạng cả đời. Trước 3x tuổi Mệnh ảnh hưởng 100%, sau đó chia đôi với Thân.' },
  { name: 'Phụ Mẫu', icon: 'c_phumau', mean: 'Cha mẹ: hòa thuận, đầy đủ, thọ hay không; được cha mẹ nuôi dưỡng, nâng đỡ hay phải khổ vì cha mẹ.' },
  { name: 'Phúc Đức', icon: 'c_phuc', mean: 'Phúc đức tích lũy từ trước nhiều hay ít; dòng họ đời này có mạnh, tốt không.' },
  { name: 'Điền Trạch', icon: 'c_dien', mean: 'Nhà đất, cơ ngơi, cơ sở kinh doanh; đầu tư bất động sản thuận hay không.' },
  { name: 'Quan Lộc', icon: 'c_quan', mean: 'Công danh, nghề nghiệp, chức vị; làm việc có thuận lợi không, hợp nghề gì.' },
  { name: 'Nô Bộc', icon: 'c_no', mean: 'Các mối quan hệ: bạn bè, cộng sự, cấp trên/dưới… Nhờ được người hay khổ vì người.' },
  { name: 'Thiên Di', icon: 'c_di', mean: 'Môi trường xã hội tác động lên mình; đi lại, đi xa, địa vị và tiếng tăm ngoài xã hội.' },
  { name: 'Tật Ách', icon: 'c_tat', mean: 'Bệnh tật và tai ách: bệnh gì, nặng nhẹ, có hay gặp tai nạn không, có qua được không.' },
  { name: 'Tài Bạch', icon: 'c_tai', mean: 'Tài chính: khả năng kiếm tiền, giữ tiền, rủi ro hao tiền. Nên xem kèm cung Điền.' },
  { name: 'Tử Tức', icon: 'c_tu', mean: 'Con cái: có con không, dễ hay khó, nhiều hay ít, trai hay gái, nuôi dạy dễ hay khó.' },
  { name: 'Phu Thê', icon: 'c_phoi', mean: 'Tình duyên, hôn nhân, đời sống sau hôn nhân; khả năng chia ly, nhiều lần kết hôn…' },
  { name: 'Huynh Đệ', icon: 'c_bao', mean: 'Anh chị em: có hay không, nhiều hay ít, có tương trợ nhau không.' }
]
/** Cung nằm tại một Chi, khi biết Chi của cung Mệnh */
export const cungAt = (chi: number, menh: number) => CUNG[mod12(chi - menh)]

/* Thân cư cung nào tùy giờ sinh (chỉ cư ở 6 cung: Mệnh, Phúc, Quan, Di, Tài, Phối) */
const THAN_CU = [
  { gio: [0, 6], cung: 0, text: 'Tiền vận và hậu vận tốt/xấu như nhau, không thay đổi lớn.' },
  { gio: [1, 7], cung: 2, text: 'Rất quan tâm dòng họ; nhiều việc tốt xấu xảy đến như do phúc phần quyết định.' },
  { gio: [2, 8], cung: 4, text: 'Siêng năng, ham làm, rất có trách nhiệm; không chịu ngồi yên.' },
  { gio: [3, 9], cung: 6, text: 'Rất thích đi, “chủ nghĩa xê dịch”, ngồi nhà không yên. Đi có lợi hay không phải xem cung Di.' },
  { gio: [4, 10], cung: 8, text: 'Không màng danh vị, thích kiếm tiền — kiếm được tiền mới thấy mình có giá trị.' },
  { gio: [5, 11], cung: 10, text: 'Đặt hạnh phúc gia đình lên trên tiền bạc, công danh. Tốt hay không phải xem cung Phối.' }
]
export const thanCuAt = (gio: number) => THAN_CU.find((t) => t.gio.includes(gio))!

export const CUC: { id: string; name: string; hanh: HanhId; n: number }[] = [
  { id: 'thuy2', name: 'Thủy Nhị Cục', hanh: 'thuy', n: 2 },
  { id: 'moc3', name: 'Mộc Tam Cục', hanh: 'moc', n: 3 },
  { id: 'kim4', name: 'Kim Tứ Cục', hanh: 'kim', n: 4 },
  { id: 'tho5', name: 'Thổ Ngũ Cục', hanh: 'tho', n: 5 },
  { id: 'hoa6', name: 'Hỏa Lục Cục', hanh: 'hoa', n: 6 }
]

/* Độ sáng của sao, từ tốt nhất đến kém nhất */
export type BrightId = 'M' | 'V' | 'D' | 'B' | 'H'
export const BRIGHT_ORDER: BrightId[] = ['M', 'V', 'D', 'B', 'H']
export const BRIGHT: Record<BrightId, { sign: string; name: string; desc: string }> = {
  M: { sign: 'M', name: 'Miếu', desc: 'Sáng nhất' },
  V: { sign: 'V', name: 'Vượng', desc: 'Sáng nhì' },
  D: { sign: 'Đ', name: 'Đắc', desc: 'Sáng trung bình' },
  B: { sign: 'B', name: 'Bình hòa', desc: 'Không sáng không tối' },
  H: { sign: 'H', name: 'Hãm', desc: 'Tối, kém tốt hoặc xấu' },
}
