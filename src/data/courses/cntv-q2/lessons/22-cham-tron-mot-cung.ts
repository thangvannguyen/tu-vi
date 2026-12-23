import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cham-tron-mot-cung',
  title: 'Chấm trọn một cung', sub: 'Từ bốn cung sao đến một câu nhận xét', i: 'calc', min: 12,
  goals: ['Chấm được một cung có đủ trung tinh.', 'Biết cung nào là điểm yếu, cung nào nâng đỡ.', 'Đổi con số thành lời.'],
  blocks: [
    { t: 'lead', x: 'Dùng lá số giả định ở bài an sao: nam, 10/8 âm lịch năm Nhâm Thân, giờ Dần. Ta chấm cung **Phu Thê ở Tỵ**.' },
    { t: 'fig', d: 'anSao', o: { year: 1992, month: 8, day: 10, gio: 2, sex: 'nam', fixed: true, sel: 5 }, title: 'Cung Phu Thê và bốn cung liên quan', wide: true },
    { t: 'h', x: 'Bước 1: Nhặt sao đáng tính', i: 'filter' },
    { t: 'p', x: 'Chỉ lấy chính tinh và 18 trung tinh mạnh. Những sao nhỏ để dành khi cần chi tiết.' },
    { t: 'table', head: ['Cung', 'Sao', 'Điểm', 'Tỷ trọng', 'Góp'], rows: [
      ['Tỵ (chính cung)', 'Thiên Cơ vượng', '8', '80%', '6,4'],
      ['', 'Thiên Việt', '9', '40%', '3,6'],
      ['Hợi (chiếu)', 'Thái Âm miếu, gặp Tuần', '5', '64%', '3,2'],
      ['', 'Lộc Tồn', '8', '32%', '2,56'],
      ['', 'Tả Phù', '8', '32%', '2,56'],
      ['', 'Hóa Khoa', '10', '32%', '3,2'],
      ['Sửu (tam hợp)', 'Thiên Đồng hãm', '3', '48%', '1,44'],
      ['', 'Cự Môn hãm', '1', '48%', '0,48'],
      ['', 'Địa Kiếp hãm', '0', '24%', '0'],
      ['Dậu (tam hợp)', 'Địa Không hãm', '0', '24%', '0'],
      ['**Tổng**', '', '', '**424%**', '**23,44**']
    ] },
    { t: 'h', x: 'Bước 2: Chia', i: 'calc' },
    { t: 'p', x: '23,44 ÷ 4,24 ≈ **5,5 trên 10**. Nói là “trung bình khá”.' },
    { t: 'h', x: 'Bước 3: Nhìn xem điểm đến từ đâu', i: 'eye' },
    { t: 'compare', cols: [
      { t: 'Nâng lên', i: 'check', tone: 'jade', items: ['Chính cung: Thiên Cơ vượng, có quý nhân Thiên Việt.', 'Cung chiếu là Quan: Lộc Tồn, Hóa Khoa, Tả Phù.'] },
      { t: 'Kéo xuống', i: 'alert', tone: 'red', items: ['Cung Di có Đồng Cự hãm: lời nói, thị phi bên ngoài.', 'Đủ cặp Không Kiếp từ hai cung tam hợp.'] }
    ] },
    { t: 'h', x: 'Bước 4: Viết thành lời', i: 'pen' },
    { t: 'quote', x: 'Bạn đời lanh lợi, biết tính toán, có thể quen qua công việc. Hai người nâng nhau trong sự nghiệp. Điều cần giữ là chuyện bên ngoài: đừng để lời qua tiếng lại và những khoản tiền bất ngờ chen vào nhà.' },
    { t: 'note', tone: 'tip', title: 'Con số chỉ là giàn giáo', x: 'Hai cung cùng 5,5 điểm có thể khác hẳn nhau: một cung đều đều, một cung vừa rất tốt vừa rất khó. **Câu nhận xét phải nói được điều đó.**' },
    { t: 'fig', d: 'palaceScore', title: 'Chấm nhanh bằng chính tinh', cap: 'Công cụ dùng bảng điểm của khóa nhập môn. Chọn “Khác” để tự nhập điểm trung tinh.' }
  ],
  remember: ['Nhặt chính tinh và 18 trung tinh mạnh.', 'Điểm = tổng góp ÷ tổng tỷ trọng.', 'Luôn hỏi: điểm đến từ cung nào?', 'Kết bằng lời, không kết bằng số.']
}

export default lesson
