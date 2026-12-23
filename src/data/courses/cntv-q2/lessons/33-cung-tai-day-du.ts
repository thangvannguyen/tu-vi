import { saoBlocks } from '@/data/sao-o-cung/blocks'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cung-tai-day-du',
  title: 'Cung Tài Bạch: đủ mọi sao', sub: 'Kiếm thế nào, giữ được không', i: 'c_tai', min: 16,
  goals: ['Xem cung Tài cùng Mệnh, Phúc, Quan, Di, Điền.', 'Tra được nghĩa của từng sao ở cung Tài.', 'Biết mượn chính tinh khi cung trống.'],
  blocks: [
    { t: 'lead', x: 'Cung Tài nói về **tiền**: đến bằng cách nào, nhiều hay ít, có ở lại không.' },
    { t: 'h', x: 'Đừng xem cung Tài một mình' },
    { t: 'compare', cols: [
      { t: 'Các cung khác đẹp, Tài xấu', i: 'check', tone: 'jade', items: ['Mệnh, Thân, Phúc, Quan, Di sáng thì Tài có xấu cũng không đáng lo.'] },
      { t: 'Các cung khác xấu, Tài đẹp', i: 'alert', tone: 'red', items: ['Đừng vội mừng. Có giàu thì e rằng đi kèm tai họa hay yểu.'] }
    ] },
    { t: 'table', head: ['Tài', 'Điền', 'Phúc', 'Kết quả'], rows: [['Tốt', 'Quá dở', '', 'Không tụ được tiền'], ['Xấu', 'Tốt', 'Tốt', 'Cần kiệm mà thành cơ nghiệp'], ['Vượng', 'Hãm', 'Hãm', 'Chỉ sung túc một thời'], ['Tối', 'Tối', 'Sáng', 'Có đấy rồi mất đấy']] },
    { t: 'h', x: 'Nhìn nhanh 14 chính tinh' },
    { t: 'fig', d: 'saoMap', o: { cung: 'tai' }, title: 'Chính tinh nào đẹp ở cung Tài?', cap: 'Bấm một ô để đọc. Ví dụ hàng Thiên Phủ, cột Tỵ: cung Tài đóng ở Tỵ, có Thiên Phủ.' },
    ...saoBlocks('tai'),
    { t: 'h', x: 'Cung trống mượn sao được mấy phần?' },
    { t: 'p', x: 'Cung không có chính tinh thì mượn chính tinh cung xung chiếu, tính khoảng **80%** sức. Có người xét kỹ hơn bằng hành tam hợp của hai cung.' },
    { t: 'table', head: ['Cung trống', 'Cung chiếu', 'So hành', 'Mượn được không?'], rows: [['Thìn (Thân Tý Thìn, Thủy)', 'Tuất (Dần Ngọ Tuất, Hỏa)', 'Cung trống khắc cung chiếu', 'Mượn được, 80%'], ['Mão (Hợi Mão Mùi, Mộc)', 'Dậu (Tỵ Dậu Sửu, Kim)', 'Cung chiếu khắc cung trống', 'Sách nói không. Tác giả: vẫn được nhưng nhẹ hơn 80%']] },
    { t: 'note', tone: 'tip', x: 'Tử Vi không đo chính xác đến thế. Để đơn giản, tác giả **luôn mượn chính tinh cung chiếu** trong mọi trường hợp, không xét khắc nhập hay khắc xuất.' },
    { t: 'link', href: '#/cong-cu/sao-o-cung', title: 'Tra nghĩa một sao ở từng cung', x: 'Chọn sao, chọn cung, đọc ngay', i: 'star' }
  ],
  remember: ['Xem Tài cùng Mệnh, Phúc, Điền.', 'Phủ, Vũ, Nguyệt là sao tiền.', 'Song Lộc: một ở, một chiếu là đẹp.', 'Tuần Triệt: tốt bớt tốt, xấu bớt xấu.']
}

export default lesson
