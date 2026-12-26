import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'nam-muc-sinh-khac',
  title: 'Năm mức sinh khắc, Can Chi và tam hợp', sub: 'Bảng nền phải thuộc trước khi đọc sao', i: 'cycle', min: 11,
  goals: ['Xếp được 5 quan hệ ngũ hành từ tốt nhất đến xấu nhất.', 'Suy ra hành và âm dương của mọi Can, mọi Chi.', 'Biết hành của 4 bộ tam hợp.'],
  blocks: [
    { t: 'lead', x: 'Ở khóa nhập môn bạn đã biết ngũ hành sinh khắc. Bài này biến kiến thức đó thành công cụ: gặp bất kỳ hai hành nào cũng nói được ngay ai lợi, ai thiệt và **thiệt đến mức nào**.' },
    { t: 'p', x: 'Mẹo nhớ: đọc thuộc **Kim – Thủy – Mộc – Hỏa – Thổ**. Đứng cạnh nhau thì cái trước *sinh* cái sau; cách một thì cái trước *khắc* cái sau.' },
    { t: 'fig', d: 'nguHanh', title: 'Vòng sinh khắc', cap: 'Bấm một hành để xem nó sinh gì, khắc gì.' },

    { t: 'h', x: 'Năm mức từ tốt đến xấu', i: 'scale' },
    { t: 'fig', d: 'ladder5', title: 'Thang 5 mức', cap: 'Lấy “ta” làm gốc rồi mới xét hành kia.' },
    { t: 'table', head: ['Ta là', 'Sinh nhập (tốt nhất)', 'Tương hòa', 'Sinh xuất (hơi xấu)', 'Khắc xuất (xấu nhì)', 'Khắc nhập (xấu nhất)'], rows: [
      ['Kim', 'Thổ', 'Kim', 'Thủy', 'Mộc', 'Hỏa'],
      ['Thủy', 'Kim', 'Thủy', 'Mộc', 'Hỏa', 'Thổ'],
      ['Mộc', 'Thủy', 'Mộc', 'Hỏa', 'Thổ', 'Kim'],
      ['Hỏa', 'Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'],
      ['Thổ', 'Hỏa', 'Thổ', 'Kim', 'Thủy', 'Mộc']
    ], cap: 'Đọc theo hàng: hành của ta ở cột đầu, hành gặp phải ở các cột sau.' },
    { t: 'kv', items: [
      ['Sinh nhập', 'Như được mẹ chăm: ta khỏe, ta có lợi.'],
      ['Tương hòa', 'Cùng hành với ta: hòa hợp.'],
      ['Sinh xuất', 'Ta phải nuôi người: tốn sức, làm nhiều hưởng ít.'],
      ['Khắc xuất', 'Ta khắc người: ta khó chịu, bực bội, nhưng không bị trói tay.'],
      ['Khắc nhập', 'Người khắc ta: bị đè, bị trói, hết đường xoay.']
    ] },
    { t: 'fig', d: 'relation', o: { a: 'thuy', b: 'kim', labelA: 'Ta', labelB: 'Hành kia' }, title: 'Thử với hai hành bất kỳ' },

    { t: 'h', x: 'Hành và âm dương của 10 Can', i: 'grid' },
    { t: 'p', x: 'Mười Can đi **từng cặp**, bắt đầu từ Mộc rồi theo vòng sinh. Số thứ tự lẻ là dương, chẵn là âm.' },
    { t: 'table', head: ['Cặp Can', 'Hành', 'Dương', 'Âm'], rows: [
      ['Giáp – Ất', 'Mộc', 'Giáp (1)', 'Ất (2)'],
      ['Bính – Đinh', 'Hỏa', 'Bính (3)', 'Đinh (4)'],
      ['Mậu – Kỷ', 'Thổ', 'Mậu (5)', 'Kỷ (6)'],
      ['Canh – Tân', 'Kim', 'Canh (7)', 'Tân (8)'],
      ['Nhâm – Quý', 'Thủy', 'Nhâm (9)', 'Quý (10)']
    ] },

    { t: 'h', x: 'Hành và âm dương của 12 Chi', i: 'grid' },
    { t: 'p', x: 'Mười hai Chi nằm cố định trên lá số, nên nhớ bằng vị trí nhanh hơn học vẹt: **Thìn, Tuất, Sửu, Mùi là Thổ**. Còn lại, từ góc trên bên phải (Thân) đi thuận chiều kim đồng hồ, cứ hai ô một hành: Kim → Thủy → Mộc → Hỏa.' },
    { t: 'fig', d: 'chiWheel', o: { mode: 'hanh' }, title: '12 Chi theo hành', cap: 'Đổi chế độ để xem âm dương, tam hợp và xung.' },
    { t: 'cards', cols: 3, items: [
      { t: 'Tứ Mã (Tứ Sinh)', x: 'Dần, Thân, Tỵ, Hợi: bốn góc lá số.', i: 'compass', tone: 'gold' },
      { t: 'Tứ Mộ', x: 'Thìn, Tuất, Sửu, Mùi: bốn ô Thổ.', i: 'tho', tone: 'blue' },
      { t: 'Tứ Bại', x: 'Tý, Ngọ, Mão, Dậu: bốn hướng chính Bắc, Nam, Đông, Tây.', i: 'star', tone: 'red' }
    ] },

    { t: 'h', x: 'Bốn bộ tam hợp', i: 'layers' },
    { t: 'p', x: 'Hành của một bộ tam hợp là hành của **Chi đứng giữa**. Không có bộ nào mang hành Thổ.' },
    { t: 'table', head: ['Tam hợp', 'Chi giữa', 'Hành'], rows: [['Hợi – Mão – Mùi', 'Mão', 'Mộc'], ['Thân – Tý – Thìn', 'Tý', 'Thủy'], ['Dần – Ngọ – Tuất', 'Ngọ', 'Hỏa'], ['Tỵ – Dậu – Sửu', 'Dậu', 'Kim']] },
    { t: 'example', i: 'target', title: 'Dùng ngay', x: 'Tuổi Mùi thuộc tam hợp Hợi Mão Mùi nên hành tam hợp là Mộc, dù riêng chữ Mùi là Thổ. Khi xét tuổi với đại vận, ta dùng hành tam hợp này, xem [bài #](#/hoc/can-ban/dai-han).' }
  ],
  remember: ['Thứ tự hành: Kim, Thủy, Mộc, Hỏa, Thổ. Liền nhau thì sinh, cách một thì khắc.', 'Tốt đến xấu: sinh nhập, tương hòa, sinh xuất, khắc xuất, khắc nhập.', 'Can đi từng cặp từ Mộc; lẻ dương, chẵn âm.', 'Hành tam hợp là hành của Chi giữa.']
}

export default lesson
