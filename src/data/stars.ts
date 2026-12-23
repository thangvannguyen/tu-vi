/* Từ điển sao: 14 chính tinh và gần 100 phụ tinh (gồm cả Tuần, Triệt).
   Nội dung được tóm lược, diễn giải lại ngắn gọn để tra cứu nhanh. */
import type { BrightId } from '@/domain/la-so'
import type { HanhId } from '@/domain/ngu-hanh'
import type { RingId } from '@/types/content'

export type StarCat = 'chinh' | 'tq' | 'ti' | 'vong' | 'phu' | 'tt'
export type Nature = 'cat' | 'hung' | 'binh'
type ScoreGroup = 'tp' | 'nn' | 'splt' | 'cd' | 'luong' | 'tuong' | 'vu' | 'cu'

export interface Star {
  id: string; name: string; hanh: HanhId | ''; cat: StarCat; nature: Nature; group: string; short: string
  /* điểm khi Đắc (D) và Hãm (H) */
  score?: { D: number; H: number }
}
interface ChinhTinhData {
  id: string; name: string; hanh: HanhId; ad: string; bo: string; dau: string; sg: ScoreGroup; nature: Nature
  role: string; analog: string; bright: string; dark: string; note: string; b: Record<BrightId, number[]>
}
export type ChinhTinh = Star & ChinhTinhData

// Bảng điểm chính tinh theo độ sáng (theo phương pháp "áp vào khuôn" của khóa học)
export const CHINH_SCORE: Record<ScoreGroup, { label: string; M: number; V: number; D: number; B: number; H: number | null }> = {
  tp:    { label: 'Tử Vi, Thiên Phủ',     M: 10, V: 9, D: 6, B: 5, H: null },
  nn:    { label: 'Thái Âm, Thái Dương',  M: 10, V: 9, D: 6, B: 5, H: 5 },
  splt:  { label: 'Sát, Phá, Liêm, Tham', M: 9,  V: 8, D: 5, B: 5, H: 0 },
  cd:    { label: 'Thiên Cơ, Thiên Đồng', M: 9,  V: 8, D: 5, B: 5, H: 3 },
  luong: { label: 'Thiên Lương',          M: 10, V: 9, D: 6, B: 6, H: 6 },
  tuong: { label: 'Thiên Tướng',          M: 9,  V: 8, D: 5, B: 5, H: 2 },
  vu:    { label: 'Vũ Khúc',              M: 9,  V: 8, D: 5, B: 5, H: 4 },
  cu:    { label: 'Cự Môn',               M: 8,  V: 7, D: 5, B: 5, H: 1 }
}

