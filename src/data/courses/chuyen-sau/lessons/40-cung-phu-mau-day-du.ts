import { saoBlocks } from '@/data/sao-o-cung/blocks'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cung-phu-mau-day-du',
  title: 'Cung Phụ Mẫu: đủ mọi sao', sub: 'Cha mẹ và mối dây với mình', i: 'c_phumau', min: 15,
  goals: ['Xem Nhật Nguyệt trước khi xem sao khác.', 'Tra được nghĩa của từng sao ở cung Phụ Mẫu.'],
  blocks: [
    { t: 'lead', x: 'Cung này nói về cha mẹ **thọ hay yểu, giàu hay nghèo**, cha mẹ có **hợp nhau** không, và có **hợp mình** không.' },
    { t: 'h', x: 'Việc đầu tiên: tìm Nhật và Nguyệt' },
    { t: 'p', x: 'Thái Dương là **cha**, Thái Âm là **mẹ**. Xem hai sao này trong tam phương tứ chính của cung Phụ Mẫu.' },
    { t: 'table', head: ['Vị trí', 'Không có Tuần Triệt', 'Có Tuần Triệt'], rows: [
      ['Nhật ở Dần đến Ngọ, Nguyệt ở Thân đến Tý (sáng)', 'Tốt', 'Thành xấu'],
      ['Nhật ở Dậu đến Tý, Nguyệt ở Dần đến Ngọ (tối)', 'Xấu', 'Không xấu nữa']
    ] },
    { t: 'h3', x: 'Sách đoán cha hay mẹ mất trước' },
    { t: 'table', head: ['Nhật Nguyệt', 'Sinh ban ngày', 'Sinh ban đêm'], rows: [
      ['Nhật sáng, Nguyệt tối', 'Mẹ trước', 'Mẹ trước'],
      ['Nhật tối, Nguyệt sáng', 'Cha trước', 'Cha trước'],
      ['Cùng sáng hay cùng tối', 'Cha trước', 'Mẹ trước'],
      ['Cùng cung ở Sửu Mùi', 'Mẹ trước. Có Tuần Triệt thì ngược lại', 'Cha trước. Có Tuần Triệt thì ngược lại']
    ] },
    { t: 'note', tone: 'info', x: 'Tam phương tứ chính cung Phụ Mẫu không có Nhật Nguyệt thì không đoán được theo cách này.' },
    { t: 'h', x: 'Nhìn nhanh 14 chính tinh' },
    { t: 'fig', d: 'saoMap', o: { cung: 'phu' }, title: 'Chính tinh nào đẹp ở cung Phụ Mẫu?', cap: 'Bấm một ô để đọc nghĩa của sao ở vị trí đó.' },
    { t: 'note', tone: 'tip', title: 'Hiểu chữ cũ', x: '**Khắc** là không hợp, có khi là mất sớm. **Làm con nuôi họ khác** ngày nay có thể hiểu là ở với ông bà, đi học xa sớm, hay nhận cha mẹ đỡ đầu.' },
    ...saoBlocks('phu'),
    { t: 'link', href: '#/cong-cu/sao-o-cung', title: 'Tra nghĩa một sao ở từng cung', x: 'Chọn sao, chọn cung, đọc ngay', i: 'star' }
  ],
  remember: ['Nhật là cha, Nguyệt là mẹ.', 'Thiên Phủ: cha mẹ có của.', 'Thiên Tướng, Thiên Lương: cha mẹ thọ.', 'Tuần Triệt ở đây: đi xa mà thành danh.']
}

export default lesson
