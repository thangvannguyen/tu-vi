import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'chinh-tinh-thu-menh',
  title: 'Cung Mệnh: Tử Phủ Vũ Tướng', sub: 'Bốn sao của chính phủ trung ương', i: 'c_menh', min: 13,
  goals: ['Đọc được bốn sao khi sáng, khi kém và khi gặp sát tinh.', 'Biết Tử Vi cần gì để thành quý.', 'Không kết luận từ một sao.'],
  blocks: [
    { t: 'lead', x: 'Năm bài tới đọc từng nhóm sao khi **thủ Mệnh**. Mỗi mục chỉ dựa trên một sao, nên chưa phải kết luận. Còn phải xem Thân, Phúc, Ách, hạn và những sao làm giảm tốt, giảm xấu.' },
    { t: 'fig', d: 'saoMap', o: { cung: 'menh' }, title: 'Bấm vào sao để xem độ sáng và các bậc', wide: true },
    { t: 'note', tone: 'key', title: 'Cách đọc các mục bên dưới', items: ['Dấu xanh là tốt, cân vàng là vừa, dấu đỏ là xấu.', 'Chữ đậm là **điều kiện**, chữ sau là **nghĩa**.', 'Dòng chữ nghiêng là câu phú, bên dưới là lời giải.', '“tr. 88” là số trang trong sách.'] },
    { t: 'note', tone: 'warn', title: 'Đọc các câu nặng lời', x: 'Sách cổ hay dùng chữ như “yểu”, “tù tội”, “dâm”. Đó là trường hợp xấu nhất khi nhiều sao xấu dồn lại mà không có sao giải. Cách nhìn về phụ nữ trong các mục này cũng là của thời xưa.' },
    { t: 'h', x: 'Tử Phủ Vũ Tướng', i: 'crown' },
    { t: 'sao', cung: 'menh', nhom: 0 }
  ],
  remember: ['Tử Vi cần Tả Hữu và cát tinh.', 'Thiên Phủ kỵ Tuần Triệt, Không Kiếp.', 'Vũ Khúc giỏi tiền mà cô đơn.', 'Thiên Tướng rất ngại Triệt, Kình Dương.']
}

export default lesson
