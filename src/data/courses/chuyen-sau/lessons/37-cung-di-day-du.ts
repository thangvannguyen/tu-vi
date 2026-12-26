import { saoBlocks } from '@/data/sao-o-cung/blocks'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cung-di-day-du',
  title: 'Cung Thiên Di: đủ mọi sao', sub: 'Ra ngoài gặp gì, có nên đi xa', i: 'c_di', min: 13,
  goals: ['Tra được nghĩa của từng sao ở cung Di.', 'Biết khi nào xa nhà lợi hơn ở nhà.', 'Nhận ra bộ sao phải cẩn thận khi đi lại.'],
  blocks: [
    { t: 'lead', x: 'Cung Di là **bên ngoài cửa nhà**: người mình gặp, đường mình đi, tiếng nói của mình có ai nghe không.' },
    { t: 'compare', cols: [
      { t: 'Càng đi càng lợi', i: 'compass', tone: 'jade', items: ['Tử Vi ở Ngọ, Tử Phủ', 'Vũ Khúc ở Thìn Tuất', 'Cơ Lương, Đồng Lương', 'Lộc Mã', 'Nhật Nguyệt cùng cung'] },
      { t: 'Ra ngoài phải cẩn thận', i: 'alert', tone: 'red', items: ['Thất Sát ở Thìn Tuất', 'Liêm Sát, Liêm Tham, Tử Tham', 'Không Kiếp, Phục Binh', 'Thiên Hình, Lưu Hà, Kiếp Sát', 'Thiên Mã gặp Tuần Triệt'] }
    ] },
    { t: 'h', x: 'Nhìn nhanh 14 chính tinh' },
    { t: 'fig', d: 'saoMap', o: { cung: 'di' }, title: 'Chính tinh nào đẹp ở cung Di?', cap: 'Bấm một ô để đọc nghĩa của sao ở vị trí đó.' },
    ...saoBlocks('di'),
    { t: 'note', tone: 'info', x: '“Chết xa nhà” được sách nhắc rất nhiều. Thời xưa đó là điều đáng sợ vì không ai lo hương khói. Ngày nay nhiều người sống và mất ở nơi khác quê là chuyện thường.' },
    { t: 'link', href: '#/cong-cu/sao-o-cung', title: 'Tra nghĩa một sao ở từng cung', x: 'Chọn sao, chọn cung, đọc ngay', i: 'star' }
  ],
  remember: ['Di sáng: đi xa lợi hơn ở nhà.', 'Khôi Việt, Xương Khúc: gặp quý nhân.', 'Không Kiếp, Phục Binh: đề phòng bị lừa.', 'Thiên Mã rất kỵ Tuần Triệt.']
}

export default lesson
