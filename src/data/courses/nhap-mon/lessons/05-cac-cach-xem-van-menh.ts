import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cac-cach-xem-van-menh',
  title: 'Những cách xem vận mệnh', sub: 'Ngũ thuật phương Đông và các môn phương Tây', i: 'compass', min: 5,
  goals: ['Biết Tử Vi thuộc nhóm “Mệnh” trong Ngũ thuật.', 'Phân biệt Tử Vi với Tứ Trụ (Bát Tự), cung Hoàng đạo, Thần số học.', 'Hiểu vì sao dữ kiện đầu vào càng chi tiết thì càng xem được nhiều.'],
  blocks: [
    { t: 'lead', x: 'Có rất nhiều môn tìm hiểu vận mệnh. Biết vị trí của Tử Vi giữa các môn ấy giúp ta hiểu nó mạnh ở đâu và giới hạn ở đâu.' },
    { t: 'h', x: 'Ngũ thuật phương Đông', i: 'layers' },
    { t: 'cards', cols: 3, items: [
      { i: 'lotus', t: 'Sơn', x: 'Tu dưỡng thân tâm: thiền, khí công, dưỡng sinh.' },
      { i: 'c_tat', t: 'Y', x: 'Y thuật: chẩn đoán và chữa bệnh.' },
      { i: 'star', t: 'Mệnh', x: 'Xem số mệnh qua thời điểm sinh — **Tử Vi thuộc nhóm này**.', tone: 'gold' },
      { i: 'eye', t: 'Tướng', x: 'Xem tướng người, tướng nhà đất (phong thủy).' },
      { i: 'quiz', t: 'Bốc', x: 'Bói toán, dự đoán một sự việc cụ thể.' }
    ] },
    { t: 'h', x: 'Các môn thuộc nhóm “Mệnh”', i: 'star' },
    { t: 'ul', items: [
      '**Tử Vi Đẩu Số** (gọi tắt là Tử Vi) — phổ biến nhất, người xưa gọi là “đệ nhất thần số”.',
      '**Tứ Trụ** = **Bát Tự** = **Tử Bình**: 4 “cột” giờ – ngày – tháng – năm, mỗi cột 2 chữ Can Chi nên có 8 chữ. Ví dụ: giờ Ất Mão, ngày Nhâm Thìn, tháng Giáp Thìn, năm Canh Thân. Tên Tử Bình lấy theo người được xem là sáng lập.',
      'Ít phổ biến hơn: Bát Tự Hà Lạc, Thiết Bản Thần Số, Kinh Dịch Mệnh Thuật.'
    ] },
    { t: 'h', x: 'So với các môn phương Tây', i: 'target' },
    { t: 'table', head: ['Môn', 'Dữ kiện đầu vào', 'Một “kết quả” dùng chung cho'], rows: [
      ['Tử Vi Đẩu Số', 'Giờ (canh giờ), ngày, tháng, năm âm lịch, giới tính', 'Khoảng **120 phút** sinh'],
      ['Cung Hoàng đạo (Horoscope)', 'Ngày tháng sinh', 'Khoảng **30 ngày** sinh'],
      ['Thần số học (Numerology, do Pythagoras khởi xướng)', 'Các con số từ ngày sinh, tên', 'Rất nhiều người cùng một con số']
    ], cap: 'Dữ kiện càng chi tiết, lá số càng “riêng” cho từng người' },
    { t: 'p', x: 'Vì vậy cung Hoàng đạo có thể mô tả tính cách khá đúng, nhưng khó nói được tương lai cả đời và từng mặt đời sống như 12 cung của Tử Vi.' },
    { t: 'note', tone: 'quote', title: 'Ý kiến riêng của tác giả', x: 'Tác giả nghiên cứu chính về Tử Vi, chỉ biết nguyên lý của Tứ Trụ và chưa tìm hiểu các môn Mệnh còn lại. Tử Vi phương Tây được đánh giá là nói tính cách khá đúng; Thần số học thì không được đánh giá cao. “Chín người mười ý”, bạn có thể nghĩ khác.' },
    { t: 'note', tone: 'info', x: 'Khóa học này theo **Tử Vi phương Đông, phái Nam**, và dùng thêm cách chấm đại vận *Thiên Thời – Địa Lợi – Nhân Hòa* của cụ Thiên Lương (học ở Phần III).' }
  ],
  remember: ['Ngũ thuật: Sơn – Y – Mệnh – Tướng – Bốc. Tử Vi thuộc nhóm Mệnh.', 'Tứ Trụ = Bát Tự = Tử Bình: 4 cột × 2 chữ = 8 chữ.', 'Tử Vi dùng canh giờ (120 phút) nên chi tiết hơn cung Hoàng đạo (khoảng 30 ngày).']
}

export default lesson
