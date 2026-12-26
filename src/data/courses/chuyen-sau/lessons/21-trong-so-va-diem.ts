import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'trong-so-va-diem',
  title: 'Trọng số và bảng điểm đầy đủ', sub: 'Mỗi sao nặng bao nhiêu, được mấy điểm', i: 'scale', min: 16,
  goals: ['Phân biệt điểm của sao với tỷ trọng của sao.', 'Tra được điểm chính tinh, trung tinh.', 'Theo được ví dụ của sách tính bằng hai cách.'],
  blocks: [
    { t: 'lead', x: 'Khi tác giả nói “cung Điền 7/10”, con số ấy từ đâu ra? Từ trung bình của các sao, mỗi sao có hai số: **điểm** (tốt xấu, 0 đến 10) và **tỷ trọng** (nặng nhẹ).' },
    { t: 'note', tone: 'info', x: 'Không thể có bảng tuyệt đối đúng. Các số dưới đây dựa vào kinh nghiệm và sách tác giả đã đọc, để bạn dễ hình dung. Sai một chút cũng không sao, vì Tử Vi vốn không định lượng được.' },
    { t: 'h', x: 'Bước 1: liệt kê sao', i: 'layers' },
    { t: 'p', x: 'Liệt kê sao ở cung A, cung chiếu và hai cung tam hợp. Muốn kỹ thì thêm cung nhị hợp và hai cung giáp. Đi theo thứ tự: chính tinh, trung tinh mạnh, trung tinh vừa, ba vòng, rồi phụ tinh còn lại.' },
    { t: 'h', x: 'Bước 2: tỷ trọng', i: 'scale' },
    { t: 'fig', d: 'bars', o: { rows: [['Chính tinh', 80, 'gold', '80%'], ['Vòng Thái Tuế', 50, 'blue', '50%, chủ yếu về tính cách'], ['Trung tinh mạnh (18)', 40, 'jade', '40%'], ['Trung tinh vừa (34)', 20, 'jade', '20%'], ['Vòng Tràng Sinh', 10, 'red', '10%'], ['Vòng Bác Sĩ', 10, 'red', '10%'], ['Phụ tinh nhỏ', 5, 'red', '3–5%']], max: 80 }, title: 'Tỷ trọng theo nhóm sao' },
    { t: 'fig', d: 'bars', o: { rows: [['Chính cung', 100, 'gold', '×1'], ['Cung chiếu', 80, 'jade', '×0,8'], ['Hai cung tam hợp', 60, 'blue', '×0,6'], ['Nhị hợp, hai cung giáp', 20, 'red', '×0,2']], max: 100 }, title: 'Nhân tiếp theo vị trí cung' },
    { t: 'p', x: 'Ví dụ chính tinh ở cung chiếu: 80% × 80% = 64%. Một Kiếp Sát xấu chỉ nặng 3–5%, cung đẹp thì chẳng hề hấn gì. Nhưng cung đã xấu sẵn mà cộng thêm thì cũng mệt.' },
    { t: 'h', x: 'Bước 3: điểm chính tinh', i: 'star' },
    { t: 'table', head: ['Sao', 'Miếu', 'Vượng', 'Đắc', 'Bình', 'Hãm'], rows: [
      ['Tử Vi, Thiên Phủ', '10', '9', '7', '5', '–'], ['Thái Dương, Thái Âm', '10', '9', '6', '5', '3'], ['Thiên Lương', '10', '9', '7', '5', '6'],
      ['Sát, Phá, Liêm, Tham', '9', '8', '6', '5', '0'], ['Thiên Cơ, Thiên Đồng', '9', '8', '6', '5', '3'], ['Vũ Khúc', '9', '8', '6', '5', '3'],
      ['Thiên Tướng', '9', '8', '6', '5', '2'], ['Cự Môn', '9', '8', '5', '5', '1']
    ], cap: '10 là tốt nhất, 0 là xấu nhất, 5 là trung bình. Khóa nhập môn dùng bảng hơi khác, bạn chọn một bảng rồi dùng thống nhất.' },
    { t: 'ul', items: [
      '**Gặp Tuần, Triệt**: sao nào cũng chuyển thành bình hòa, 5 điểm. Riêng Thiên Tướng gặp Triệt thì hạ thêm.',
      '**Tử, Phủ**: đế tinh, không có hãm, không có điểm dưới trung bình.',
      '**Nhật, Nguyệt**: hãm cũng không xấu lắm. Gặp Hóa Kỵ hay Đào Hồng Hỷ thì sáng ra, có thể coi như vượng.',
      '**Sát Phá Liêm Tham**: tốt cũng không toàn mỹ nên cao nhất là 9. Hãm thì 0, xấu nhất.',
      '**Thiên Lương**: phúc tinh, hãm vẫn được 6.', '**Cự Môn**: hãm khá tệ, vẫn đỡ hơn Sát Phá Tham.'
    ] },
    { t: 'h', x: 'Bước 4: điểm trung tinh, phụ tinh', i: 'stars' },
    { t: 'table', head: ['Sao', 'Đắc', 'Hãm', 'Ghi chú'], rows: [
      ['Hóa Lộc, Quyền, Khoa', '10', '–', ''], ['Hóa Kỵ', '5', '2', 'Đẹp khi ở Sửu Mùi cùng Nhật Nguyệt, hoặc cùng Nhật hay Nguyệt hãm'],
      ['Xương Khúc, Khôi Việt', '9', '–', ''], ['Tả Hữu', '8', '–', 'Gặp tốt thêm tốt, gặp xấu thêm xấu'],
      ['Lộc Tồn, Thiên Mã', '8', '–', 'Lộc Tồn kỵ Hóa Kỵ cùng cung. Mã phải hợp hành, kỵ Triệt, Tuyệt'],
      ['Không Kiếp', '7', '0', ''], ['Kình Đà', '7', '1', ''], ['Hỏa Linh', '6', '2', ''], ['Đào Hồng Hỷ', '8', '3', ''],
      ['Thai Tọa, Thai Cáo, Long Phượng, ba sao Giải, Tứ Đức, Quang Quý, Quan Phúc', '8', '–', ''], ['Thiếu Âm, Thiếu Dương', '8', '4', ''],
      ['Tang Hổ, Khốc Hư, Song Hao', '6', '3', ''], ['Hình, Riêu, Thiên Không, Phục Binh, Kiếp Sát', '6', '2', ''], ['Cô Quả, Lưu Hà', '6', '4', '']
    ], cap: 'Sao không có tên thì tự cho: tốt nhiều 8, tốt ít 6, xấu ít 4, xấu nhiều 2.' },
    { t: 'h', x: 'Bước 5: ngũ hành, nếu muốn kỹ', i: 'cycle' },
    { t: 'table', head: ['Hệ số', 'Cung với sao: nhân vào **tỷ trọng**', 'Sao với bản mệnh: nhân vào **điểm**'], rows: [
      ['×1,2', 'Cung sinh sao, hoặc cùng hành', 'Sao sinh mệnh, hoặc cùng hành'], ['×0,9', 'Sao sinh cung, hoặc sao khắc cung', 'Mệnh sinh sao, hoặc mệnh khắc sao'], ['×0,8', 'Cung khắc sao', 'Sao khắc mệnh']
    ], cap: 'Chỉ cần xét cho 14 chính tinh và lục sát tinh. Xem lại ở bài [Bốn nguyên tắc ngũ hành](#/hoc/chuyen-sau/bon-nguyen-tac-ngu-hanh).' },
    { t: 'h', x: 'Ví dụ của sách, tính hai cách', i: 'calc' },
    { t: 'kv', items: [
      ['Người xem', 'Mạng Kim. Đắc hãm là giả định, không tra theo vị trí.'], ['Cung A ở Tý', 'Tử Vi bình, Hóa Lộc, Thiên Hình hãm.'],
      ['Cung chiếu ở Ngọ', 'Phá Quân hãm, Kình Dương đắc, Bệnh Phù, Kiếp Sát.'], ['Tam hợp ở Thân', 'Thiên Lương miếu, Hóa Kỵ hãm.'], ['Tam hợp ở Thìn', 'Thiên Đồng đắc, Lưu Niên Văn Tinh.']
    ] },
    { t: 'table', head: ['Sao', 'Cách 1: điểm × tỷ trọng', 'Góp', 'Cách 2: có ngũ hành', 'Góp'], rows: [
      ['Tử Vi', '5 × 80%', '4', '6 × 72%', '4,32'], ['Phá Quân', '0 × 64%', '0', '0 × 57,6%', '0'], ['Thiên Lương', '10 × 48%', '4,8', '9 × 38,4%', '3,46'],
      ['Thiên Đồng', '6 × 48%', '2,88', '5,4 × 38,4%', '2,07'], ['Hóa Lộc', '10 × 40%', '4', '8 × 48%', '3,84'], ['Thiên Hình', '2 × 20%', '0,4', '1,6 × 18%', '0,29'],
      ['Kình Dương', '7 × 32%', '2,24', '7 × 28,8%', '2,02'], ['Hóa Kỵ', '2 × 24%', '0,48', '2,4 × 21,6%', '0,52'],
      ['Bệnh Phù', 'bỏ qua', '–', '4 × 2,4%', '0,1'], ['Kiếp Sát', 'bỏ qua', '–', '3 × 4%', '0,12'], ['Lưu Niên Văn Tinh', 'bỏ qua', '–', '8 × 2,4%', '0,19'],
      ['**Tổng**', '**356%**', '**18,8**', '**331,6%**', '**16,93**'], ['**Điểm cung**', '18,8 ÷ 3,56', '**5,28**', '16,93 ÷ 3,316', '**5,11**']
    ] },
    { t: 'note', tone: 'info', title: 'Nếu bạn tự tính lại và thấy lệch', x: 'Ở cách 2, sách coi Thiên Lương là Mộc (chỗ khác ghi Thổ), và ba sao Hóa Lộc, Thiên Hình, Hóa Kỵ được nhân hệ số hơi khác với quy tắc ở bước 5. Sửa ba sao này cho đúng quy tắc thì ra khoảng 5,16. Kết luận không đổi.' },
    { t: 'p', x: 'Cả hai cách đều cho nhận định “5 đến 6 điểm”. Ba phụ tinh nhỏ chỉ góp 0,1–0,2, bỏ cũng chẳng sao.' },
    { t: 'note', tone: 'heart', title: 'Đừng mất cả buổi để tính', x: 'Tính đủ một lá số mất 5–7 giờ, và tác giả cũng chưa từng làm vậy cho lá số của mình. Điểm số không tính được phần Nhân định. Câu “nhất mệnh, nhì vận, tam phong thủy, tứ tích âm đức, ngũ độc thư” có ba điều cuối do mình làm được, và điểm sẽ tăng từ đó.' }
  ],
  remember: ['Điểm là tốt xấu, tỷ trọng là nặng nhẹ.', 'Chính tinh 80%, trung tinh mạnh 40%.', 'Tuần Triệt đưa về 5 điểm.', 'Bỏ ngũ hành vẫn ra kết quả gần đúng.']
}

export default lesson
