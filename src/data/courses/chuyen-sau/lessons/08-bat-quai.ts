import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'bat-quai',
  title: 'Bát quái trên lá số', sub: 'Tám quái, ba tính chất, 12 cung', i: 'yinyang', min: 9,
  goals: ['Đọc được ba vạch của một quái.', 'Đặt tám quái vào 12 cung.', 'Biết chính tinh nào thuộc quái nào.'],
  blocks: [
    { t: 'lead', x: 'Âm dương hiện ra thành tám quái, cũng như ngũ hành hiện ra thành Kim, Thủy, Mộc, Hỏa, Thổ. Ở mức của khóa này, bát quái chỉ là phần **tham khảo**, chưa cần đi sâu.' },
    { t: 'fig', d: 'batQuai', title: 'Bấm từng quái để xem' },
    { t: 'p', x: 'Mỗi quái có ba vạch, đếm **từ dưới lên**. Vạch liền là hào dương, vạch đứt là hào âm. Thứ tự Càn, Khảm, Cấn, Chấn, Tốn, Ly, Khôn, Đoài đi theo chiều kim đồng hồ, gọi là Hậu Thiên Bát Quái. Còn Tiên Thiên Bát Quái đi theo thứ tự Càn, Đoài, Ly, Chấn, Tốn, Khảm, Cấn, Khôn, bạn chỉ cần biết tên.' },
    { t: 'h', x: 'Ba tính chất của một quái', i: 'eye' },
    { t: 'table', head: ['Tính chất', 'Nhìn vào', 'Dương', 'Âm'], rows: [
      ['Căn tính', 'Vạch dưới cùng', 'Động: Càn, Chấn, Ly, Đoài', 'Tĩnh: Khôn, Tốn, Khảm, Cấn'],
      ['Bản tính', 'Loại vạch có số lẻ', 'Nam: Càn, Chấn, Khảm, Cấn', 'Nữ: Khôn, Tốn, Ly, Đoài'],
      ['Năng tính', 'Trên dưới có đối xứng không', 'Trung (đối xứng): Càn, Khôn, Khảm, Ly', 'Ngoại: Chấn, Tốn, Cấn, Đoài']
    ] },
    { t: 'example', i: 'thuy', title: 'Đọc quái Khảm', x: ['Vạch dưới cùng đứt: tĩnh.', 'Một vạch dương, hai vạch âm. Loại có số lẻ là dương: nam.', 'Trên dưới giống nhau: trung.', 'Khảm là nam, trung, tĩnh.'] },
    { t: 'h', x: 'Đặt tám quái vào 12 cung', i: 'grid' },
    { t: 'steps', items: [
      { t: 'Để riêng bốn cung góc', x: 'Dần, Thân, Tỵ, Hợi xét sau.' },
      { t: 'Bắt đầu từ Tý là Khảm', x: 'Đi thuận: Sửu Cấn, Mão Chấn, Thìn Tốn, Ngọ Ly, Mùi Khôn, Dậu Đoài, Tuất Càn.' },
      { t: 'Cung góc lai hai bên', x: 'Hợi nằm giữa Tuất và Tý nên vừa Càn vừa Khảm. Dần vừa Cấn vừa Chấn, Tỵ vừa Tốn vừa Ly, Thân vừa Khôn vừa Đoài.' }
    ] },
    { t: 'table', head: ['Ba cung', 'Quái tĩnh', 'Quái động'], rows: [
      ['Tuất, Hợi, Tý', 'Khảm', 'Càn'], ['Sửu, Dần, Mão', 'Cấn', 'Chấn'], ['Thìn, Tỵ, Ngọ', 'Tốn', 'Ly'], ['Mùi, Thân, Dậu', 'Khôn', 'Đoài']
    ] },
    { t: 'h', x: 'Chính tinh theo quái', i: 'stars' },
    { t: 'table', head: ['Quái', 'Hành', 'Chính tinh'], rows: [
      ['Càn', 'Kim', 'Vũ Khúc'], ['Khảm', 'Thủy', 'Phá Quân'], ['Cấn', 'Thổ', 'Tử Vi'], ['Chấn', 'Mộc', 'Thiên Cơ'],
      ['Tốn', 'Mộc', 'Tham Lang'], ['Ly', 'Hỏa', 'Liêm Trinh'], ['Khôn', 'Thổ', 'Thiên Lương'], ['Đoài', 'Kim', 'Thiên Đồng (lẽ ra phải Kim, nhưng Đồng là Thủy đới Hỏa)']
    ] },
    { t: 'p', x: 'Sáu sao còn lại không có tính bát quái: Thái Âm, Thái Dương, Thiên Phủ, Thiên Tướng, Thất Sát, Cự Môn. Riêng Phủ, Tướng, Sát cũng không có Hóa nào đi theo, vì theo sách ba sao này không có bản chất riêng.' },
    { t: 'note', tone: 'tip', x: 'Không có mẹo để nhớ bảng này. Cần thì mở lại tra.' }
  ],
  remember: ['Đếm vạch từ dưới lên.', 'Tý Khảm, Mão Chấn, Ngọ Ly, Dậu Đoài.', 'Cung góc lai hai quái bên cạnh.', 'Phần này để tham khảo.']
}

export default lesson
