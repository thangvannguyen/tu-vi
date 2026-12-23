import { saoBlocks } from '@/data/sao-o-cung/blocks'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cung-ach-day-du',
  title: 'Cung Tật Ách: đủ mọi sao', sub: 'Chỗ yếu của cơ thể, tai nạn và sao cứu giải', i: 'c_tat', min: 18,
  goals: ['Tra được nghĩa của từng sao ở cung Ách.', 'Thuộc nhóm sao cứu giải.', 'Hiểu vì sao Tuần Triệt ở Ách lại tốt.'],
  blocks: [
    { t: 'lead', x: 'Cung Ách nói về **bệnh** và **tai nạn**. Phải đọc cùng Mệnh, Thân, Phúc: ba cung đó khỏe thì cung Ách xấu cũng nhẹ đi nhiều.' },
    { t: 'h', x: 'Ba điều riêng của cung Ách' },
    { t: 'steps', items: [
      { t: 'Không cần quá sáng', x: 'Tử Vi hay Thái Dương miếu vượng ở đây chưa hẳn là hay.' },
      { t: 'Trống lại là tốt', x: 'Cung vô chính diệu mà không quá xấu thì ổn.' },
      { t: 'Có Tuần Triệt là mừng', x: 'Triệt như cửa đóng, sao dữ bốn phía không vào được. Tuần như cửa khép, vào chậm và ít.' }
    ] },
    { t: 'fig', d: 'doors', title: 'Tuần và Triệt ví như hai cánh cửa' },
    { t: 'h', x: 'Tìm sao cứu giải trước' },
    { t: 'cards', cols: 3, items: [
      { t: 'Hóa Khoa', i: 'shield', tone: 'jade', x: 'Mạnh nhất: gặp nạn có người cứu, gặp bệnh có thầy giỏi.' },
      { t: 'Song Lộc, Bác Sĩ', i: 'heart', tone: 'jade', x: 'Mạnh như Hóa Khoa, trừ khi bị nhiều sát tinh phá.' },
      { t: 'Thiên Giải, Địa Giải, Giải Thần', i: 'checkc', tone: 'jade', x: 'Giải trừ tai ương, bệnh tật.' },
      { t: 'Tử Vi, Thiên Phủ, Thiên Lương sáng', i: 'crown', tone: 'gold', x: 'Phúc tinh, giải được khá nhiều.' },
      { t: 'Tuần, Triệt', i: 'door', tone: 'gold', x: 'Chặn bớt sao dữ.' },
      { t: 'Đế Vượng, Song Hao', i: 'seed', tone: 'gold', x: 'Vượng thì ít bệnh. Hao thì “hao” bớt bệnh.' }
    ] },
    { t: 'note', tone: 'warn', title: 'Dùng để phòng, không để chẩn đoán', x: 'Các dòng dưới ghi đủ như sách, kể cả điều nặng. Thấy cơ thể có dấu hiệu lạ thì đi khám, đừng dựa vào sao.' },
    ...saoBlocks('ach'),
    { t: 'link', href: '#/cong-cu/sao-o-cung', title: 'Tra nghĩa một sao ở từng cung', x: 'Chọn sao, chọn cung, đọc ngay', i: 'star' }
  ],
  remember: ['Xem Ách cùng Mệnh, Thân, Phúc.', 'Hóa Khoa cứu giải mạnh nhất.', 'Tuần Triệt ở Ách là tốt.', 'Nhật Nguyệt: mắt. Tướng, Khôi: đầu mặt.']
}

export default lesson
