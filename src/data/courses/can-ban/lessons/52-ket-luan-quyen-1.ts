import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'ket-luan-quyen-1',
  title: 'Kết luận: mượn vật để chỉnh tâm', sub: 'Điều tác giả muốn bạn mang theo', i: 'check', min: 4,
  goals: ['Nhớ cách dùng Tử Vi có ích.', 'Biết đường học tiếp và nguồn để đọc thêm.'],
  blocks: [
    { t: 'lead', x: 'Theo tác giả, Tử Vi có công thức, có logic nên **ai cũng học được**. Chỉ là có hơn 100 biến số, và không chính xác như Toán học.' },
    { t: 'h', x: 'Ba chiêu cải thiện', i: 'heart' },
    { t: 'cards', cols: 3, items: [{ t: 'Nhân quả', x: 'Gieo phúc đức mỗi ngày.', i: 'seed', tone: 'jade' }, { t: 'Thái độ', x: 'Hiểu, chấp nhận, tích cực.', i: 'heart', tone: 'red' }, { t: 'Thuận thời', x: 'Thuận thì bung, không thuận thì rút lại.', i: 'compass', tone: 'blue' }] },
    { t: 'p', x: 'Thấy lá số xấu hay có cung xấu thì đừng bi quan. Xấu tốt đều có nguyên do, và bạn **có thể** làm cho nó tốt hơn. Chịu làm không, làm được bao nhiêu là ở bạn, và chính bạn hưởng thành quả đó.' },
    { t: 'h', x: 'Khi luận cho người khác', i: 'quote' },
    { t: 'ul', items: ['Nhìn toàn diện rồi mới nói. Liệt kê sao, cân nặng nhẹ, tìm yếu tố hóa giải.', 'Đừng sa vào tiểu tiết, vì Nhân định đổi được tiểu tiết.', 'Cẩn thận lời nói, để không tạo nghiệp xấu cho chính mình.', 'Đừng bám vào Tử Vi đến mức không dám tự quyết, tự chịu trách nhiệm.'] },
    { t: 'quote', x: 'Xem Tử vi đẩu số là mượn vật để chỉnh tâm chứ không phải mượn vật để quên tâm. Tâm có chính thì dù Mệnh suy vẫn sáng.', by: 'Trích Tử Vi Đông A, Huệ Túc Phu Nhân' },
    { t: 'h', x: 'Học tiếp ở đâu?', i: 'course' },
    { t: 'link', href: '#/khoa-hoc/chuyen-sau', title: 'Học tiếp quyển Chuyên Sâu', x: 'Nguyên tắc an sao, thêm cách cục, câu phú, thêm lá số, Tử Vi với Kinh Dịch, Đạo và vũ trụ.', i: 'layers' },
    { t: 'h', x: 'Sách tác giả tham khảo', i: 'lesson' },
    { t: 'table', head: ['Sách', 'Tác giả', 'Năm'], rows: [['Tử Vi Hàm Số', 'Nguyễn Phát Lộc', '1972'], ['Tử Vi Tổng Hợp', 'Nguyễn Phát Lộc', '1974'], ['Tử Vi Đẩu Số Toàn Thư', 'Hi Di Trần Đoàn', 'tái bản 2019'], ['Tử Vi Nghiệm Lý, Lý Mệnh Học', 'Cụ Thiên Lương', '1974'], ['Tử Vi Đẩu Số Tân Biên', 'Vân Đằng Thái Thứ Lang', 'không rõ'], ['Tử Vi Giảng Minh', 'Thiên Phúc Vũ Tiến Phúc', 'không rõ'], ['Tử Vi Chân Thuyên', 'Kiều Nguyên Tùng', '2006'], ['Tử Vi Hoàn Toàn Khoa Học', 'Đằng Sơn', '2004'], ['Tử Vi Đông A', 'Huệ Túc Phu Nhân', 'không rõ']] }
  ],
  remember: ['Tử Vi là dụng cụ, quan trọng là dùng để làm gì.', 'Nhân quả, thái độ, thuận theo thời.', 'Nhìn toàn diện rồi mới nói.', 'Thực hành mới là rốt ráo.']
}

export default lesson
