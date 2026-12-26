import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'bang-tra-tong-hop',
  title: 'Phụ lục: bảng tra tổng hợp', sub: 'Mở một trang là đủ khi luận lá số', i: 'grid', min: 8,
  goals: ['Tra nhanh ngũ hành của Can, Chi, tháng, hướng, tạng phủ.', 'Biết bảng nào nằm ở bài nào.'],
  blocks: [
    { t: 'h', x: 'Ngũ hành và vạn vật', i: 'cycle' },
    { t: 'table', head: ['', 'Kim', 'Thủy', 'Mộc', 'Hỏa', 'Thổ'], rows: [
      ['Can', 'Canh, Tân', 'Nhâm, Quý', 'Giáp, Ất', 'Bính, Đinh', 'Mậu, Kỷ'], ['Chi', 'Thân, Dậu', 'Hợi, Tý', 'Dần, Mão', 'Tỵ, Ngọ', 'Thìn Tuất Sửu Mùi'], ['Hướng', 'Tây', 'Bắc', 'Đông', 'Nam', 'Giữa'], ['Mùa', 'Thu', 'Đông', 'Xuân', 'Hạ', 'Cuối hạ'], ['Buổi', 'Tối', 'Đêm', 'Sáng', 'Trưa', 'Chiều'], ['Biến hóa', 'Thu', 'Tàng', 'Sinh', 'Trưởng', 'Hóa'],
      ['Tạng', 'Phổi', 'Thận', 'Gan', 'Tim', 'Lá lách'], ['Phủ', 'Ruột già', 'Bàng quang', 'Mật', 'Ruột non', 'Dạ dày'], ['Thể', 'Da', 'Xương', 'Gân', 'Mạch', 'Cơ'], ['Khiếu', 'Mũi', 'Tai', 'Mắt', 'Lưỡi', 'Miệng'], ['Vật nuôi', 'Chó', 'Lợn', 'Gà', 'Dê', 'Trâu']
    ] },
    { t: 'h', x: 'Mười Can', i: 'sun' },
    { t: 'table', head: ['Can', 'Âm dương', 'Hành', 'Quái', 'Hướng', 'Mùa'], rows: [['Giáp', '+', 'Mộc', 'Càn', 'Đông', 'Xuân'], ['Ất', '−', 'Mộc', 'Khôn', 'Đông', 'Xuân'], ['Bính', '+', 'Hỏa', 'Cấn', 'Nam', 'Hạ'], ['Đinh', '−', 'Hỏa', 'Đoài', 'Nam', 'Hạ'], ['Mậu', '+', 'Thổ', 'Khảm', 'Giữa', 'Chuyển mùa'], ['Kỷ', '−', 'Thổ', 'Ly', 'Giữa', 'Chuyển mùa'], ['Canh', '+', 'Kim', 'Chấn', 'Tây', 'Thu'], ['Tân', '−', 'Kim', 'Tốn', 'Tây', 'Thu'], ['Nhâm', '+', 'Thủy', 'Càn', 'Bắc', 'Đông'], ['Quý', '−', 'Thủy', 'Khôn', 'Bắc', 'Đông']], cap: 'Hướng cũng là hướng gió của mùa: xuân gió từ phía Đông về.' },
    { t: 'h', x: 'Mười hai cung', i: 'grid' },
    { t: 'table', head: ['Cung', 'Âm dương, hành', 'Tháng', 'Tiết, mùa', 'Hướng', 'Quái', 'Can ở cung'], rows: [
      ['Tý', '+ Thủy', '11', 'Đông', 'Bắc', 'Khảm', 'Quý'], ['Sửu', '− Thổ', '12', 'Đông', 'Bắc Đông Bắc', 'Cấn', '–'], ['Dần', '+ Mộc', '1', 'Lập xuân', 'Đông Bắc', 'Cấn', 'Giáp'], ['Mão', '− Mộc', '2', 'Xuân', 'Đông', 'Chấn', 'Ất'], ['Thìn', '+ Thổ', '3', 'Xuân', 'Đông Đông Nam', 'Tốn', '–'], ['Tỵ', '− Hỏa', '4', 'Lập hạ', 'Đông Nam', 'Tốn', 'Bính, Mậu'],
      ['Ngọ', '+ Hỏa', '5', 'Hạ', 'Nam', 'Ly', 'Đinh, Kỷ'], ['Mùi', '− Thổ', '6', 'Hạ', 'Nam Tây Nam', 'Khôn', '–'], ['Thân', '+ Kim', '7', 'Lập thu', 'Tây Nam', 'Khôn', 'Canh'], ['Dậu', '− Kim', '8', 'Thu', 'Tây', 'Đoài', 'Tân'], ['Tuất', '+ Thổ', '9', 'Thu', 'Tây Tây Bắc', 'Càn', '–'], ['Hợi', '− Thủy', '10', 'Lập đông', 'Tây Bắc', 'Càn', 'Nhâm']
    ] },
    { t: 'fig', d: 'chiWheel', o: { mode: 'tamhop' }, title: 'Tam hợp và các quan hệ của 12 Chi' },
    { t: 'h', x: 'Sao nào thuộc chòm nào', i: 'stars' },
    { t: 'kv', items: [
      ['Nam đẩu, 7 sao', 'Thiên Phủ, Thiên Tướng, Thiên Cơ, Thiên Lương, Thiên Đồng, Thất Sát, Thái Dương.'], ['Bắc đẩu, 7 sao', 'Tử Vi, Thái Âm, Tham Lang, Cự Môn, Liêm Trinh, Vũ Khúc, Phá Quân.'],
      ['Chòm Tử Vi, 6 sao', 'Tử Vi, Liêm Trinh, Thiên Đồng, Vũ Khúc, Thái Dương, Thiên Cơ.'], ['Chòm Thiên Phủ, 8 sao', 'Thiên Phủ, Thái Âm, Tham Lang, Cự Môn, Thiên Tướng, Thiên Lương, Thất Sát, Phá Quân.']
    ] },
    { t: 'h', x: 'Các bảng khác ở đâu?', i: 'search' },
    { t: 'table', head: ['Cần tra', 'Mở bài'], rows: [
      ['14 chính tinh: âm dương, hành, tính nổi trội', '[bài #](#/hoc/chuyen-sau/chan-dung-14-sao)'], ['Miếu, vượng, đắc, hãm của mọi sao', '[bài #](#/hoc/chuyen-sau/mieu-vuong-dac-ham)'], ['Gia giảm theo ngũ hành', '[bài #](#/hoc/chuyen-sau/bon-nguyen-tac-ngu-hanh)'], ['Tỷ trọng và điểm các sao', '[bài #](#/hoc/chuyen-sau/trong-so-va-diem)'], ['Bảng an sao', '[bài #](#/hoc/chuyen-sau/an-sao-phan-2)'], ['Tám bước luận giải', '[bài #](#/hoc/chuyen-sau/tam-buoc-luan)'], ['Sao và bộ phận cơ thể', '[bài #](#/hoc/chuyen-sau/sao-va-bo-phan-co-the)']
    ] }
  ],
  remember: ['Tháng 1 ở Dần, tháng 11 ở Tý.', 'Bốn góc là bốn tiết Lập.', 'Nam đẩu 7 sao, Bắc đẩu 7 sao.']
}

export default lesson
