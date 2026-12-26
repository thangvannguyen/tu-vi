import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'nganh-nghe-phu-hop',
  title: 'Xem ngành nghề phù hợp', sub: 'Làm chủ, làm chuyên môn, ăn nói, nghệ thuật hay ngành y?', i: 'c_quan', min: 14,
  goals: ['Biết bộ sao nào hợp kinh doanh, bộ nào nên làm chuyên môn.', 'Tra được dấu hiệu của nghề ăn nói, nghệ thuật, ngành y.', 'Phân biệt năng khiếu với nghề thật sự.'],
  blocks: [
    { t: 'lead', x: 'Xem nghề thì nhìn **Mệnh, Tài, Quan** (và Thân). Hỏi theo thứ tự: có hợp làm chủ không, nếu không thì hợp chuyên môn gì.' },
    { t: 'h', x: 'Kinh doanh, tự làm chủ', i: 'c_tai' },
    { t: 'table', head: ['Bộ sao', 'Nhận xét'], rows: [
      ['**Tử Phủ Vũ Tướng sáng** ở Mệnh, Tài, Quan', 'Lý tưởng nhất: kinh doanh lớn, giàu có. Đi làm thuê cũng là sếp lớn. Sao không sáng hết thì mức giàu giảm theo.'],
      ['**Cự Cơ ở Mão, Dậu gặp Song Hao**', 'Cách “cự phú”. Tư duy tốt, nhạy bén, ăn nói giỏi. Không có Song Hao thì kinh doanh bình thường; có Song Hao mới là dòng tiền ra vào lớn.'],
      ['**Sát Phá Tham sáng**', 'Quyết đoán, dám nghĩ dám làm, sáng tạo, uy tín. Không bằng hai cách trên nhưng ổn nếu đại vận tốt. **Hãm thì đừng kinh doanh**, rất dễ phá sản.'],
      ['**Thái Âm** ở Mệnh, Thân hoặc Tài', 'Thích kiếm tiền. Sáng thì kinh doanh được, thêm Thái Dương sáng càng tốt, hợp làm ăn trên nền chuyên môn. Hãm thì không đủ quyết liệt, nên lấy công làm lời.']
    ] },
    { t: 'note', tone: 'warn', title: 'Ba cách trên đều sợ Không Kiếp và Tuần Triệt', items: [
      'Không Kiếp hội về **Mệnh**: đời nhiều thử thách, gian nan.',
      'Hội về **Tài**: kiếm nhiều mà khó giữ. Cung Điền tốt thì nên chuyển tiền vào nhà đất.',
      'Hội về **Quan**: công việc hay trở ngại.',
      'Tuần, Triệt đưa cung về trung bình: Triệt ở tiền vận, Tuần ở hậu vận.'
    ] },
    { t: 'h', x: 'Làm chuyên môn', i: 'tool' },
    { t: 'p', x: 'Có thể làm thuê, hoặc tự làm chủ nho nhỏ, lấy công làm lời. Hợp với **Cơ Nguyệt Đồng Lương**, **Cự Nhật**, hoặc không thành bộ nhưng có Thiên Cơ, Thiên Tướng.' },
    { t: 'table', head: ['Sao đi với nhau', 'Nghề'], rows: [
      ['Vũ Khúc, Tham Lang', 'Kinh doanh, thương mại, bán hàng'],
      ['Hóa Lộc, Lộc Tồn, Thiên Mã', 'Thương mại, lưu động, phân phối'],
      ['Vũ Khúc, Thiên Phủ', 'Ngân hàng, tài chính'],
      ['Vũ Khúc, Tham Lang, Kình Dương, Thất Sát', 'Kỹ nghệ, công nghệ, IT'],
      ['Thiên Tướng, Thiên Y', 'Y học'],
      ['Thiên Y, Hóa Kỵ', 'Dược học'],
      ['Thiếu Âm, Thiếu Dương, Thái Âm, Thái Dương', 'Điện'],
      ['Thiên Cơ', 'Cơ khí, kỹ sư'],
      ['Long Trì, Phượng Các, Thái Âm; thêm Tấu Thư, Hồng Loan', 'Kiến trúc: Long Phượng là nhà cửa, cảnh trí; Thái Âm là bất động sản; Tấu Thư, Hồng Loan là hoa tay']
    ] },
    { t: 'h', x: 'Nghề ăn nói', i: 'mouth' },
    { t: 'p', x: 'Luật sư, diễn giả, giáo viên. Càng nhiều sao dưới đây hội về Mệnh, Thân thì càng giỏi nói, mỗi sao một kiểu:' },
    { t: 'kv', items: [
      ['Lưu Hà', 'Lưu loát, mạch lạc, lý luận vững, dễ thuyết phục. Ở cung hành Thủy thì phát huy hết.'],
      ['Bạch Hổ', 'Xét đoán giỏi, hùng hồn, kích động lòng người, có khiếu chính trị. Sâu sắc nhất khi đắc ở Dần, Thân, Mão, Dậu.'],
      ['Thiên Khốc, Thiên Hư', 'Đắc ở Tý, Ngọ: lời đanh thép, văn tài, khiếu chính trị. Hãm: nói sai ngoa, thiếu chín chắn.'],
      ['Thái Tuế', 'Lanh lợi, khéo mồm, nói nhiều, thích tranh biện.'],
      ['Tấu Thư', 'Nói ngọt, tế nhị, lọt tai, không mích lòng ai.'],
      ['Văn Xương, Văn Khúc', 'Học rộng, nói bằng tấm lòng, thu hút vì chân thành.'],
      ['Hóa Khoa', 'Uyên bác, có hệ thống, đúng kiểu sư phạm.'],
      ['Cự Môn', 'Đắc: hùng biện, giỏi chính trị, pháp lý, vận động quần chúng. Hãm: nói tào lao, nói ra bị ghét.']
    ] },
    { t: 'note', tone: 'key', x: 'Mệnh có đủ **Lưu Hà, Tấu Thư, Hóa Khoa, Xương Khúc** hội về: tài hùng biện bậc cao, có thể ở tầm quốc tế, lời nói lay chuyển được đám đông. Thêm chính tinh tốt đồng cung thì là bậc kỳ tài; thiếu chính tinh thì ảnh hưởng hẹp hơn, năng khiếu vẫn còn.' },
    { t: 'h', x: 'Nghệ thuật', i: 'pen' },
    { t: 'note', tone: 'key', title: 'Điều kiện chung', x: 'Nghề nào cũng phải có **Tấu Thư, Hồng Loan hoặc Thiên Cơ**. Không có thì chỉ là hiểu biết hay sở thích, chưa thành nghề.' },
    { t: 'table', head: ['Nghề', 'Các sao cần có ở Mệnh, Tài, Quan'], rows: [
      ['Văn thơ', 'Tả Hữu, Xương Khúc'],
      ['Nhạc', 'Đủ ba sao: Tấu Thư (tinh tế, ngón nghề), Hóa Lộc (sành điệu, biết thưởng thức), Phượng Các (lỗ tai). Thêm Xương Khúc càng hay; thêm sao khoa giáp thì dạy hoặc nghiên cứu nhạc.'],
      ['Ca múa nhạc', 'Long Phượng, Xương Khúc, Tấu Thư, Thiên Riêu'],
      ['Họa', 'Tấu Thư hoặc Thiên Cơ, cùng Hồng Loan (hoa tay); thêm Long Phượng cũng được. Tả Hữu, Long Phượng, Thai Tọa: vẽ giỏi.'],
      ['Thủ công mỹ nghệ', 'Tấu Thư, Hồng Loan'],
      ['Thêu, may, thời trang', 'Tấu Thư, Hồng Loan hoặc Thiên Cơ, cùng Kiếp Sát hoặc Thiên Hình'],
      ['Nấu ăn', 'Hóa Lộc, Tấu Thư, Hồng Loan, Thiên Trù, cùng Long Trì hoặc Hóa Kỵ'],
      ['Diễn viên, kịch, vũ', 'Các sao của nhạc và họa; thêm Đào Hoa, Vũ Khúc, Thiên Hỷ, Hỷ Thần càng hay. Hiển vinh khi các sao đắc và có Xương Khúc hay Thái Âm sáng; thêm Khôi Việt thì xuất chúng.'],
      ['Ca sĩ', 'Các sao của nghề kịch, cùng Phá Toái hoặc Phượng Các'],
      ['Thẩm mỹ', 'Đào Hoa, Hồng Loan với Mộc Dục hoặc Hoa Cái']
    ] },
    { t: 'h', x: 'Ngành y, chăm sóc sức khỏe', i: 'heart' },
    { t: 'p', x: 'Thường có **Bác Sĩ** hoặc **Thiên Y** ở Mệnh, Thân, Quan. Sao đi kèm gợi ý chuyên khoa:' },
    { t: 'table', head: ['Sao đi kèm', 'Chuyên khoa'], rows: [
      ['Thái Âm, Thái Dương', 'Mắt, thần kinh, tâm linh'],
      ['Tuế Phá', 'Răng'],
      ['Phượng Các, Long Trì, Phá Toái', 'Tai mũi họng'],
      ['Thiên Hình, Kiếp Sát', 'Giải phẫu, châm cứu'],
      ['Mộc Dục, Thai hoặc Đào Hoa, Hồng Loan', 'Phụ khoa, sản khoa'],
      ['Thiên Riêu, Kình Dương', 'Nam khoa'],
      ['Hỷ Thần', 'Trĩ'],
      ['Bạch Hổ, Địa Kiếp', 'Ung thư'],
      ['Thiên Mã hoặc Kình Dương, Đà La', 'Chỉnh hình'],
      ['Đào Hoa, Hồng Loan, Hoa Cái', 'Thẩm mỹ'],
      ['Hóa Kỵ, không có sao chuyên khoa', 'Đa khoa']
    ] },
    { t: 'p', x: 'Thêm Thái Tuế, Lưu Hà, Hóa Khoa, Xương Khúc thì có dạy và viết về y khoa. Thêm Khôi Việt thì nổi danh trong ngành.' }
  ],
  remember: ['Kinh doanh lớn: Tử Phủ Vũ Tướng sáng, hoặc Cự Cơ Mão Dậu gặp Song Hao.', 'Sát Phá Tham sáng làm ăn được, hãm thì đừng.', 'Cơ Nguyệt Đồng Lương, Cự Nhật hợp chuyên môn.', 'Nghệ thuật phải có Tấu Thư, Hồng Loan hoặc Thiên Cơ mới thành nghề.', 'Ngành y có Bác Sĩ hoặc Thiên Y.']
}

export default lesson