// ---------- 14 CHÍNH TINH ----------
// b: vị trí Miếu/Vượng/Đắc/Bình hòa/Hãm theo chỉ số Chi (0=Tý ... 11=Hợi)
const CHINH_DATA: ChinhTinhData[] = [
  { id: 'tu-vi', name: 'Tử Vi', hanh: 'tho', ad: 'Thổ', bo: 'Tử Phủ Vũ Tướng', dau: 'Nam – Bắc đẩu', sg: 'tp', nature: 'cat',
    role: 'Đế tinh — Vua', analog: 'Tổng thống, người lãnh đạo quốc gia: chỉ ban phúc, không gây họa.',
    bright: 'Sáng: thông minh, trung hậu, uy nghi; có tài lãnh đạo, tổ chức, dùng người. Chủ quan lộc, giải ách, thêm phúc thọ.',
    dark: 'Không có trạng thái hãm. Ở Bình hòa chỉ là kém tốt, không xấu.',
    note: 'Rất cần Tả Phù – Hữu Bật (vua cần bầy tôi). Sao Tử Vi sáng đóng ở đâu tốt cho ở đó.',
    b: { M: [5, 6, 2, 8], V: [4, 10], D: [1, 7], B: [11, 0, 3, 9], H: [] } },
  { id: 'thien-phu', name: 'Thiên Phủ', hanh: 'tho', ad: 'Dương Thổ', bo: 'Tử Phủ Vũ Tướng', dau: 'Nam đẩu', sg: 'tp', nature: 'cat',
    role: 'Tài tinh — Kho tiền', analog: 'Phó tổng thống kiêm Bộ trưởng Tài chính.',
    bright: 'Phú, quý, thọ; khoan hòa, nhân hậu, mưu trí. Chủ tài bạch, điền trạch — sáng là kho đầy.',
    dark: 'Không có trạng thái hãm. Đắc/Bình hòa là kho ít tiền.',
    note: 'Kỵ Tuần, Triệt, Không Kiếp: gặp Triệt như kho đóng chặt, gặp Tuần như kho rỗng.',
    b: { M: [2, 8, 0, 6], V: [4, 10], D: [5, 11, 7], B: [3, 9, 1], H: [] } },
  { id: 'vu-khuc', name: 'Vũ Khúc', hanh: 'kim', ad: 'Âm Kim', bo: 'Tử Phủ Vũ Tướng', dau: 'Bắc đẩu', sg: 'vu', nature: 'binh',
    role: 'Tài tinh — Tiền bạc', analog: 'Tổng trưởng ngoại vụ kiêm quốc phòng, võ quan.',
    bright: 'Càng sáng càng giàu có; đầu óc kinh doanh giỏi. Hợp nhất khi ở hoặc chiếu cung Tài.',
    dark: 'Hãm: ít tiền, tính khắc nghiệt.',
    note: '“Vũ Khúc vi quả tú” — ở cung nào liên quan con người thì cô độc ở đó (Mệnh: ít tin ai; Tử: ít con…).',
    b: { M: [4, 10, 1, 7], V: [2, 8, 0, 6], D: [3, 9], B: [], H: [5, 11] } },
  { id: 'thien-tuong', name: 'Thiên Tướng', hanh: 'thuy', ad: 'Dương Thủy', bo: 'Tử Phủ Vũ Tướng', dau: 'Nam đẩu', sg: 'tuong', nature: 'binh',
    role: 'Quan lộc — Vị tướng', analog: 'Thừa tướng, Bộ trưởng Ngoại giao: cao quý nhưng “cứng”, kém linh động.',
    bright: 'Thông minh, chính trực, bất khuất, có lòng trắc ẩn, có khí tiết; thích hưởng thụ, háo danh.',
    dark: 'Hãm: cố chấp, không biết tùy thời nên dễ gặp nạn.',
    note: 'Rất kỵ Triệt (như tướng bị chém đầu) và Thiên Hình hãm đồng cung.',
    b: { M: [2, 8], V: [4, 10, 0, 6], D: [1, 7, 5, 11], B: [], H: [3, 9] } },
  { id: 'thien-co', name: 'Thiên Cơ', hanh: 'moc', ad: 'Âm Mộc', bo: 'Cơ Nguyệt Đồng Lương', dau: 'Nam đẩu', sg: 'cd', nature: 'cat',
    role: 'Trí tuệ — Mưu sĩ', analog: 'Người có cơ mưu, cần nơi dụng võ; sao của sự đổi thay.',
    bright: 'Thông minh, biết tính toán, mưu trí, quyền biến; thiện lương.',
    dark: 'Hãm: khả năng tư duy giảm, kém tốt nhưng không xấu.',
    note: 'Hợp nghề kỹ thuật, cơ khí, kỹ sư, chuyên môn.',
    b: { M: [4, 10, 3, 9], V: [5, 8], D: [0, 6, 1, 7], B: [], H: [2, 11] } },
  { id: 'thai-am', name: 'Thái Âm (Nguyệt)', hanh: 'thuy', ad: 'Âm Thủy', bo: 'Cơ Nguyệt Đồng Lương', dau: 'Bắc đẩu', sg: 'nn', nature: 'cat',
    role: 'Phú tinh — Mặt trăng', analog: 'Tư lệnh vùng: ôn nhu, hòa nhã, kiên trì.',
    bright: 'Giàu có, sung túc; chủ Tài bạch, Điền trạch. Mệnh Thái Âm rất nữ tính, tinh tế.',
    dark: 'Hãm: kém sáng suốt, nhu nhược, dễ bị dẫn dắt — kém tốt nhưng không hung.',
    note: 'Sáng ở cung ban đêm (Thân → Tý). Hợp người mạng Thủy, sinh ban đêm.',
    b: { M: [9, 10, 11], V: [8, 0], D: [1, 7], B: [], H: [2, 3, 4, 5, 6] } },
  { id: 'thien-dong', name: 'Thiên Đồng', hanh: 'thuy', ad: 'Dương Thủy', bo: 'Cơ Nguyệt Đồng Lương', dau: 'Nam đẩu', sg: 'cd', nature: 'cat',
    role: 'Phúc thọ — Kẻ ngao du', analog: 'Người ngao du, dễ tạo thiện cảm, nhiều nhân duyên.',
    bright: 'Nhân hậu, ôn hòa, nhiều may mắn, đắc nhân tâm; giải ách.',
    dark: 'Hãm: hay đổi ý, thiếu kiên định, làm không đến nơi đến chốn.',
    note: 'Bản tính hay thay đổi dù sáng hay hãm.',
    b: { M: [2, 8], V: [0], D: [3, 5, 11], B: [], H: [4, 10, 1, 7, 6, 9] } },
  { id: 'thien-luong', name: 'Thiên Lương', hanh: 'tho', ad: 'Âm Thổ (đới Mộc)', bo: 'Cơ Nguyệt Đồng Lương', dau: 'Nam đẩu', sg: 'luong', nature: 'cat',
    role: 'Phúc tinh — Quân sư', analog: 'Quân sư của Thái Âm: có tài hóa giải chuyện không may.',
    bright: 'Thọ, quý, nhân hậu, từ bi, nhẫn nại. Càng sáng càng ban phúc cho cung mình đóng.',
    dark: 'Hãm vẫn còn chút tốt. Nơi có Lương dễ gặp họa nhưng gặp rồi lại dễ thoát.',
    note: 'Hợp Điền trạch, Phúc đức.',
    b: { M: [6, 4, 10], V: [0, 3, 2, 8], D: [1, 7], B: [], H: [9, 5, 11] } },
  { id: 'that-sat', name: 'Thất Sát', hanh: 'kim', ad: 'Kim đới Hỏa', bo: 'Sát Phá Liêm Tham', dau: 'Nam đẩu', sg: 'splt', nature: 'hung',
    role: 'Tướng quyền — Hung tinh', analog: 'Vị tướng của phe đối kháng, nhưng thiên về chính phái nhờ luôn xung chiếu Thiên Phủ.',
    bright: 'Dũng mãnh, cương trực, thẳng thắn, dám nghĩ dám làm; đại diện cho tướng, quyền.',
    dark: 'Hãm: gian hiểm, hoặc cuộc đời nhiều sóng gió.',
    note: 'Thất Sát sáng “quản” được cặp Kình – Đà.',
    b: { M: [2, 8, 0, 6], V: [5, 11], D: [1, 7], B: [], H: [3, 9, 4, 10] } },
  { id: 'pha-quan', name: 'Phá Quân', hanh: 'thuy', ad: 'Âm Thủy', bo: 'Sát Phá Liêm Tham', dau: 'Bắc đẩu', sg: 'splt', nature: 'hung',
    role: 'Hao tinh — Thủ lĩnh đối kháng', analog: 'Muốn đạp đổ cái cũ để xây theo ý mình — thời nay là tinh thần đột phá, sáng tạo.',
    bright: 'Không sợ trời đất, dám làm dám chịu; thành bại thất thường.',
    dark: 'Hãm: phá, hao, rất xấu (còn phải xét yếu tố cứu giải).',
    note: 'Phá Quân sáng “quản” được cặp Không – Kiếp.',
    b: { M: [0, 6], V: [1, 7], D: [4, 10], B: [], H: [3, 9, 2, 8, 5, 11] } },
  { id: 'liem-trinh', name: 'Liêm Trinh', hanh: 'hoa', ad: 'Âm Hỏa', bo: 'Sát Phá Liêm Tham', dau: 'Bắc đẩu', sg: 'splt', nature: 'hung',
    role: 'Hung tinh — Quan văn cực đoan', analog: 'Tổng trưởng nội vụ, ngự sử: trọng quyền lực, khó giữ trung dung.',
    bright: 'Ngay thẳng, liêm khiết, can đảm, cương quyết; ruột để ngoài da.',
    dark: 'Hãm: tính xấu, gian hiểm, bay bướm.',
    note: 'Chỉ “thành tựu hoặc khốn đốn”, ít khi ở giữa.',
    b: { M: [4, 10], V: [0, 6, 2, 8], D: [1, 7], B: [], H: [5, 11, 3, 9] } },
  { id: 'tham-lang', name: 'Tham Lang', hanh: 'thuy', ad: 'Thủy (Mộc đới Thủy)', bo: 'Sát Phá Liêm Tham', dau: 'Bắc đẩu', sg: 'splt', nature: 'hung',
    role: 'Đào hoa tinh — Thuyết khách', analog: 'Thuyết khách của phe đối kháng; sao của giao tế, ham muốn.',
    bright: 'Đào hoa, nhiều ham thích — tham nhưng theo nghĩa tốt.',
    dark: 'Hãm: dục vọng cao, tham quá mức, dễ nghiện ngập.',
    note: 'Tham Lang sáng “quản” được cặp Hỏa – Linh.',
    b: { M: [1, 7], V: [4, 10], D: [2, 8], B: [], H: [5, 11, 0, 6, 3, 9] } },
  { id: 'cu-mon', name: 'Cự Môn', hanh: 'thuy', ad: 'Âm Thủy', bo: 'Cự Nhật', dau: 'Bắc đẩu', sg: 'cu', nature: 'binh',
    role: 'Ám tinh — Cái miệng', analog: 'Kẻ bất mãn với trung ương; thấy bất bình là lên tiếng.',
    bright: 'Tài ăn nói, lý luận sắc bén ít ai cãi lại; thông minh, nhận xét tinh vi.',
    dark: 'Hãm: ăn nói vô duyên, “cái miệng hại cái thân”, đa nghi, đố kỵ.',
    note: 'Chủ thị phi. Dù sáng vẫn dễ mất lòng người vì lời nói.',
    b: { M: [3, 9], V: [0, 6, 2], D: [8, 11], B: [], H: [4, 10, 1, 7, 5] } },
  { id: 'thai-duong', name: 'Thái Dương (Nhật)', hanh: 'hoa', ad: 'Dương Hỏa', bo: 'Cự Nhật', dau: 'Nam đẩu', sg: 'nn', nature: 'cat',
    role: 'Quý tinh — Mặt trời', analog: 'Trùm địa phương: cương trực, “cứng quá dễ gãy”.',
    bright: 'Rất thông minh, chính trực, công bằng, bác ái; chủ quan lộc.',
    dark: 'Hãm: “lực bất tòng tâm”, nghĩ nhiều làm ít, mâu thuẫn nội tâm; dễ ảnh hưởng mắt, thần kinh.',
    note: '“Chính bất như chiếu”: Nhật Nguyệt chiếu/tam hợp thường đẹp hơn đóng ngay tại cung.',
    b: { M: [5, 6], V: [2, 3, 4], D: [1, 7], B: [], H: [8, 9, 10, 11, 0] } }
]

