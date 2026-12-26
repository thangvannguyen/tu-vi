import { saoBlocks } from '@/data/sao-o-cung/blocks'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cung-dien-day-du',
  title: 'Cung Điền Trạch: đủ mọi sao', sub: 'Của để lại, của tự làm, nơi ở', i: 'c_dien', min: 15,
  goals: ['Phân biệt của ông bà để lại với của tự gây dựng.', 'Tra được nghĩa của từng sao ở cung Điền.', 'Biết cách đọc các câu về ma, cháy, trộm.'],
  blocks: [
    { t: 'lead', x: 'Cung Điền trả lời ba câu: có được **thừa hưởng** không, có **tự mua** được không, và **giữ** được không.' },
    { t: 'h', x: 'Nhìn nhanh 14 chính tinh' },
    { t: 'fig', d: 'saoMap', o: { cung: 'dien' }, title: 'Chính tinh nào đẹp ở cung Điền?', cap: 'Bấm một ô để đọc nghĩa của sao ở vị trí đó.' },
    { t: 'cards', cols: 3, items: [
      { t: 'Người trước để lại', i: 'c_dien', tone: 'gold', x: 'Tử Vi, Thiên Phủ, Vũ Khúc.' },
      { t: 'Tự tay làm nên', i: 'hand', tone: 'jade', x: 'Thái Âm sáng, Thiên Đồng, Thiên Cơ, Thất Sát ở Dần Thân.' },
      { t: 'Khó giữ', i: 'alert', tone: 'red', x: 'Phá Quân, Liêm Tham, Không Kiếp hãm, Tuần Triệt.' }
    ] },
    { t: 'note', tone: 'info', title: 'Những câu về ma', x: ['Sách chép nhiều câu về ma quỷ, tinh quái ở cung Điền. Bài ghi lại đủ và đánh dấu **chuyện xưa**.', 'Tác giả viết: chưa kiểm chứng. Điều gì sách cũ nói quá nặng thì phải xem thêm sao cứu giải, đừng tin ngay.'] },
    ...saoBlocks('dien'),
    { t: 'link', href: '#/cong-cu/sao-o-cung', title: 'Tra nghĩa một sao ở từng cung', x: 'Chọn sao, chọn cung, đọc ngay', i: 'star' }
  ],
  remember: ['Tử Phủ Vũ: có của để lại.', 'Đồng Cơ Nguyệt: tự lập dần.', 'Cô Quả ở Điền: bền, khó bán.', 'Tuần Triệt: có nhà muộn.']
}

export default lesson
