/* Các công cụ ở trang "Công cụ". Mỗi mục trỏ tới một sơ đồ (fig) trong src/figures; hình minh họa ở components/tools/tool-art */
import type { IconName } from '@/components/icons'
import type { FigureName } from '@/types/content'

export type ToolGroup = 'sinh' | 'laso' | 'van'
export interface Tool { id: string; group: ToolGroup; fig: FigureName; icon: IconName; title: string; /** Câu hỏi mà công cụ trả lời, viết cho người mới */ ask: string; desc: string }

/* Nhóm theo việc người học muốn làm */
export const TOOL_GROUPS: [ToolGroup, string, string][] = [
  ['sinh', 'Ngày giờ sinh', 'Có đúng ngày giờ thì lá số mới đúng.'],
  ['laso', 'Đọc lá số', 'Lập lá số, rồi xem từng cung, từng sao.'],
  ['van', 'Xem vận hạn', 'Từng chặng 10 năm, từng năm, từng tháng.'],
]

export const TOOLS: Tool[] = [
  { id: 'can-chi', group: 'sinh', fig: 'canChi', icon: 'cycle', title: 'Tra Can Chi – Nạp âm', ask: 'Mình tuổi gì, mệnh gì?', desc: 'Chọn năm sinh dương lịch để biết tuổi Can Chi, bản mệnh nạp âm, âm/dương và bộ tam hợp.' },
  { id: 'doi-gio', group: 'sinh', fig: 'doiGio', icon: 'clockrev', title: 'Đổi giờ sinh trước 1975', ask: 'Sinh trước 1975, có phải đổi giờ?', desc: 'Kiểm tra có cần trừ giờ do Việt Nam từng đổi múi giờ trước 13/06/1975 hay không.' },
  { id: 'canh-gio', group: 'sinh', fig: 'gioClock', icon: 'clock', title: 'Canh giờ & Thân cư', ask: 'Mình sinh vào giờ gì?', desc: 'Đổi giờ đồng hồ sang 12 canh giờ (Tý, Sửu…) và xem Thân cư cung nào.' },
  { id: 'an-sao', group: 'laso', fig: 'anSao', icon: 'stars', title: 'An sao lập lá số', ask: 'Lá số của mình ra sao?', desc: 'Nhập ngày giờ sinh âm lịch để lập lá số đủ 14 chính tinh và các phụ tinh, theo 9 bước an sao.' },
  { id: 'ngu-hanh', group: 'laso', fig: 'relation', icon: 'yinyang', title: 'Quan hệ Ngũ hành', ask: 'Hai hành này hợp hay khắc?', desc: 'Chọn 2 hành để biết sinh nhập, tương hòa, sinh xuất, khắc xuất hay khắc nhập.' },
  { id: '12-cung', group: 'laso', fig: 'cungPlacer', icon: 'grid', title: 'Đặt 12 cung lên lá số', ask: '12 cung nằm ở đâu?', desc: 'Chọn vị trí cung Mệnh và giờ sinh để xem 12 cung và cung Thân nằm ở đâu.' },
  { id: 'tam-phuong', group: 'laso', fig: 'tamPhuong', icon: 'target', title: 'Tam phương tứ chính', ask: 'Cung nào ảnh hưởng cung này?', desc: 'Bấm một cung để thấy cung xung chiếu (80%) và hai cung tam hợp (60%).' },
  { id: 'do-sang', group: 'laso', fig: 'brightLookup', icon: 'sun', title: 'Độ sáng chính tinh', ask: 'Sao này sáng hay tối?', desc: 'Xem 14 chính tinh Miếu – Vượng – Đắc – Bình – Hãm ở từng cung và điểm tương ứng.' },
  { id: 'sao-o-cung', group: 'laso', fig: 'saoOCung', icon: 'star', title: 'Nghĩa của sao ở từng cung', ask: 'Sao này ở cung kia nghĩa là gì?', desc: 'Chọn một sao và một cung để đọc nghĩa đầy đủ theo quyển Chuyên Sâu, kèm vị trí tốt xấu trên lá số.' },
  { id: 'cham-diem', group: 'laso', fig: 'palaceScore', icon: 'calc', title: 'Chấm điểm một cung', ask: 'Cung này được mấy điểm?', desc: 'Tính điểm cung theo chính tinh ở chính cung, xung chiếu và tam hợp.' },
  { id: 'dai-van', group: 'van', fig: 'daiVan', icon: 'timeline', title: 'Chấm điểm đại vận', ask: '10 năm này tốt hay xấu?', desc: 'Tính Thiên Thời – Địa Lợi – Nhân Hòa cho từng đại vận 10 năm.' },
  { id: 'cuc-menh', group: 'laso', fig: 'cucMenh', icon: 'scale', title: 'Cục – Mệnh sinh khắc', ask: 'Mệnh và Cục có hợp nhau?', desc: 'Xem quan hệ ngũ hành giữa Cục và bản mệnh.' },
  { id: 'tieu-han', group: 'van', fig: 'tieuHan', icon: 'calendar', title: 'Tiểu hạn & nguyệt hạn', ask: 'Năm nay rơi vào cung nào?', desc: 'Tìm cung tiểu hạn của một năm và tháng tương ứng ở từng cung.' },
  { id: 'luu-nien-dai-han', group: 'van', fig: 'lnDaiHan', icon: 'steps', title: 'Lưu niên đại hạn', ask: 'Trong 10 năm, từng năm ra sao?', desc: 'Xem cung lưu niên đại hạn của từng năm trong một đại vận.' },
  { id: 'sao-luu', group: 'van', fig: 'saoLuu', icon: 'stars', title: 'Đếm sao lưu xấu', ask: 'Năm nay gặp nhiều sao xấu không?', desc: 'Đếm Tang–Hổ, Khốc–Hư, Kình–Đà theo luật “đủ cặp” để biết mức độ phiền.' },
  { id: 'pham-gio', group: 'sinh', fig: 'phamGio', icon: 'c_tu', title: 'Kiểm tra phạm giờ (trẻ nhỏ)', ask: 'Bé có phạm giờ không?', desc: 'Tra 5 giờ kỵ truyền thống: Kim sà, Quan sát, Tướng quân, Diêm vương, Dạ đề.' },
]
