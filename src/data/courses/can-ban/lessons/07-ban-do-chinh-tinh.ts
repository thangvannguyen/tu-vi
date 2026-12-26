import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'ban-do-chinh-tinh',
  title: '14 chính tinh trên một trang', sub: 'Chủ về gì, sáng ở đâu, hãm thì sao', i: 'stars', min: 12,
  goals: ['Nói được mỗi chính tinh chủ về điều gì.', 'Tra và nhớ được vị trí sáng, hãm.', 'Biết sao nào hãm thì chỉ kém tốt, sao nào hãm thì xấu.'],
  blocks: [
    { t: 'lead', x: 'Đây là bài nên học thuộc nhất của cả khóa. Các bài sau đi sâu từng cặp sao, nhưng khi luận giải, thứ hiện ra trong đầu bạn trước tiên phải là bảng này.' },
    { t: 'p', x: 'Mẹo thuộc 14 sao: chỉ cần nhớ 4 cụm **Tử Phủ Vũ Tướng**, **Cơ Nguyệt Đồng Lương**, **Sát Phá Liêm Tham**, **Cự Nhật**.' },
    { t: 'table', head: ['Sao', 'Hành', 'Chủ về', 'Khi hãm'], rows: [
      ['**Tử Vi**', 'Thổ', 'Vua. Quan lộc, giải ách, phúc thọ.', 'Không có hãm; bình hòa thì kém tốt.'],
      ['**Thiên Phủ**', 'Thổ', 'Kho tiền. Tài, điền, quan.', 'Không có hãm; rất kỵ Tuần, Triệt, Không, Kiếp.'],
      ['**Vũ Khúc**', 'Kim', 'Tiền bạc; cũng là sao cô độc.', 'Kém tốt.'],
      ['**Thiên Tướng**', 'Thủy', 'Quan lộc, khí tiết, quyền.', 'Kém tốt, có thể hơi xấu; kỵ Triệt và Thiên Hình.'],
      ['**Thiên Cơ**', 'Mộc', 'Trí tuệ, tính toán, khéo tay.', 'Kém tốt.'],
      ['**Thái Âm**', 'Thủy', 'Tiền, nhà đất; mắt, thần kinh.', 'Kém tốt.'],
      ['**Thiên Đồng**', 'Thủy', 'Phúc, thọ; hay thay đổi.', 'Kém tốt.'],
      ['**Thiên Lương**', 'Mộc / Thổ', 'Thọ, nhân hậu, giải ách.', 'Vẫn còn tốt.'],
      ['**Thất Sát**', 'Kim', 'Tướng cầm kiếm: quyền, dũng.', 'Xấu.'],
      ['**Phá Quân**', 'Thủy', 'Hao tán, đột phá, bất thường.', 'Rất xấu.'],
      ['**Liêm Trinh**', 'Hỏa', 'Ngay thẳng, cứng cỏi; cũng là tù tinh.', 'Xấu.'],
      ['**Tham Lang**', 'Thủy', 'Ham muốn, đào hoa, họa phúc.', 'Xấu.'],
      ['**Cự Môn**', 'Thủy', 'Cái miệng: tài ăn nói và thị phi.', 'Xấu.'],
      ['**Thái Dương**', 'Hỏa', 'Quan lộc, danh, chính trực; mắt, thần kinh.', 'Kém tốt.']
    ], cap: '“Khi hãm” là nhận định cho riêng ngôi sao, chưa tính các sao khác cứu giải.' },
    { t: 'note', tone: 'key', title: 'Chia đôi cho dễ nhớ', x: 'Hãm mà **xấu thật**: Sát, Phá, Liêm, Tham, Cự (hung tinh, ám tinh). Chín sao còn lại hãm thì chủ yếu là **kém tốt**.' },
    { t: 'note', tone: 'info', x: 'Hành của Thiên Lương, Thất Sát và Tham Lang không thống nhất giữa các sách; chính tác giả cũng ghi là không chắc hoàn toàn. Từ điển sao trên trang dùng một cách ghi duy nhất cho gọn.' },

    { t: 'h', x: 'Sáng ở đâu, tối ở đâu', i: 'sun' },
    { t: 'table', head: ['Sao', 'Miếu', 'Vượng', 'Đắc', 'Hãm (hoặc bình hòa)'], rows: [
      ['Tử Vi', 'Tỵ Ngọ Dần Thân', 'Thìn Tuất', 'Sửu Mùi', 'Bình hòa: Hợi Tý Mão Dậu'],
      ['Thiên Phủ', 'Dần Thân Tý Ngọ', 'Thìn Tuất', 'Tỵ Hợi Mùi', 'Bình hòa: Mão Dậu Sửu'],
      ['Vũ Khúc', 'Thìn Tuất Sửu Mùi', 'Dần Thân Tý Ngọ', 'Mão Dậu', 'Tỵ Hợi'],
      ['Thiên Tướng', 'Dần Thân', 'Thìn Tuất Tý Ngọ', 'Sửu Mùi Tỵ Hợi', 'Mão Dậu'],
      ['Thiên Cơ', 'Thìn Tuất Mão Dậu', 'Tỵ Thân', 'Tý Ngọ Sửu Mùi', 'Dần Hợi'],
      ['Thái Âm', 'Dậu Tuất Hợi', 'Thân Tý', 'Sửu Mùi', 'Dần Mão Thìn Tỵ Ngọ'],
      ['Thiên Đồng', 'Dần Thân', 'Tý', 'Mão Tỵ Hợi', 'Thìn Tuất Sửu Mùi Ngọ Dậu'],
      ['Thiên Lương', 'Ngọ Thìn Tuất', 'Tý Mão Dần Thân', 'Sửu Mùi', 'Dậu Tỵ Hợi'],
      ['Thất Sát', 'Dần Thân Tý Ngọ', 'Tỵ Hợi', 'Sửu Mùi', 'Mão Dậu Thìn Tuất'],
      ['Phá Quân', 'Tý Ngọ', 'Sửu Mùi', 'Thìn Tuất', 'Mão Dậu Dần Thân Tỵ Hợi'],
      ['Liêm Trinh', 'Thìn Tuất', 'Tý Ngọ Dần Thân', 'Sửu Mùi', 'Tỵ Hợi Mão Dậu'],
      ['Tham Lang', 'Sửu Mùi', 'Thìn Tuất', 'Dần Thân', 'Tỵ Hợi Tý Ngọ Mão Dậu'],
      ['Cự Môn', 'Mão Dậu', 'Tý Ngọ Dần', 'Thân Hợi', 'Thìn Tuất Sửu Mùi Tỵ'],
      ['Thái Dương', 'Tỵ Ngọ', 'Dần Mão Thìn', 'Sửu Mùi', 'Thân Dậu Tuất Hợi Tý']
    ] },
    { t: 'fig', d: 'brightLookup', title: 'Tra độ sáng nhanh', cap: 'Chọn sao để thấy cả 12 vị trí trên lá số.' },
    { t: 'h', x: 'Gặp Tuần, Triệt thì tính lại', i: 'shield' },
    { t: 'p', x: 'Tuần, Triệt kéo độ sáng về giữa: miếu, vượng tụt xuống khoảng đắc hoặc bình hòa; hãm được nâng lên bình hòa. Vì thế với Sát, Phá, Tham hãm, gặp Tuần Triệt lại là tin tốt.' },
    { t: 'link', href: '#/tra-cuu', i: 'dict', title: 'Từ điển sao', x: 'Mở khi cần tính chất chi tiết của từng sao.' }
  ],
  remember: ['Bốn cụm: Tử Phủ Vũ Tướng, Cơ Nguyệt Đồng Lương, Sát Phá Liêm Tham, Cự Nhật.', 'Tử Vi, Thiên Phủ không có hãm.', 'Hãm mà xấu thật: Sát, Phá, Liêm, Tham, Cự.', 'Tuần Triệt kéo độ sáng về giữa.']
}

export default lesson
