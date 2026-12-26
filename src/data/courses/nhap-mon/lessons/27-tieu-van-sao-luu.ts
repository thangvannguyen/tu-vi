import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tieu-van-sao-luu',
  title: 'Tiểu vận 1 năm, sao lưu và nguyệt hạn', sub: 'Năm nay có “động” không, tốt hay xấu, tháng nào?', i: 'calendar', min: 15,
  goals: ['Tìm được cung [[tiểu hạn]] và cung [[lưu niên đại hạn]] của một năm.', 'Hiểu vai trò của 9 [[sao lưu]], nhất là luật “đủ cặp”.', 'Biết cách tìm tháng (nguyệt hạn).'],
  blocks: [
    { t: 'lead', x: 'Đại vận cho biết “mùa” của 10 năm; tiểu vận cho biết “thời tiết” của từng năm. Bài này hướng dẫn trả lời ba câu hỏi: **năm nay lĩnh vực nào “động”? động tốt hay xấu? vào tháng nào?**' },
    { t: 'h', x: 'Ba thứ cần xem cho một năm', i: 'layers' },
    { t: 'cards', cols: 3, items: [
      { i: 'timeline', t: 'Đại vận chứa năm đó', x: 'Năm 17 tuổi thuộc đại vận 12–21 chẳng hạn. Chấm điểm đại vận như [bài #](#/hoc/nhap-mon/dai-van-10-nam).', tone: 'gold' },
      { i: 'calendar', t: 'Cung tiểu hạn', x: 'Cho biết **diễn biến** trong năm. Tìm ô có chữ Chi của năm xem ở góc dưới (ví dụ năm Thìn tìm chữ “Thìn”).', tone: 'jade' },
      { i: 'target', t: 'Cung lưu niên đại hạn', x: 'Cho biết **kết quả** của năm. Tính từ cung đại vận theo quy tắc bên dưới.', tone: 'blue' }
    ] },
    { t: 'note', tone: 'key', title: 'Tiểu hạn chỉ “gia giảm” quanh đại vận', x: 'Tốt xấu của một năm phụ thuộc phần lớn vào đại vận. Đại vận được 5 điểm thì năm đẹp rực rỡ cũng chỉ thành khoảng 6, năm xấu nhất cũng khoảng 4 — tức chỉ **cộng trừ chừng 1 điểm**.' },
    { t: 'h', x: 'Cung tiểu hạn', i: 'calendar' },
    { t: 'p', x: 'Lá số đã ghi sẵn: góc dưới mỗi ô có tên một Chi — đó là năm mà tiểu hạn đi qua ô ấy. Cung tiểu hạn rơi vào cung nào thì năm đó **lĩnh vực của cung ấy được quan tâm nhiều hơn**: rơi vào Tử Tức thì chuyện con cái (có thai, con ốm…), rơi vào Điền thì chuyện nhà đất… Tốt xấu thì xem tam phương tứ chính của cung đó.' },
    { t: 'example', i: 'pen', title: 'Lá số mẫu, năm 2024', x: 'Năm 2024 là năm Thìn, tuổi âm 17. Tuổi 17 thuộc đại vận 12–21 ở cung Thìn. Chữ “Thìn” nhỏ nằm ở ô Dần nên tiểu hạn ở Dần. Lưu niên đại hạn ở Tý, là cung Tử Tức.' },
    { t: 'fig', d: 'tieuHan', title: 'Công cụ: tìm tiểu hạn và nguyệt hạn', cap: 'Mặc định là lá số mẫu (nam, sinh năm 2008, tháng 7, giờ Tỵ, Mệnh ở Mão): năm 2024 tiểu hạn ở Dần, tháng Giêng ở Sửu.', wide: true },
    { t: 'h', x: 'Cung lưu niên đại hạn', i: 'steps' },
    { t: 'steps', items: [
      { t: 'Năm đầu tiên', x: 'Ở chính cung đại vận (ví dụ đại vận 12–21 ở Thìn → năm 12 tuổi ở Thìn).' },
      { t: 'Năm thứ hai', x: 'Nhảy sang **cung xung chiếu** (13 tuổi ở Tuất).' },
      { t: 'Năm thứ ba', x: '**Lùi một cung** — ngược chiều đi của đại vận (14 tuổi ở Dậu).' },
      { t: 'Các năm sau', x: 'Từ đó **tiến đều** theo chiều đi của đại vận, mỗi năm một cung (15 Tuất, 16 Hợi, 17 Tý…).' }
    ] },
    { t: 'fig', d: 'lnDaiHan', o: { dh: 4, start: 12, dir: 1, age: 17 }, title: 'Công cụ: lưu niên đại hạn', cap: 'Ví dụ trong sách: đại vận 12–21 ở Thìn, đi thuận → năm 17 tuổi lưu niên đại hạn ở Tý.' },
    { t: 'p', x: 'Cung tiểu hạn và cung lưu niên đại hạn rơi vào đâu thì lĩnh vực đó trở nên quan trọng trong năm.' },

    { t: 'h', x: '9 sao lưu', i: 'stars' },
    { t: 'p', x: '[[Sao lưu]] là những sao **đổi chỗ mỗi năm**, trên lá số có chữ “L.” phía trước. Theo cách an sao mà khóa học dùng, có 9 sao lưu:' },
    { t: 'table', head: ['Sao lưu', 'Ý nghĩa khi đóng / chiếu / hợp vào một cung'], rows: [
      ['**Lưu Thái Tuế**', 'Mối **bận tâm lớn** trong năm, ở cung nó đóng, chiếu hoặc tam hợp. Gặp thêm Thái Tuế cố định thì càng chắc. Ví dụ ở Điền: năm đó bận tâm nhà đất. Phiền hay không thì đếm sao lưu xấu hội về cung ấy.'],
      ['**Lưu Thiên Mã**', 'Có **“động”** — thay đổi, có chuyện phát sinh. Chỉ đóng ở Dần, Thân, Tỵ, Hợi. Gặp Thiên Mã cố định thì càng chắc.'],
      ['**Lưu Lộc Tồn**', 'Có lộc: ở Tài hoặc Phúc là năm tiền bạc rủng rỉnh; ở Mệnh, Thân, Quan, cung tiểu hạn hay lưu niên đại hạn cũng tốt.'],
      ['**Lưu Tang Môn – Lưu Bạch Hổ**', 'Ám tinh, hung tinh: buồn phiền, tang tóc, tai nạn.'],
      ['**Lưu Thiên Khốc – Lưu Thiên Hư**', 'Buồn rầu, hao tổn.'],
      ['**Lưu Kình Dương – Lưu Đà La**', 'Trắc trở, tai họa.']
    ] },
    { t: 'note', tone: 'key', title: 'Luật đếm sao lưu xấu', items: [
      'Ba cặp **Tang – Hổ, Khốc – Hư, Kình – Đà**: tính cả sao lưu lẫn sao cố định cùng tên → tối đa **12 sao**.',
      'Đếm trong **tam phương tứ chính** của cung đang xem.',
      'Phải có **đủ cặp** mới đếm: có Tang mà không có Hổ thì không đếm Tang. Có 2 Khốc + 1 Hư thì đếm 3.',
      'Càng nhiều sao thì lĩnh vực đó càng phiền; đủ cả 12 thì năm đó lĩnh vực ấy “te tua” — mức độ còn tùy Mệnh, Thân, Phúc và đại vận.'
    ] },
    { t: 'fig', d: 'saoLuu', title: 'Công cụ: đếm sao lưu xấu theo luật đủ cặp', cap: 'Ví dụ đang chọn: L.Thiên Khốc, Thiên Khốc, L.Thiên Hư, L.Tang Môn → Khốc Hư đủ cặp (đếm 3), Tang Môn thiếu Bạch Hổ (không đếm).' },

    { t: 'h', x: 'Quy trình xem một lĩnh vực trong năm', i: 'target' },
    { t: 'fig', d: 'dongFlow', title: 'Ba câu hỏi khi xem hạn một cung', cap: 'Áp dụng cho mọi cung: Phối (tình duyên), Tật Ách (sức khỏe), Quan (công việc), Điền (nhà đất), Di (đi xa)… — xem [bài #](#/hoc/nhap-mon/tinh-duyen-phuc-tat-han).' },

    { t: 'h', x: 'Nguyệt hạn, nhật hạn, thời hạn', i: 'clock' },
    { t: 'p', x: 'Lá số an sẵn có ghi tháng ở góc dưới mỗi ô. Có ba cách tính nguyệt hạn; trang an sao mà khóa học dùng theo **cách 2**, và tác giả cũng khuyên dùng cách này:' },
    { t: 'ol', items: [
      'Cách 1: cung tiểu hạn là tháng 1, rồi đi thuận theo chiều kim đồng hồ.',
      '**Cách 2**: từ cung tiểu hạn kể là tháng 1, đếm **ngược** đến tháng sinh; tại đó kể là giờ Tý, đếm **thuận** đến giờ sinh → được cung tháng Giêng; các tháng sau đi thuận.',
      'Cách 3: tháng Giêng cố định ở Dần, đi thuận.'
    ] },
    { t: 'p', x: 'Tháng ghi ở một cung **và ở các cung tam phương tứ chính của nó** là những tháng dễ xảy ra chuyện liên quan cung đó. Ví dụ cung Tật Ách ghi tháng 10, các cung chiếu và hợp ghi 2, 4, 6 → các tháng 2, 4, 6, 10 cần để ý sức khỏe.' },
    { t: 'note', tone: 'info', title: 'Nhật hạn, thời hạn', x: 'Từ cung của tháng kể là mùng 1, đếm thuận mỗi cung một ngày, hết 12 cung lại quay vòng. Ví dụ Tật Ách ghi tháng 10: trong tháng 10, các ngày 1, 13, 25 dễ có chuyện sức khỏe. Tháng 4 thì là ngày 7 và 19. Tính giờ: từ cung của ngày kể là giờ Tý, đếm thuận. Tác giả **không dùng** hai mức này vì quá chi tiết, đúng sai chưa chắc — chỉ giới thiệu để bạn biết.' }
  ],
  remember: ['Cung tiểu hạn: diễn biến; lưu niên đại hạn: kết quả.', 'LNĐH: năm 1 ở cung đại vận → năm 2 xung chiếu → năm 3 lùi 1 cung → tiến đều.', 'Lưu Thái Tuế = bận tâm; Lưu Thiên Mã = “động”; Lưu Lộc Tồn = có lộc.', 'Đếm Tang–Hổ, Khốc–Hư, Kình–Đà (lưu + cố định, tối đa 12), đủ cặp mới đếm.', 'Tiểu hạn chỉ gia giảm khoảng 1 điểm quanh điểm đại vận.']
}

export default lesson
