import { saoBlocks } from '@/data/sao-o-cung/blocks'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cung-bao-day-du',
  title: 'Cung Huynh Đệ: đủ mọi sao', sub: 'Anh chị em đông ít, hòa hay xa', i: 'c_bao', min: 14,
  goals: ['Đoán anh em trai hay chị em gái nhiều hơn.', 'Tra được nghĩa của từng sao ở cung Bào.', 'Đọc các con số cho hợp thời nay.'],
  blocks: [
    { t: 'lead', x: 'Cung Huynh Đệ, sách hay gọi là **cung Bào**, nói về anh chị em: đông hay ít, khá hay kém, hòa thuận hay xa cách.' },
    { t: 'h', x: 'Ba quy tắc chung' },
    { t: 'table', head: ['Xem gì', 'Đoán'], rows: [
      ['Nam đẩu (Phủ, Tướng, Lương, Sát, Đồng, Nhật, Cơ)', 'Anh em trai nhiều hơn'],
      ['Bắc đẩu', 'Chị em gái nhiều hơn'],
      ['Một Nam đẩu, một Bắc đẩu', 'Dương cung thì trai nhiều'],
      ['Tử Vi một mình hay cùng Nam đẩu', 'Trai nhiều hơn'],
      ['Mình là con thứ, cung Bào ở dương cung', 'Có anh trai'],
      ['Mình là con thứ, cung Bào ở âm cung', 'Có chị gái'],
      ['Cung trống', 'Mượn chính tinh cung đối']
    ] },
    { t: 'h', x: 'Anh chị em dị bào' },
    { t: 'p', x: '**Dị bào** là không chung cả cha lẫn mẹ: cùng cha khác mẹ, hoặc cùng mẹ khác cha.' },
    { t: 'ul', items: ['Thiên Tướng và Tuyệt', 'Thái Âm và Thiên Phúc', 'Cự Môn và Thiên Đồng cùng cung', 'Cơ Nguyệt Đồng Lương', 'Phục Binh và Tướng Quân', 'Thai và Đế Vượng'] },
    { t: 'p', x: 'Cung Bào ở dương cung thì cùng cha khác mẹ. Ở âm cung thì cùng mẹ khác cha.' },
    { t: 'note', tone: 'warn', x: 'Chuyện này tế nhị. Đoán đúng hay sai đều dễ gây xào xáo trong nhà người ta. Tác giả nhắc phải lưu ý.' },
    { t: 'h', x: 'Nhìn nhanh 14 chính tinh' },
    { t: 'fig', d: 'saoMap', o: { cung: 'bao' }, title: 'Chính tinh nào đẹp ở cung Bào?', cap: 'Bấm một ô để đọc nghĩa của sao ở vị trí đó.' },
    ...saoBlocks('bao'),
    { t: 'link', href: '#/cong-cu/sao-o-cung', title: 'Tra nghĩa một sao ở từng cung', x: 'Chọn sao, chọn cung, đọc ngay', i: 'star' }
  ],
  remember: ['Nam đẩu: anh em trai. Bắc đẩu: chị em gái.', 'Con số trong sách: đọc là đông hay ít.', 'Tuần Triệt: anh chị lớn vất vả, xa nhau.', 'Chuyện dị bào: đừng tùy tiện nói.']
}

export default lesson
