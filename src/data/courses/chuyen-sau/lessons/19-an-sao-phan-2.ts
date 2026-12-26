import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'an-sao-phan-2',
  title: 'Tự an sao (2): ba vòng, sát tinh, Tứ Hóa', sub: 'Các sao theo Can, Chi năm sinh và theo Cục', i: 'stars', min: 18,
  goals: ['An được ba vòng Thái Tuế, Bác Sĩ, Tràng Sinh.', 'An lục sát tinh, Tứ Hóa, Khôi Việt.', 'Tìm được Tuần, Triệt.'],
  blocks: [
    { t: 'lead', x: 'Khung đã có, giờ thả phụ tinh. Không cần thuộc, chỉ cần biết **tra ở đâu**. Sao an theo Can thường mang ý “Thiên”, trời cho. Sao an theo Chi thường mang ý “Địa”. Thiên thường nặng hơn Địa, và cả hai đều nằm ngoài ý mình.' },
    { t: 'h', x: 'Bước 3a: vòng Thái Tuế', i: 'cycle' },
    { t: 'p', x: 'Đặt Thái Tuế ở cung mang tên Chi năm sinh, rồi **luôn đi thuận**: Thiếu Dương, Tang Môn, Thiếu Âm, Quan Phù, Tử Phù, Tuế Phá, Long Đức, Bạch Hổ, Phúc Đức, Điếu Khách, Trực Phù.' },
    { t: 'note', tone: 'info', x: 'Sách in thiếu Phúc Đức ở đoạn này. Vòng có đủ 12 sao như trên.' },
    { t: 'h', x: 'Bước 3b: Lộc Tồn và vòng Bác Sĩ', i: 'c_tai' },
    { t: 'p', x: 'Lộc Tồn tra ở bảng theo Can bên dưới. Cách nhớ: Giáp ở Dần rồi đi thuận từng cung, **bỏ qua Thìn Tuất Sửu Mùi**, đến Tỵ Ngọ thì lặp lại một lần.' },
    { t: 'p', x: 'Bác Sĩ đồng cung Lộc Tồn, rồi lần lượt Lực Sĩ, Thanh Long, Tiểu Hao, Tướng Quân, Tấu Thư, Phi Liêm, Hỷ Thần, Bệnh Phù, Đại Hao, Phục Binh, Quan Phủ. Dương nam âm nữ đi thuận, âm nam dương nữ đi nghịch.' },
    { t: 'h', x: 'Bước 3c: vòng Tràng Sinh', i: 'seed' },
    { t: 'table', head: ['Cục', 'Tràng Sinh ở'], rows: [['Thủy Nhị, Thổ Ngũ', 'Thân'], ['Mộc Tam', 'Hợi'], ['Kim Tứ', 'Tỵ'], ['Hỏa Lục', 'Dần']] },
    { t: 'p', x: 'Rồi đến Mộc Dục, Quan Đới, Lâm Quan, Đế Vượng, Suy, Bệnh, Tử, Mộ, Tuyệt, Thai, Dưỡng. Dương nam âm nữ thuận, âm nam dương nữ nghịch.' },
    { t: 'h', x: 'Bước 4: lục sát tinh', i: 'shield' },
    { t: 'kv', items: [
      ['Kình Dương, Đà La', 'Kình ở cung ngay sau Lộc Tồn theo chiều thuận, Đà ở cung ngay trước. Lộc Tồn ở Mão thì Kình ở Thìn, Đà ở Dần.'],
      ['Địa Kiếp', 'Hợi là giờ Tý, đếm **thuận** đến giờ sinh.'], ['Địa Không', 'Hợi là giờ Tý, đếm **nghịch** đến giờ sinh.']
    ] },
    { t: 'note', tone: 'tip', x: 'Sinh giờ Tý thì Không Kiếp cùng ở Hợi, giờ Ngọ cùng ở Tỵ. Sinh giờ Mão, Dậu thì hai sao xung chiếu nhau ở Dần, Thân. Cả bốn trường hợp đều đắc.' },
    { t: 'table', head: ['Năm sinh', 'Hỏa Tinh khởi từ', 'Linh Tinh khởi từ'], rows: [['Dần Ngọ Tuất', 'Sửu', 'Mão'], ['Thân Tý Thìn', 'Dần', 'Tuất'], ['Tỵ Dậu Sửu', 'Mão', 'Tuất'], ['Hợi Mão Mùi', 'Dậu', 'Tuất']] },
    { t: 'p', x: 'Lấy cung ấy làm giờ Tý. Dương nam âm nữ: Hỏa đếm **thuận**, Linh đếm **nghịch** đến giờ sinh. Âm nam dương nữ thì ngược lại.' },
    { t: 'example', i: 'calc', title: 'Năm Mão, giờ Tuất, đếm theo dương nam âm nữ', x: ['Hỏa: Dậu là giờ Tý, đếm thuận đến Tuất thì tới **Mùi**.', 'Linh: Tuất là giờ Tý, đếm nghịch đến Tuất thì tới **Tý**.'] },
    { t: 'h', x: 'Bước 5: Tứ Hóa theo Can năm', i: 'cycle' },
    { t: 'table', head: ['Can', 'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'], rows: [
      ['Giáp', 'Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'], ['Ất', 'Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'], ['Bính', 'Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'],
      ['Đinh', 'Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'], ['Mậu', 'Tham Lang', 'Thái Âm', 'Hữu Bật', 'Thiên Cơ'], ['Kỷ', 'Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'],
      ['Canh', 'Thái Dương', 'Vũ Khúc', 'Thái Âm', 'Thiên Đồng'], ['Tân', 'Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'], ['Nhâm', 'Thiên Lương', 'Tử Vi', 'Tả Phù', 'Vũ Khúc'], ['Quý', 'Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang']
    ], cap: 'Hóa nào thì đồng cung với sao ấy. Tuổi Giáp có Hóa Lộc ở cùng Liêm Trinh.' },
    { t: 'note', tone: 'info', title: 'Hai chỗ chưa thống nhất', items: ['**Tuổi Canh**: có sách đổi Khoa sang Thiên Đồng, Kỵ sang Thái Âm. Tác giả chưa xác định được bên nào đúng.', '**Tuổi Tân**: bảng trong sách in Quyền ở Lương. Hầu hết tài liệu và công cụ trong web ghi Quyền ở Thái Dương, và chữ Dương với Lương rất dễ in nhầm.'] },
    { t: 'table', head: ['Sao', 'Không bao giờ có'], rows: [['Thiên Phủ, Thất Sát, Thiên Tướng', 'Hóa nào'], ['Tử Vi', 'Lộc, Kỵ'], ['Liêm Trinh', 'Quyền, Khoa'], ['Đồng, Nhật, Cự, Tham', 'Khoa'], ['Phá Quân', 'Khoa, Kỵ'], ['Thiên Lương', 'Kỵ']], cap: 'Riêng Thiên Cơ, Thái Âm, Vũ Khúc có đủ cả bốn Hóa.' },
    { t: 'p', x: '“Không hóa” còn có nghĩa sâu hơn: sao ấy không có tính chất ấy, hoặc đã có sẵn rồi. Tử Vi vốn đã có Lộc nên không hóa Lộc nữa. Điều này dùng trong phép **phi tinh** của sách Đài Loan, tức an Tứ Hóa theo năm xem hạn. Tác giả chưa nghiên cứu nên không dạy.' },
    { t: 'h', x: 'Bước 6a: các sao theo Can năm', i: 'sun' },
    { t: 'table', head: ['Can', 'Lộc Tồn', 'Khôi', 'Việt', 'Thiên Quan', 'Thiên Phúc', 'Lưu Hà', 'Thiên Trù', 'LN Văn Tinh', 'Triệt'], rows: [
      ['Giáp', 'Dần', 'Sửu', 'Mùi', 'Mùi', 'Dậu', 'Dậu', 'Tỵ', 'Tỵ', 'Thân Dậu'], ['Ất', 'Mão', 'Tý', 'Thân', 'Thìn', 'Thân', 'Tuất', 'Ngọ', 'Ngọ', 'Ngọ Mùi'],
      ['Bính', 'Tỵ', 'Hợi', 'Dậu', 'Tỵ', 'Tý', 'Mùi', 'Tý', 'Thân', 'Thìn Tỵ'], ['Đinh', 'Ngọ', 'Hợi', 'Dậu', 'Dần', 'Hợi', 'Thân', 'Tỵ', 'Dậu', 'Dần Mão'],
      ['Mậu', 'Tỵ', 'Sửu', 'Mùi', 'Mão', 'Mão', 'Tỵ', 'Ngọ', 'Thân', 'Tý Sửu'], ['Kỷ', 'Ngọ', 'Tý', 'Thân', 'Dậu', 'Dần', 'Ngọ', 'Thân', 'Dậu', 'Thân Dậu'],
      ['Canh', 'Thân', 'Ngọ', 'Dần', 'Hợi', 'Ngọ', 'Thìn', 'Dần', 'Hợi', 'Ngọ Mùi'], ['Tân', 'Dậu', 'Ngọ', 'Dần', 'Dậu', 'Tỵ', 'Mão', 'Ngọ', 'Tý', 'Thìn Tỵ'],
      ['Nhâm', 'Hợi', 'Mão', 'Tỵ', 'Tuất', 'Ngọ', 'Hợi', 'Dậu', 'Dần', 'Dần Mão'], ['Quý', 'Tý', 'Mão', 'Tỵ', 'Ngọ', 'Tỵ', 'Dần', 'Tuất', 'Mão', 'Tý Sửu']
    ], cap: 'Triệt không bao giờ ở Tuất Hợi. Tên đầy đủ là Triệt Lộ Không Vong.' },
    { t: 'h', x: 'Bước 6b: các sao theo Chi năm', i: 'moon' },
    { t: 'table', head: ['Tam hợp tuổi', 'Thiên Mã', 'Đào Hoa', 'Hoa Cái', 'Kiếp Sát'], rows: [
      ['Thân Tý Thìn', 'Dần', 'Dậu', 'Thìn', 'Tỵ'], ['Dần Ngọ Tuất', 'Thân', 'Mão', 'Tuất', 'Hợi'], ['Tỵ Dậu Sửu', 'Hợi', 'Ngọ', 'Sửu', 'Dần'], ['Hợi Mão Mùi', 'Tỵ', 'Tý', 'Mùi', 'Thân']
    ] },
    { t: 'note', tone: 'tip', title: 'Cách nhớ theo tam hợp tuổi', items: ['**Thiên Mã**: cung đối của chi nằm ở góc. Hợi Mão Mùi có Hợi ở góc, Mã ở Tỵ.', '**Hoa Cái**: chính là chi Tứ Mộ trong tam hợp. Thân Tý Thìn thì ở Thìn.', '**Kiếp Sát**: chi cuối cộng 1. Hợi Mão Mùi thì sau Mùi là Thân.', '**Đào Hoa**: chỉ ở Tý Ngọ Mão Dậu. Cùng cung Mộc Dục thì gọi là Tứ Bại, vì quá đào hoa.'] },
    { t: 'table', head: ['Sao', 'Bắt đầu, kể là năm Tý', 'Đếm đến năm sinh'], rows: [
      ['Thiên Đức', 'Dậu', 'Thuận'], ['Nguyệt Đức', 'Tỵ', 'Thuận'], ['Hồng Loan', 'Mão', 'Nghịch. Thiên Hỷ ở cung đối'], ['Long Trì', 'Thìn', 'Thuận'], ['Phượng Các', 'Tuất', 'Nghịch. Giải Thần cùng cung'],
      ['Thiên Khốc', 'Ngọ', 'Nghịch'], ['Thiên Hư', 'Ngọ', 'Thuận'], ['Thiên Tài', 'Cung Mệnh', 'Thuận'], ['Thiên Thọ', 'Cung Thân', 'Thuận']
    ], cap: 'Ví dụ năm Mão: cả Long Trì và Phượng Các đều tới Mùi.' },
    { t: 'table', head: ['Năm sinh', 'Cô Thần', 'Quả Tú'], rows: [['Hợi Tý Sửu', 'Dần', 'Tuất'], ['Dần Mão Thìn', 'Tỵ', 'Sửu'], ['Tỵ Ngọ Mùi', 'Thân', 'Thìn'], ['Thân Dậu Tuất', 'Hợi', 'Mùi']], cap: 'Cô Quả luôn tam hợp nhau.' },
    { t: 'kv', items: [
      ['Phá Toái', 'Tuổi Tý Ngọ Mão Dậu ở Tỵ. Dần Thân Tỵ Hợi ở Dậu. Thìn Tuất Sửu Mùi ở Sửu.'], ['Thiên Không', 'Cung ngay sau Thái Tuế theo chiều thuận.']
    ] },
    { t: 'h', x: 'Tuần: theo cả Can và Chi', i: 'door' },
    { t: 'table', head: ['Năm sinh', 'Dương lịch', 'Tuần ở'], rows: [
      ['Giáp Tý – Quý Dậu', '1924–1933, 1984–1993', 'Tuất Hợi'], ['Giáp Tuất – Quý Mùi', '1934–1943, 1994–2003', 'Thân Dậu'], ['Giáp Thân – Quý Tỵ', '1944–1953, 2004–2013', 'Ngọ Mùi'],
      ['Giáp Ngọ – Quý Mão', '1954–1963, 2014–2023', 'Thìn Tỵ'], ['Giáp Thìn – Quý Sửu', '1964–1973, 2024–2033', 'Dần Mão'], ['Giáp Dần – Quý Hợi', '1974–1983', 'Tý Sửu']
    ], cap: 'Mẹo: từ năm sinh đếm thuận đến Can Quý, hai Chi kế tiếp là Tuần. Tên đầy đủ là Tuần Trung Không Vong.' }
  ],
  remember: ['Đà La, Lộc Tồn, Kình Dương luôn liền nhau.', 'Thái Tuế luôn thuận, hai vòng kia tùy âm dương nam nữ.', 'Tứ Hóa theo Can năm.', 'Tuần là hai Chi thừa sau Can Quý.']
}

export default lesson