// ---------- 97 PHỤ TINH ----------
// [id, tên, hành, nhóm, tính chất, loại, ý nghĩa ngắn, điểm Đắc, điểm Hãm]
// nhóm: tq = Trung tinh quan trọng, ti = Trung tinh ít quan trọng, vong = sao thuộc 3 vòng, phu = phụ tinh nhỏ, tt = Tuần/Triệt
// tính chất: cat = tốt, hung = xấu, binh = tùy trường hợp
type PhuRow = [id: string, name: string, hanh: HanhId | '', cat: StarCat, nature: Nature, group: string, short: string, D?: number, H?: number]
const PHU_DATA: PhuRow[] = [
  ['hoa-loc', 'Hóa Lộc', 'moc', 'tq', 'cat', 'Phú tinh · Tứ Hóa', 'Lộc do mình làm ra: lợi lộc, tiền bạc. Người thẳng thắn, sành ăn uống. Đồng cung Lộc Tồn lại làm giảm lộc.', 10, 5],
  ['hoa-quyen', 'Hóa Quyền', 'thuy', 'tq', 'cat', 'Quyền tinh · Tứ Hóa', 'Quyền lực cứng và mềm; thích chỉ huy, tự tin, có khi tự phụ. Đắc ở Tứ Mộ.', 10, 5],
  ['hoa-khoa', 'Hóa Khoa', 'thuy', 'tq', 'cat', 'Văn tinh · Tứ Hóa', 'Học hành, khoa bảng, tri thức — “có học có hạnh”. Hóa giải cái mất của Thiên Không, giảm tai ách; cứu giải Sát Phá Tham hãm.', 10, 5],
  ['hoa-ky', 'Hóa Kỵ', 'thuy', 'tq', 'hung', 'Ám tinh · Tứ Hóa', 'Trắc trở, đố kỵ, thị phi, bị ám hại. Đắc ở Tứ Mộ. Ngoại lệ: ở Sửu/Mùi có Nhật Nguyệt đồng cung, hoặc đi cùng Nhật/Nguyệt hãm thì lại làm sáng ra.', 5, 2],
  ['thien-khoi', 'Thiên Khôi', 'hoa', 'tq', 'cat', 'Văn tinh · Lục cát', 'Thiên Ất quý nhân: được giúp đỡ, giỏi giang, làm nên việc, thi đỗ. Khôi Việt ở Mệnh thường là con trưởng hoặc “đoạt trưởng”.', 9, 5],
  ['thien-viet', 'Thiên Việt', 'hoa', 'tq', 'cat', 'Văn tinh · Lục cát', 'Ngọc Đường quý nhân: sự giúp đỡ của Trời và người. Đi cặp Thiên Khôi; hợp người sinh đêm, tuổi âm.', 9, 5],
  ['van-xuong', 'Văn Xương', 'kim', 'tq', 'cat', 'Văn tinh · Lục cát', 'Thông minh, hiếu học, suy luận giỏi, thiên về văn chương nghệ thuật. Đi đôi Văn Khúc mới mạnh.', 9, 5],
  ['van-khuc', 'Văn Khúc', 'thuy', 'tq', 'cat', 'Văn tinh · Lục cát', 'Tài hoa văn chương, âm nhạc; lời nói chân thành, cuốn hút. Đi cặp Văn Xương.', 9, 5],
  ['ta-phu', 'Tả Phù', 'tho', 'tq', 'binh', 'Trợ tinh · Lục cát', 'Người trợ giúp. Gặp sao tốt thì phò tốt, gặp sao xấu cũng phò xấu. Ở Tứ Mộ được xem như đắc địa.', 8, 5],
  ['huu-bat', 'Hữu Bật', 'tho', 'tq', 'binh', 'Trợ tinh · Lục cát', 'Cặp với Tả Phù: nhiều bạn bè, người ủng hộ; cẩn thận, nhân hậu, có mưu trí.', 8, 5],
  ['loc-ton', 'Lộc Tồn', 'tho', 'tq', 'cat', 'Phú tinh', 'Lộc trời cho, tiền của bền bỉ, thiên về tích lũy. Luôn có Kình Dương và Đà La giáp hai bên — hưởng lộc mà sống trái đạo thì bị “xử”. Kỵ Hóa Kỵ đồng cung.', 8, 8],
  ['thien-ma', 'Thiên Mã', 'hoa', 'tq', 'cat', 'Động tinh', 'Di chuyển, thay đổi, tháo vát, đa tài. Chỉ đóng ở Dần, Thân, Tỵ, Hợi và mang hành của cung đó — phải hợp hành bản mệnh mới dùng được. Kỵ gặp Triệt, Tuyệt.', 8, 8],
  ['dia-khong', 'Địa Không', 'hoa', 'tq', 'hung', 'Sát tinh · Lục sát', 'Cặp sát tinh dữ nhất. Đắc địa (Dần Thân Tỵ Hợi) có thể đưa lên nhanh rồi quật xuống đau; hãm địa thì vùi dập ngay từ đầu. Phá Quân sáng quản được.', 6, 0],
  ['dia-kiep', 'Địa Kiếp', 'hoa', 'tq', 'hung', 'Sát tinh · Lục sát', 'Đi cặp Địa Không; tác hại mạnh khi đủ cặp trong tam phương tứ chính: phá tán, mất mát, gian nan.', 6, 0],
  ['kinh-duong', 'Kình Dương', 'kim', 'tq', 'hung', 'Sát tinh · Lục sát', 'Sao võ: cương cường, quả quyết, mạo hiểm; hãm thì liều lĩnh, tai nạn. Đắc ở Tứ Mộ. Thất Sát sáng quản được.', 6, 1],
  ['da-la', 'Đà La', 'kim', 'tq', 'hung', 'Sát tinh · Lục sát', 'Như tấm lưới vây bọc: chậm trễ, ngấm ngầm, thâm trầm. Đắc ở Tứ Mộ (một số sách thêm Tỵ, Hợi). Ở Thìn/Tuất tạo thế Thiên La – Địa Võng.', 6, 1],
  ['hoa-tinh', 'Hỏa Tinh', 'hoa', 'tq', 'hung', 'Sát tinh · Lục sát', 'Sát tinh “hiền” nhất trong lục sát. Đắc (Dần → Ngọ): can đảm, chí khí; hãm: nóng nảy, hỏa hoạn, tán tài. Tham Lang sáng quản được.', 6, 2],
  ['linh-tinh', 'Linh Tinh', 'hoa', 'tq', 'hung', 'Sát tinh · Lục sát', 'Đi cặp Hỏa Tinh, tượng điện, sấm sét. Hội Mệnh hay Điền có thể chỉ sự nhạy cảm về tâm linh.', 6, 2],

  ['dao-hoa', 'Đào Hoa', 'moc', 'ti', 'cat', 'Đào hoa tinh', 'Sức hút từ nhan sắc bên ngoài, đào hoa, tình cảm mạnh. Cùng Hồng Loan, Thiên Hỷ tạo bộ Tam Minh làm sáng Nhật Nguyệt hãm.', 8, 3],
  ['hong-loan', 'Hồng Loan', 'thuy', 'ti', 'cat', 'Đào hoa tinh', 'Duyên dáng từ bên trong (công, dung, ngôn), khéo tay, may mắn, có hậu. Đi cùng Thiên Không dễ hướng Đạo.', 8, 3],
  ['thien-hy', 'Thiên Hỷ', 'thuy', 'ti', 'cat', 'Phúc tinh', 'Vui vẻ, hài hước, trẻ trung; lợi cho cưới hỏi, sinh nở.', 8, 3],
  ['hy-than', 'Hỷ Thần', 'hoa', 'ti', 'cat', 'Phúc tinh · Vòng Bác Sĩ', 'Vui mừng, điều lành, lợi hỷ sự; đồng nghĩa với Thiên Hỷ.', 8, 3],
  ['tam-thai', 'Tam Thai', 'thuy', 'ti', 'cat', 'Đài các tinh', 'Thanh nhàn, hưởng thụ, quý hiển; xét theo cặp với Bát Tọa.', 8, 8],
  ['bat-toa', 'Bát Tọa', 'moc', 'ti', 'cat', 'Đài các tinh', 'Ung dung, an phận, không lo âu tiền bạc, điền sản; cặp Thai Tọa.', 8, 8],
  ['thai-phu', 'Thai Phụ', 'kim', 'ti', 'cat', 'Văn tinh', 'Bằng sắc, công danh, huy chương; có phần háo danh. Xét cặp với Phong Cáo.', 8, 8],
  ['phong-cao', 'Phong Cáo', 'tho', 'ti', 'cat', 'Văn tinh · Quyền tinh', 'Bằng khen, sắc phong; lợi thi cử, cầu danh; chuộng hình thức.', 8, 8],
  ['long-tri', 'Long Trì', 'thuy', 'ti', 'cat', 'Quý tinh', 'Đẹp đẽ, sang trọng như rồng phượng; thi đỗ, nhà cửa đẹp. Tượng cái mũi.', 8, 8],
  ['phuong-cac', 'Phượng Các', 'tho', 'ti', 'cat', 'Quý tinh', 'Đi cặp Long Trì: thanh lịch, đài các. Tượng đôi tai, thính giác (hợp nghề nhạc).', 8, 8],
  ['thieu-duong', 'Thiếu Dương', 'hoa', 'ti', 'binh', 'Vòng Thái Tuế', 'Khôn ngoan hơn người; dùng đúng đạo thì sáng suốt, dùng sai dễ sa đường bất chính. Luôn đồng cung Thiên Không. Đắc ở cung ban ngày.', 8, 4],
  ['thieu-am', 'Thiếu Âm', 'thuy', 'ti', 'binh', 'Vòng Thái Tuế', 'Hiền hậu, tốt bụng nhưng cả tin, dễ mủi lòng. Đắc ở cung ban đêm (Thân → Tý).', 8, 4],
  ['thien-giai', 'Thiên Giải', 'hoa', 'ti', 'cat', 'Phúc tinh · Giải tinh', 'Giải ách, trừ hung, giảm bệnh tật tai họa; tính khoan hòa, hay giúp người.', 8, 8],
  ['dia-giai', 'Địa Giải', 'tho', 'ti', 'cat', 'Phúc tinh · Giải tinh', 'Cùng nghĩa với Thiên Giải, Giải Thần: hóa giải điều xấu, tăng may mắn.', 8, 8],
  ['giai-than', 'Giải Thần', 'moc', 'ti', 'cat', 'Phúc tinh · Giải tinh', 'Đức độ, thuần hậu; chủ sự giải nạn.', 8, 8],
  ['an-quang', 'Ân Quang', 'tho', 'ti', 'cat', 'Phúc tinh', 'Phúc Trời ban, sự che chở; nhân hậu, thành tín, hiếu thuận. Ở cung nào cũng đem phúc. Xét cặp với Thiên Quý.', 8, 8],
  ['thien-quy', 'Thiên Quý', 'moc', 'ti', 'cat', 'Phúc tinh', 'Vinh hiển, quyền quý; cặp Quang Quý như phúc Trời ban.', 8, 8],
  ['thien-quan', 'Thiên Quan', 'hoa', 'ti', 'cat', 'Phúc tinh', 'Thiện tâm, đức độ, hay giúp người; giảm hung nguy, tăng phúc thọ.', 8, 8],
  ['thien-phuc', 'Thiên Phúc', 'hoa', 'ti', 'cat', 'Phúc tinh', 'Phúc trời cho, được nhiều người quý mến; nghĩa giống Thiên Quan.', 8, 8],
  ['long-duc', 'Long Đức', 'thuy', 'ti', 'cat', 'Tứ Đức · Vòng Thái Tuế', 'Hiền lành, nhường nhịn, không thích hơn thua; giải nhẹ tai ương.', 8, 8],
  ['nguyet-duc', 'Nguyệt Đức', 'hoa', 'ti', 'cat', 'Tứ Đức', 'Đức độ, giải trừ điều xấu nhỏ.', 8, 8],
  ['phuc-duc-sao', 'Phúc Đức', 'tho', 'ti', 'cat', 'Tứ Đức · Vòng Thái Tuế', 'Phải có đức độ mới đạt ý nguyện; khôn ngoan mà vẫn giữ chữ đức.', 8, 8],
  ['thien-duc', 'Thiên Đức', 'hoa', 'ti', 'cat', 'Tứ Đức', 'Phúc đức Trời ban, giải họa.', 8, 8],
  ['thien-hinh', 'Thiên Hình', 'hoa', 'ti', 'hung', 'Hình tinh', 'Hình pháp, mổ xẻ, sẹo; ngay thẳng, nóng nảy, giỏi phân xử. Hợp nghề y (giải phẫu, châm cứu), luật.', 6, 2],
  ['thien-rieu', 'Thiên Riêu', 'thuy', 'ti', 'hung', 'Ám tinh · Dâm tinh', 'Sắc dục, dễ sa ngã, mê tín. Cùng Đà La, Hóa Kỵ thành bộ Tam Ám gây nhiều phiền toái.', 6, 2],
  ['thien-khong', 'Thiên Không', 'hoa', 'ti', 'hung', 'Sát tinh', '“Trời lấy lại”: được rồi mất nếu dùng cái khôn trái đạo; sống thiện, biết cho đi thì không sao. Ở Tật Ách lại tốt. Hóa Khoa đồng cung giảm xấu.', 6, 2],
  ['thien-khoc', 'Thiên Khốc', 'thuy', 'ti', 'hung', 'Bại tinh', 'U buồn, than khóc, đa sầu. Riêng ở Tý, Ngọ: chí lớn, lời nói đanh thép. Xét cặp Khốc – Hư.', 6, 3],
  ['thien-hu', 'Thiên Hư', 'thuy', 'ti', 'hung', 'Bại tinh', 'Hư hao, buồn phiền; đi cặp với Thiên Khốc.', 6, 3],
  ['tang-mon', 'Tang Môn', 'moc', 'ti', 'hung', 'Bại tinh · Vòng Thái Tuế', 'Buồn thương, tang chế, nặng lo toan. Đắc ở Dần, Thân, Mão, Dậu. Xét cặp Tang – Hổ.', 6, 3],
  ['bach-ho', 'Bạch Hổ', 'kim', 'ti', 'hung', 'Bại tinh · Vòng Thái Tuế', 'Gắng sức, lời nói có uy, lý luận giỏi; mặt xấu: tai nạn, máu huyết. Đắc ở Dần, Thân, Mão, Dậu.', 6, 3],
  ['dai-hao', 'Đại Hao', 'hoa', 'ti', 'hung', 'Bại tinh · Vòng Bác Sĩ', 'Hao tốn lớn — không hẳn là phá sản: có thể là phóng khoáng, dòng tiền ra vào lớn. Ở Tật Ách lại tốt (hao bệnh).', 6, 3],
  ['tieu-hao', 'Tiểu Hao', 'hoa', 'ti', 'hung', 'Bại tinh · Vòng Bác Sĩ', 'Hao tốn nhỏ; luôn chiếu Đại Hao. Tiểu hạn gặp Hao thường có đi xa, xuất ngoại.', 6, 3],
  ['co-than', 'Cô Thần', 'tho', 'ti', 'hung', 'Ám tinh', 'Cô đơn, lạnh lùng, ít giao thiệp; nhưng ở Tài, Điền lại giữ được của.', 6, 4],
  ['qua-tu', 'Quả Tú', 'tho', 'ti', 'hung', 'Ám tinh', 'Cặp Cô Quả: cô độc, hiếm hoi; giữ của tốt.', 6, 4],
  ['luu-ha', 'Lưu Hà', 'thuy', 'ti', 'hung', 'Bại tinh', 'Ăn nói lưu loát, hùng biện; mặt xấu: máu huyết, tai nạn sông nước.', 6, 4],

  ['thai-tue', 'Thái Tuế', 'hoa', 'vong', 'binh', 'Vòng Thái Tuế · Hình tinh', 'Tự hào, chính trực, giỏi tranh biện; dễ vướng thị phi. Đại vận Thái Tuế là đắc thời; tiểu vận gặp thì phòng thiệt thòi.'],
  ['quan-phu-tt', 'Quan Phù', 'hoa', 'vong', 'binh', 'Vòng Thái Tuế · Hình tinh', 'Thận trọng, suy tính, giỏi lý luận; việc liên quan pháp luật. Tiểu vận gặp phòng thị phi.'],
  ['tu-phu', 'Tử Phù', 'kim', 'vong', 'hung', 'Vòng Thái Tuế · Bại tinh', 'Buồn thảm, trở ngại nhẹ. Mệnh có Tử Phù hơn người nhưng cần sống đúng đạo mới thuận.'],
  ['tue-pha', 'Tuế Phá', 'hoa', 'vong', 'hung', 'Vòng Thái Tuế · Bại tinh', 'Ngang ngược, phá tán, bất mãn muốn quật ngược; tượng bộ răng.'],
  ['dieu-khach', 'Điếu Khách', 'hoa', 'vong', 'hung', 'Vòng Thái Tuế', 'Hay nói, khoác lác, ham chơi; bất mãn và hay phân trần.'],
  ['truc-phu', 'Trực Phù', 'kim', 'vong', 'hung', 'Vòng Thái Tuế', 'Ăn ngay nói thẳng nên dễ mất lòng; chịu thiệt mà không được đền đáp xứng đáng.'],

  ['trang-sinh', 'Tràng Sinh', 'thuy', 'vong', 'cat', 'Vòng Trường Sinh · Phúc tinh', 'Khôn lớn: độ lượng, nhân từ; tăng phúc thọ, lợi sinh nở. Ở Mệnh thì khỏe mạnh, ít tai nạn.'],
  ['moc-duc', 'Mộc Dục', 'thuy', 'vong', 'binh', 'Vòng Trường Sinh · Dâm tinh', 'Tuổi dậy thì: hay thay đổi, thích làm đẹp, dễ phong tình; ở Mệnh thì nhiều hy vọng tiến lên.'],
  ['quan-doi', 'Quan Đới', 'kim', 'vong', 'cat', 'Vòng Trường Sinh · Quyền tinh', 'Sự nghiệp, học hành đỗ đạt; háo danh, háo quyền.'],
  ['lam-quan', 'Lâm Quan', 'kim', 'vong', 'cat', 'Vòng Trường Sinh · Đài các', 'Hãnh diện, ra làm quan; cần mẫn nhưng hay khoe khoang, kiểu cách.'],
  ['de-vuong', 'Đế Vượng', 'kim', 'vong', 'cat', 'Vòng Trường Sinh · Phúc tinh', 'Đỉnh cao, thịnh vượng; uy nghi, quảng đại — đóng ở đâu tốt ở đó.'],
  ['suy', 'Suy', 'thuy', 'vong', 'hung', 'Vòng Trường Sinh · Bại tinh', 'Suy giảm sau đỉnh cao; yếu đuối, sa sút (ảnh hưởng rất nhỏ).'],
  ['benh', 'Bệnh', 'hoa', 'vong', 'hung', 'Vòng Trường Sinh · Bại tinh', 'Suy nhược, bệnh hoạn nhẹ nhưng dai dẳng.'],
  ['tu-sao', 'Tử', 'thuy', 'vong', 'hung', 'Vòng Trường Sinh · Bại tinh', 'Thâm trầm, kín đáo, tính toán kỹ, giữ của; tượng tang thương.'],
  ['mo', 'Mộ', 'tho', 'vong', 'hung', 'Vòng Trường Sinh · Bại tinh', 'Chôn vùi, chậm, u mê; nhưng Mộ cùng Thai Tọa ở Tứ Mộ lại quý hiển. Chọn ở ẩn, theo Đạo thì là hạnh phúc.'],
  ['tuyet', 'Tuyệt', 'tho', 'vong', 'hung', 'Vòng Trường Sinh · Bại tinh', 'Đứt đoạn, bế tắc; nhưng ở Mệnh lại là người khôn ngoan, đa mưu.'],
  ['thai', 'Thai', 'tho', 'vong', 'binh', 'Vòng Trường Sinh · Dâm tinh', 'Tái sinh, hé mầm; chủ thụ thai, sinh nở; dễ tin người, a dua.'],
  ['duong', 'Dưỡng', 'moc', 'vong', 'binh', 'Vòng Trường Sinh', 'Bồi đắp, nuôi dưỡng; có thể là con nuôi, có con nuôi hoặc con đỡ đầu.'],

  ['bac-si', 'Bác Sĩ', 'thuy', 'vong', 'cat', 'Vòng Bác Sĩ · Phúc tinh', 'Thông minh, kín đáo, học cao, thi đậu; giải trừ bệnh tật. Luôn đồng cung Lộc Tồn.'],
  ['luc-si', 'Lực Sĩ', 'hoa', 'vong', 'cat', 'Vòng Bác Sĩ', 'Quyền thế, sức vóc khỏe mạnh, can đảm; luôn đồng cung Kình Dương.'],
  ['thanh-long', 'Thanh Long', 'thuy', 'vong', 'cat', 'Vòng Bác Sĩ · Phúc tinh', 'Vui mừng, tài lộc, đổi hạn xấu thành tốt. Đi với Hóa Kỵ ở Tứ Mộ như rồng gặp mây.'],
  ['tuong-quan', 'Tướng Quân', 'moc', 'vong', 'binh', 'Vòng Bác Sĩ · Quyền tinh', 'Võ tướng, oai quyền; cương trực, nóng tính, bất khuất, thích cầm quyền.'],
  ['tau-thu', 'Tấu Thư', 'kim', 'vong', 'cat', 'Vòng Bác Sĩ', 'Khéo nói, tinh tế, hay chữ, có hoa tay — sao của nghệ thuật, văn phòng.'],
  ['phi-liem', 'Phi Liêm', 'hoa', 'vong', 'hung', 'Vòng Bác Sĩ', 'Nhanh nhẹn, lanh lợi; hình sát, cô đơn, làm giảm số con.'],
  ['benh-phu', 'Bệnh Phù', 'tho', 'vong', 'hung', 'Vòng Bác Sĩ · Bại tinh', 'Bệnh tật, tai họa nhỏ, suy nhược.'],
  ['phuc-binh', 'Phục Binh', 'hoa', 'vong', 'hung', 'Vòng Bác Sĩ · Ám tinh', 'Bị mắc mưu, bị hại ngầm, bị đố kỵ — và ngược lại cũng dễ hại người.', 6, 2],
  ['quan-phu-bs', 'Quan Phủ', 'hoa', 'vong', 'hung', 'Vòng Bác Sĩ · Ám tinh', 'Hình thương, kiện cáo, thị phi; luôn đồng cung Đà La.'],

  ['dau-quan', 'Đẩu Quân', 'hoa', 'phu', 'binh', 'Phúc tinh', 'Nghiêm nghị, khó tính, cô độc; giỏi giữ của nên đắc dụng ở Tài, Điền.'],
  ['thien-la', 'Thiên La', 'tho', 'phu', 'hung', 'Bại tinh', 'Cố định ở Thìn — chỉ hoạt động khi có Đà La đóng ở Thìn/Tuất: ngăn trở, rắc rối.'],
  ['dia-vong', 'Địa Võng', 'tho', 'phu', 'hung', 'Bại tinh', 'Cố định ở Tuất — như Thiên La, chỉ xét khi có Đà La.'],
  ['duong-phu', 'Đường Phù', 'moc', 'phu', 'cat', 'Quyền tinh · Đài các', 'Thanh nhàn, điềm đạm, lợi công danh, điền sản (ảnh hưởng nhỏ).'],
  ['hoa-cai', 'Hoa Cái', 'kim', 'phu', 'binh', 'Đài các · Dâm tinh', 'Chưng diện, kiểu cách, đài các; thích được người khác chú ý.'],
  ['kiep-sat', 'Kiếp Sát', 'hoa', 'phu', 'hung', 'Sát tinh', 'Nóng tính, can trường; dễ gây oán, tai họa — như một Địa Kiếp nhỏ.', 6, 2],
  ['ln-van-tinh', 'Lưu Niên Văn Tinh', 'hoa', 'phu', 'cat', 'Văn tinh', 'Thông minh, hiếu học, khoa bảng; hợp nhất khi ở Mệnh, Thân, Quan.'],
  ['pha-toai', 'Phá Toái', 'hoa', 'phu', 'hung', 'Bại tinh', 'Ương ngạnh, phá tán, chóng chán; tượng cổ họng.'],
  ['quoc-an', 'Quốc Ấn', 'tho', 'phu', 'cat', 'Quyền tinh · Văn tinh', 'Ấn vua ban: chức vị, uy quyền, bằng sắc.'],
  ['thien-su', 'Thiên Sứ', 'thuy', 'phu', 'hung', 'Bại tinh · Ám tinh', 'Cố định ở cung Tật Ách; chỉ dùng xem hạn: xui xẻo, ngăn trở (trọng số nhỏ).'],
  ['thien-thuong', 'Thiên Thương', 'tho', 'phu', 'hung', 'Bại tinh · Ám tinh', 'Cố định ở cung Nô Bộc; dùng xem hạn: buồn thảm, tang thương (trọng số nhỏ).'],
  ['thien-tai', 'Thiên Tài', 'tho', 'phu', 'binh', 'Không tốt – không xấu', 'Như một Tuần Triệt nhỏ: làm giảm cả cái tốt lẫn cái xấu của sao đi cùng.'],
  ['thien-tho', 'Thiên Thọ', 'tho', 'phu', 'cat', 'Phúc tinh', 'Điềm đạm, nhân hậu, tăng phúc thọ; đẹp nhất khi ở cung Phúc.'],
  ['thien-tru', 'Thiên Trù', 'tho', 'phu', 'cat', 'Phúc tinh', 'Lộc ăn uống, sành ẩm thực; hợp nghề bếp, ẩm thực.'],
  ['thien-y', 'Thiên Y', 'thuy', 'phu', 'cat', 'Phúc tinh', 'Thuốc men, cứu giải bệnh tật; chỉ nghề y, dược.'],
  ['tuan', 'Tuần', '', 'tt', 'binh', 'Không phải sao — “cánh cửa”', 'Như cánh cửa khép hờ: tốt bớt tốt, xấu bớt xấu, đưa cung về trung bình. Tác động ở hậu vận (sau 3x tuổi).'],
  ['triet', 'Triệt', '', 'tt', 'binh', 'Không phải sao — “cánh cửa”', 'Như cánh cửa đóng chặt: chặn cả tốt lẫn xấu, mạnh hơn Tuần. Tác động ở tiền vận (trước 3x tuổi).']
]

