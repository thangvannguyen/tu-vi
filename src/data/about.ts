/* Nội dung trang "Tử Vi là gì?" */
import type { Block } from '@/types/content'

export const ABOUT: Block[] = [
  { t: 'lead', x: '**Tử Vi Đẩu Số** là một môn huyền học phương Đông dùng giờ, ngày, tháng, năm sinh (âm lịch) và giới tính của một người để lập ra **lá số** — một bảng gồm 12 cung với hơn 100 sao. Từ lá số, người xem đọc ra tính cách, các mặt của cuộc sống và những giai đoạn thuận lợi hay khó khăn.' },
  { t: 'fig', d: 'inputs5', title: 'Từ 5 dữ kiện đến một lá số' },
  { t: 'h', x: 'Tử Vi trả lời được gì?', i: 'target' },
  { t: 'p', x: 'Mỗi cung trên lá số ứng với một mặt của đời sống: bản thân, cha mẹ, phúc đức, nhà cửa, công việc, bạn bè, xã hội, sức khỏe, tiền bạc, con cái, hôn nhân, anh em. Ngoài ra lá số còn cho biết **vận** — đời người chia thành từng chặng 10 năm, mỗi năm, mỗi tháng có lúc thuận, lúc nghịch.' },
  { t: 'fig', d: 'cungGrid', title: '12 cung — 12 mặt của cuộc sống' },
  { t: 'h', x: 'Học Tử Vi để làm gì?', i: 'compass' },
  { t: 'fig', d: 'triThuanChe' },
  { t: 'p', x: 'Biết trước không phải để lo sợ, mà để **chủ động**: chọn nghề hợp với mình, biết lúc nào nên tiến, lúc nào nên giữ, và quan trọng nhất là biết phải tu dưỡng điều gì để cuộc đời tốt hơn.' },
  { t: 'h', x: 'Những điều nên hiểu đúng', i: 'shield' },
  { t: 'cards', cols: 2, items: [
    { i: 'scale', t: 'Lá số chỉ là một nửa câu chuyện', x: 'Phần trời định và phần do con người tự quyết định gần như ngang nhau. Cùng một lá số, mỗi người sống một cuộc đời khác.', tone: 'gold' },
    { i: 'seed', t: 'Gốc rễ là nhân quả', x: 'Lá số đẹp hay xấu là kết quả của những gì đã gieo. Muốn đổi “quả” thì phải gieo “nhân” mới: sống thiện, tích phúc.', tone: 'jade' },
    { i: 'ban', t: 'Không ai bán được vận may', x: 'Không có nghi lễ, bùa chú hay vật phẩm nào “xóa sao”, “đổi cung”. Ai hứa như vậy để lấy tiền là dấu hiệu lừa đảo.', tone: 'red' },
    { i: 'heart', t: 'Dùng để thấu hiểu, không phán xét', x: 'Tử Vi giúp hiểu mình và người khác hơn — không dùng để dán nhãn, đổ lỗi hay hù dọa ai.', tone: 'blue' }
  ] },
  { t: 'h', x: 'Học trên Tử Vi Học Đường thế nào?', i: 'cap' },
  { t: 'steps', items: [
    { t: 'Bắt đầu với khóa Nhập môn', x: 'Khóa “Tử Vi cho người không chuyên” đi từ khái niệm vận mệnh đến cách đọc và chấm điểm lá số.' },
    { t: 'Bấm thử mọi sơ đồ', x: 'Các hình minh họa đều tương tác được: chọn hành, chọn cung, kéo thanh trượt… để tự khám phá.' },
    { t: 'Dùng công cụ và từ điển sao', x: 'Thực hành tra Can Chi, đổi giờ sinh, chấm điểm cung và đại vận; tra nhanh ý nghĩa từng sao.' },
    { t: 'Theo dõi tiến độ', x: 'Học xong bài nào thì đánh dấu bài đó. Tiến độ được lưu ngay trên trình duyệt của bạn.' }
  ] },
  { t: 'link', href: '#/khoa-hoc/tvnkc', i: 'play', title: 'Vào khóa “Tử Vi cho người không chuyên”', x: 'Bắt đầu từ bài 1: khóa này dành cho ai và nên học thế nào.' }
]
