import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tu-vi-la-gi-cac-phai',
  title: 'Tử Vi Đẩu Số là gì? Có những phái nào?', sub: '5 dữ kiện lập lá số và các trường phái', i: 'grid', min: 6,
  goals: ['Biết 5 dữ kiện bắt buộc để lập một lá số.', 'Phân biệt sơ lược các phái: Nam – Bắc, Tam hợp – Tứ Hóa, Thiên Lương.'],
  blocks: [
    { t: 'lead', x: '**Tử Vi Đẩu Số** là môn xem số mệnh cả đời dựa trên 5 dữ kiện lúc chào đời. Từ 5 dữ kiện ấy ta “an sao” (sắp xếp các sao) thành một [[lá số]].' },
    { t: 'fig', d: 'inputs5', title: '5 dữ kiện đầu vào' },
    { t: 'kv', items: [
      ['Giới tính', 'Giới tính sinh học lúc ra đời. Việc thay đổi giới tính về sau (tâm lý hay phẫu thuật) không làm đổi lá số.'],
      ['Giờ sinh', 'Tính theo [[canh giờ]] (mỗi canh 120 phút, mốc là giờ lẻ: 1–3h, 3–5h…).'],
      ['Ngày, tháng, năm', 'Tính theo **âm lịch**. Các phần mềm an sao cho phép nhập dương lịch rồi tự đổi.']
    ] },
    { t: 'h', x: 'Lá số trông như thế nào?', i: 'stars' },
    { t: 'fig', d: 'anSao', o: { year: 2008, month: 7, day: 8, gio: 5, sex: 'nam', fixed: true }, title: 'Lá số mẫu của khóa học', cap: 'Nam, sinh 10h30 ngày 08/08/2008 dương lịch, tức giờ Tỵ ngày 8 tháng 7 năm Mậu Tý. Bấm vào từng ô để xem đủ sao.', wide: true },
    { t: 'note', tone: 'info', x: 'Nhìn mà chưa hiểu gì cũng không sao. Lúc này bạn chưa cần hiểu chi tiết lá số. [Bài #](#/hoc/nhap-mon/doc-hieu-la-so) sẽ giải thích từng phần trên lá số.' },
    { t: 'h', x: 'Các “phái” Tử Vi — nói gọn', i: 'users' },
    { t: 'compare', cols: [
      { t: 'Phái Nam · Tam hợp phái', i: 'stars', tone: 'gold', items: ['Chú trọng **nhiều sao** (trên dưới 100 sao).', 'Xét các sao trong thế tam hợp, xung chiếu.', '**Khóa học theo phái này.**'] },
      { t: 'Phái Bắc · Tứ Hóa phái', i: 'cycle', tone: 'blue', items: ['Chú trọng **14 chính tinh** và vài phụ tinh quan trọng.', 'Đặc biệt coi trọng **Tứ Hóa** và “phi tinh” (sao bay đến cung khác theo từng năm).'] }
    ] },
    { t: 'ul', items: [
      '**Nam phái, Bắc phái** đều từ Trung Quốc, chia theo các tỉnh phía nam và phía bắc.', '**Việt Nam và Trung Quốc, Hồng Kông, Đài Loan**: khác nhau đôi chút về số sao, tên sao, cách an, không nhiều.',
      '**Thiên Lương phái**: theo các phát kiến của cụ Thiên Lương — nổi bật là cách xét đại vận theo **Thiên Thời – Địa Lợi – Nhân Hòa**, tác giả áp vào mọi lá số đã xem và thấy tỷ lệ đúng rất cao. Sẽ học ở [bài #](#/hoc/nhap-mon/dai-van-10-nam).'
    ] }
  ],
  remember: ['5 dữ kiện: giờ, ngày, tháng, năm (âm lịch) và giới tính sinh học.', 'Phái Nam (Tam hợp) xét nhiều sao; phái Bắc (Tứ Hóa) xét ít sao, chú trọng Tứ Hóa.', 'Khóa học theo phái Nam, kết hợp cách chấm đại vận của cụ Thiên Lương.']
}

export default lesson