export const CHINH: ChinhTinh[] = CHINH_DATA.map((s) => ({ ...s, cat: 'chinh', group: `Chính tinh · ${s.role}`, short: s.bright }))
export const PHU: Star[] = PHU_DATA.map(([id, name, hanh, cat, nature, group, short, D, H]) => ({
  id, name, hanh, cat, nature, group, short, score: D != null && H != null ? { D, H } : undefined,
}))
export const STARS: Star[] = [...CHINH, ...PHU]

export const chinhTinh = (id: string) => CHINH.find((s) => s.id === id)
/** Độ sáng của một chính tinh tại một Chi */
export const brightAt = (s: ChinhTinh, chi: number) => (Object.keys(s.b) as BrightId[]).find((k) => s.b[k].includes(chi)) ?? 'B'
/** Liên kết tới trang của sao, viết theo cú pháp chữ trong bài học */
export const starLink = (id: string, label?: string) => `[${label ?? STARS.find((s) => s.id === id)?.name ?? id}](#/tra-cuu/${id})`

export const CAT_LABEL: Record<StarCat, string> = {
  chinh: 'Chính tinh', tq: 'Trung tinh quan trọng', ti: 'Trung tinh ít quan trọng',
  vong: 'Sao thuộc 3 vòng', phu: 'Phụ tinh nhỏ', tt: 'Tuần – Triệt',
}
export const NATURE_LABEL: Record<Nature, string> = { cat: 'Tốt', hung: 'Xấu', binh: 'Tùy trường hợp' }

