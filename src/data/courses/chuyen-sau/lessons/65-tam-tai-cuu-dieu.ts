import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tam-tai-cuu-dieu',
  title: 'Tam tai, sao La Hầu Kế Đô, xem tháng ngày', sub: 'Những điều dân gian hay hỏi và ý kiến của tác giả', i: 'mouth', min: 11,
  goals: ['Tính được tam tai và sao cửu diệu.', 'Giải thích vì sao không cần sợ.', 'Biết cách xem tháng, ngày, giờ nếu muốn thử.'],
  blocks: [
    { t: 'lead', x: 'Đầu năm nào cũng có người hỏi: năm nay sao gì, có tam tai không, có phải cúng không? Bài này trả lời đủ cả ba.' },
    { t: 'h', x: 'Tam tai: ba năm liền', i: 'calendar' },
    { t: 'table', head: ['Tuổi', 'Ba năm tam tai'], rows: [['Hợi Mão Mùi', 'Tỵ, Ngọ, Mùi'], ['Thân Tý Thìn', 'Dần, Mão, Thìn'], ['Tỵ Dậu Sửu', 'Hợi, Tý, Sửu'], ['Dần Ngọ Tuất', 'Thân, Dậu, Tuất']], cap: 'Năm thứ ba là Chi cuối trong tam hợp tuổi, lùi hai năm là năm đầu.' },
    { t: 'p', x: 'Sách xưa nói hay mất tiền, ốm đau, tai nạn, thi trượt, mất việc. Đó là thống kê rất chung. Tác giả từng qua các năm tam tai trong đại hạn đẹp mà **chẳng hề hấn gì**. Đại hạn xấu thì tam tai mới thêm khó.' },
    { t: 'h', x: 'Cửu diệu: chín sao theo tuổi', i: 'star' },
    { t: 'p', x: 'Tuổi ta chia chín, xem số dư. Sao này **không thuộc Tử Vi**.' },
    { t: 'table', head: ['Tuổi', 'Dư', 'Nam', 'Nữ'], rows: [
      ['10, 19, 28, 37, 46, 55, 64, 73, 82', '1', 'La Hầu', 'Kế Đô'], ['11, 20, 29, 38, 47, 56, 65, 74, 83', '2', 'Thổ Tú', 'Vân Hớn'], ['12, 21, 30, 39, 48, 57, 66, 75, 84', '3', 'Thủy Diệu', 'Mộc Đức'],
      ['13, 22, 31, 40, 49, 58, 67, 76, 85', '4', 'Thái Bạch', 'Thái Âm'], ['14, 23, 32, 41, 50, 59, 68, 77, 86', '5', 'Thái Dương', 'Thổ Tú'], ['15, 24, 33, 42, 51, 60, 69, 78, 87', '6', 'Vân Hớn', 'La Hầu'],
      ['16, 25, 34, 43, 52, 61, 70, 79, 88', '7', 'Kế Đô', 'Thái Dương'], ['17, 26, 35, 44, 53, 62, 71, 80, 89', '8', 'Thái Âm', 'Thái Bạch'], ['18, 27, 36, 45, 54, 63, 72, 81, 90', '0', 'Mộc Đức', 'Thủy Diệu']
    ] },
    { t: 'table', head: ['Sao', 'Dân gian nói', 'Tháng tốt', 'Tháng kỵ'], rows: [
      ['La Hầu', 'Thị phi, công quyền, bệnh tai mắt, máu huyết. Nam rất kỵ', '–', '1, 7'], ['Kế Đô', 'Ám muội, thị phi, hao tài, nhất là nữ. Đi làm ăn xa lại có lộc', '–', '3, 9'], ['Thái Dương', 'An khang, nam có tin vui tài lộc, nữ hay gặp tai ách', '6, 10', '–'],
      ['Thái Âm', 'Danh lợi, hỷ sự. Nữ giữ sức khỏe, kiêng sinh nở', '9', '10'], ['Mộc Đức', 'Hôn sự. Nữ phòng bệnh máu huyết, nam phòng bệnh mắt', '10, 12', '–'], ['Vân Hớn', 'Tật ách. Nam phòng thương tật, kiện tụng, nữ không tốt về thai sản', '–', '2, 8'],
      ['Thổ Tú', 'Tiểu nhân, đi xa không lợi, nhà không yên, chăn nuôi lỗ', '–', '4, 8'], ['Thái Bạch', 'Hao tiền, tiểu nhân, quan sự. Kỵ màu trắng', '–', '5'], ['Thủy Diệu', 'Tài lộc, hỷ sự. Tránh sông biển, giữ lời, nhất là nữ', '–', '4, 8']
    ] },
    { t: 'note', tone: 'key', title: 'Vì sao tác giả không quan tâm đến cửu diệu?', items: ['Mọi người cùng tuổi, cùng giới tính không thể cùng xấu hay cùng tốt như nhau trong một năm.', 'Đã xem Tử Vi thì dựa vào lá số.', 'Đạo Phật chân chính không có chuyện cúng sao. Muốn cúng cho yên lòng thì tùy bạn.'] },
    { t: 'note', tone: 'heart', title: 'Thay cho cúng sao', x: 'Trích một phần thu nhập giúp người khó, vì thương và vì vui. Thay vì lo năm nào sao xấu, hãy để tâm trí nghĩ điều tích cực.' },
    { t: 'h', x: 'Xem tháng, ngày, giờ', i: 'clock' },
    { t: 'p', x: 'Tác giả **không xem** mức này nên cũng chưa kiểm chứng. Cách làm theo sách của Đằng Sơn, để bạn thử:' },
    { t: 'table', head: ['Mức', 'Can với Can tuổi', 'Cung', 'Tìm cung'], rows: [
      ['Tháng', '60%', '40%', 'Tháng 1 cố định ở Dần, đi thuận. Hoặc các [cách khác](#/hoc/chuyen-sau/an-sao-phan-3)'], ['Ngày', '60%', '40%', 'Cung của tháng là ngày 1, đi thuận'], ['Giờ', '–', '–', 'Cung của ngày là giờ Tý, đi thuận']
    ] },
    { t: 'table', head: ['Can năm', 'Can của tháng 1 (Dần)'], rows: [['Giáp, Kỷ', 'Bính'], ['Ất, Canh', 'Mậu'], ['Bính, Tân', 'Canh'], ['Đinh, Nhâm', 'Nhâm'], ['Mậu, Quý', 'Giáp']] },
    { t: 'p', x: 'Năm dương thì việc hay xảy ra vào tháng dương, năm âm vào tháng âm. Việc của ngày phụ thuộc vào việc của tháng.' }
  ],
  remember: ['Tam tai chỉ nặng khi đại hạn xấu.', 'Cửu diệu không thuộc Tử Vi.', 'Không cần cúng sao.', 'Tháng, ngày: chỉ để thử nghiệm.']
}

export default lesson