/* Ba vòng sao. Sao thứ i thuộc nhóm i % 4 (ba sao cách nhau 4 cung là một nhóm tam hợp) */
export const RINGS: Record<RingId, { name: string; basis: string; stars: string[]; meanings?: string[]; groups: { name: string; text: string }[] }> = {
  thaiTue: { name: 'Vòng Thái Tuế', basis: 'An theo Chi năm sinh — yếu tố Địa', stars: ['Thái Tuế', 'Thiếu Dương', 'Tang Môn', 'Thiếu Âm', 'Quan Phù', 'Tử Phù', 'Tuế Phá', 'Long Đức', 'Bạch Hổ', 'Phúc Đức', 'Điếu Khách', 'Trực Phù'],
    groups: [
      { name: 'Chính phái', text: 'Thái Tuế – Quan Phù – Bạch Hổ: chính trực, có lòng tốt, hay gánh vác, thường làm nên việc.' },
      { name: 'Thiên tả', text: 'Thiếu Dương – Tử Phù – Phúc Đức: khôn ngoan hơn người, dễ lấn lướt. Sống đúng đạo thì gặp Tứ Đức, trái đạo thì gặp Thiên Không.' },
      { name: 'Tả phái', text: 'Tang Môn – Tuế Phá – Điếu Khách: hay bất mãn, nghĩ tiêu cực, gặp chuyện không vừa ý.' },
      { name: 'Thiên hữu', text: 'Thiếu Âm – Long Đức – Trực Phù: hiền, hay nhường nhịn, không thích hơn thua, dễ chịu thiệt.' }
    ] },
  truongSinh: { name: 'Vòng Trường Sinh', basis: 'Theo nạp âm cung Mệnh — yếu tố Nhân', stars: ['Trường Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'],
    meanings: ['khôn lớn', 'dậy thì', 'sự nghiệp', 'hãnh diện', 'oanh liệt', 'suy nhược', 'tàn tạ', 'mãn kiếp', 'chôn vùi', 'đứt đoạn', 'tái sinh', 'bồi đắp'],
    groups: [
      { name: 'Sinh – Vượng – Mộ', text: 'Sống đàng hoàng ngay thẳng, lúc mất mộ phần được yên.' },
      { name: 'Dục – Suy – Tuyệt', text: 'Ham sống vội, chạy theo cái lợi trước mắt.' },
      { name: 'Đới – Bệnh – Thai', text: 'Lên cao rồi bệnh, trải qua mọi cảnh ngộ, thịnh suy luân phiên.' },
      { name: 'Quan – Tử – Dưỡng', text: 'Có lúc lên xuống nhưng vẫn giữ uy tín — “giấy rách phải giữ lấy lề”.' }
    ] },
  bacSi: { name: 'Vòng Bác Sĩ (Lộc Tồn)', basis: 'An theo Can năm sinh — yếu tố Thiên', stars: ['Bác Sĩ', 'Lực Sĩ', 'Thanh Long', 'Tiểu Hao', 'Tướng Quân', 'Tấu Thư', 'Phi Liêm', 'Hỷ Thần', 'Bệnh Phù', 'Đại Hao', 'Phục Binh', 'Quan Phủ'],
    meanings: ['thông minh', 'quyền', 'hỷ khí', 'tiền', 'uy vũ', 'phúc', 'khẩu thiệt', 'hỷ sự', 'bệnh tật', 'phá sản', 'phiền', 'phiền'],
    groups: [
      { name: 'Bác Sĩ – Tướng Quân – Bệnh Phù', text: 'Quang minh, nhân hậu, hiên ngang; dù suy vẫn giữ được danh dự.' },
      { name: 'Lực Sĩ – Tấu Thư – Đại Hao', text: 'Có sức hơn người nhưng kiêu căng lạm dụng thì dễ suy sụp.' },
      { name: 'Thanh Long – Phi Liêm – Phục Binh', text: 'Gặp vận may, làm như vũ bão nhưng chỉ nhất thời — hưởng mà không xây thêm thì nguy.' },
      { name: 'Tiểu Hao – Hỷ Thần – Quan Phủ', text: 'Chịu hy sinh lúc đầu thì sau sẽ được đền bù đúng mức.' }
    ] }
}
