import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cach-kho',
  title: 'Bốn mẫu người gặp cách khó', sub: 'Nhật chìm đáy biển, Cự Kỵ, Thai Phục Vượng Tướng, Khốc Hư', i: 'alert', min: 17,
  goals: ['Nhận ra bốn mẫu người qua bộ sao.', 'Phân biệt do bản tính hay do hoàn cảnh.', 'Tìm sao giải trước khi nói điều nặng.'],
  blocks: [
    { t: 'lead', x: 'Cách khó cho biết **chỗ cần cẩn thận**. Mỗi mẫu người dưới đây đều có những sao làm nhẹ đi, và có người đi qua được.' },
    { t: 'h', x: 'Nhật trầm thủy bể: mặt trời chìm đáy nước', i: 'sun' },
    { t: 'p', x: 'Thái Dương thủ Mệnh ở **Tý, Hợi**.' },
    { t: 'kv', items: [
      ['Tính tình', 'Hiền, rộng lượng, nhân từ, đôi lúc cố chấp vì nghĩ ai cũng tốt như mình. Thông minh nhưng thiếu bền chí, gặp trở ngại dễ nản. Thanh cao, thích an nhàn, có khiếu thẩm mỹ, văn chương.'],
      ['Sức khỏe', 'Nhiều bệnh từ nhỏ: mắt, huyết áp, thần kinh yếu, đau đầu kinh niên. Lúc trẻ sống xa nhà thì khỏe dần, thọ hơn. Gặp Kình Đà, Thiên Hình, Kiếp Sát phải giữ mắt khỏi vật nhọn, dễ phải mổ.'],
      ['Sự nghiệp', 'Tài năng thiên phú nhưng khó gặp dịp. Thành quả hay do người khác hưởng: người soạn kế hoạch, tham mưu, cố vấn, nhà khoa học trong phòng thí nghiệm, nhạc sĩ ít tên tuổi hơn ca sĩ, người viết hộ hồi ký.'],
      ['Khéo tay', 'Nấu ăn, trang điểm, thêu, trang trí nhà. Có thêm Nguyệt, Xương Khúc, Khôi Việt, Đào Hồng Hỷ thì là nghệ sĩ thực tài, có khi mất rồi tác phẩm mới được biết.'],
      ['Nữ', 'Có nhan sắc phảng phất buồn, đa sầu đa cảm, hiền thục, đủ công dung ngôn hạnh. Thường gần cha hơn mẹ. Sách ghi là khắc chồng, tình duyên buồn nhiều hơn vui.']
    ] },
    { t: 'p', x: 'Không gặp hung tinh, ám tinh thì vẫn đủ ăn đủ mặc. Có sao tốt hoặc Tuần Triệt thì hậu vận an nhàn. Riêng tuổi **Bính, Đinh** hợp với Thái Dương ở Tý, vẫn phú quý. Các tuổi khác có tài mà bất đắc chí, như Tú Xương hay Cao Bá Quát.' },
    { t: 'h', x: 'Tỳ hà ngọc: Cự Môn gặp Hóa Kỵ', i: 'mouth' },
    { t: 'p', x: 'Cự Môn vừa là **cái miệng**, vừa là **viên ngọc**. Miếu vượng thì giàu sang, thông minh, hùng biện, hợp ngoại giao, dạy học, luật sư (nhất là khi có Bạch Hổ, Tuế Phá, Quan Phù). Hãm thì mở miệng ra là bị ghét, suốt đời thị phi.' },
    { t: 'table', head: ['Cự Môn', 'Hình ảnh'], rows: [['Ở Tý Ngọ', 'Ngọc còn trong đá'], ['Gặp Thái Dương', 'Ngọc lấp lánh dưới nắng'], ['Gặp Hóa Kỵ', 'Ngọc có vết']] },
    { t: 'p', x: 'Hóa Kỵ mang tính độc hiểm, ích kỷ, ghen tuông, tai tiếng, nông nổi, nhưng có một điểm tốt là **giữ được của**. Nam có Cự Kỵ thì nhiều thất bại, thị phi, dễ tai nạn xe cộ, sông biển. Nữ thì sách bàn nhiều về danh tiết:' },
    { t: 'table', head: ['Nữ có Cự Kỵ và', 'Nghĩa'], rows: [
      ['Cự miếu vượng, có sao đoan chính (Nhật, Tứ Đức) hay sao chế (Hóa Khoa, Thiên Hình)', 'Do **hoàn cảnh**. Hay bị hiểu lầm, bị xúc phạm, quấy rối. Ngọc sáng rơi xuống bùn.'],
      ['Thêm Thiên Hình, Kiếp Sát', 'Có thể phải mổ phụ khoa, hoặc tai nạn xe cộ, sông biển.'], ['Thêm Xương Khúc, Hồng Loan, Tham, Đào Hoa, Riêu', 'Do **bản tính**, hoàn cảnh chỉ đẩy thêm. Sung túc, có địa vị vẫn buồn vì tình, vì chồng con.'],
      ['Cự hãm, không Tuần Triệt, không sao đoan chính', 'Mới gặp ai cũng mến, lâu mới thấy chua ngoa, ghen tương, đố kỵ.']
    ] },
    { t: 'p', x: 'Cự Kỵ ở Mệnh, Phúc, Quan, Tài hay Phu đều nói tình cảm bất ổn, khó chỉ một mối tình hay một lần hôn nhân. Nguyên do thường là khắc khẩu (Cự Môn) và ghen tuông, ích kỷ (Hóa Kỵ).' },
    { t: 'h', x: 'Thai Phục Vượng Tướng', i: 'heart' },
    { t: 'p', x: 'Bộ sao nhỏ, nói về tình cảm và sinh nở, **không** nói về công danh. Phải đủ cả bốn sao.' },
    { t: 'kv', items: [['Thai', 'Bào thai, sinh đẻ, sự thay đổi mới.'], ['Phục Binh', 'Lừa gạt, âm mưu, gài bẫy.'], ['Đế Vượng', 'Cái lưng, số nhiều, hưng thịnh, sinh sôi.'], ['Tướng Quân hay Thiên Tướng', 'Người đàn ông.']] },
    { t: 'note', tone: 'warn', title: 'Phải rất thận trọng', x: 'Đây là lời đánh giá phẩm hạnh của một người, theo quan niệm xưa. Sống chung trước khi cưới từng là chuyện khó chấp nhận, ngày nay đã bình thường.' },
    { t: 'table', head: ['Nữ có bộ sao này và', 'Sách đọc là'], rows: [
      ['Có sao đoan chính hoặc sao chế', 'Sống chung trước rồi mới cưới. Hoặc hư thai nhiều lần (Thai, Phục Binh, Đế Vượng).'], ['Không sao chế, thêm Tham, Đào Hoa, Riêu, Mộc Dục', 'Có quan hệ với người khác trước khi lấy chồng, hoặc sống với nhau không cưới hỏi.'],
      ['Nhiều sát tinh như Không Kiếp, hoặc Phục Binh ở Mệnh, Di', 'Bị dụ dỗ, cưỡng ép, gài bẫy. **Là nạn nhân**, không phải lỗi của người ấy.'], ['Chỉ có Thai cùng Đào Hoa hay Hồng Loan', 'Sách ghi là sống chung trước khi cưới, dễ ngoại tình.'],
      ['Thai gặp Song Hao', 'Dễ hư thai.'], ['Thai gặp Lưu Hà, Hóa Kỵ', 'Dùng thuốc bỏ thai.'], ['Thai gặp Thiên Hình, Kiếp Sát', 'Nạo thai, hoặc sinh mổ.'], ['Thai, Riêu, thêm Đào Hoa', 'Đời phong trần, buông thả nếu không có sao chế.']
    ] },
    { t: 'ul', items: ['**Hạn gặp bộ này**, người đoan chính: có thể sinh con trong hạn ấy.', '**Hạn gặp bộ này**, người đa tình: nên thận trọng, tình cảm có khúc quanh có thể đổi cả cuộc sống. Thường ứng vào tiểu hạn.', '**Nam**: nặng về thể xác hơn tình cảm. Thêm Tham, Phá hãm, Không Kiếp, Quan Phù, Quan Phủ thì là Sở Khanh.'] },
    { t: 'p', x: 'So hai cách: **Cự Kỵ** nghiêng về hoàn cảnh, tai nạn. **Thai Phục Vượng Tướng** nghiêng về ý muốn của mình.' },
    { t: 'h', x: 'Khốc Hư: hai giọt nước mắt', i: 'moon' },
    { t: 'p', x: 'Hành Thủy, đắc ở Tý Ngọ Mão Dậu Mùi. Ở cung nào thì việc của cung ấy phải đổi bằng công sức:' },
    { t: 'table', head: ['Ở cung', 'Nghĩa'], rows: [['Quan', 'Lận đận, ba lần bại mới một lần nên.'], ['Tài', 'Đồng tiền đổi bằng mồ hôi, nước mắt.'], ['Phu Thê', 'Hôn nhân nhiều trở ngại.'], ['Tử Tức', 'Nuôi con cực, con lớn lại buồn vì con.'], ['Nô Bộc', 'Bạn bè, người giúp việc, người tình đều đem phiền muộn.']] },
    { t: 'p', x: '**Ở Mệnh**: hay lo, hay ốm, kín đáo, có phần cô độc như Vũ Khúc hay Đẩu Quân. Xung khắc với gia đình nhưng không trầm trọng. Là người thừa hành rất tốt, có trách nhiệm, tính kỹ, làm đến nơi đến chốn, có tài thuyết phục và nhạy về chính trị. Đi với Cự Nhật hay Tang Hổ thì là thầy giáo giỏi, nhà ngoại giao, chính khách.' },
    { t: 'note', tone: 'tip', title: 'Tiền trở hậu thành', x: 'Trước trở ngại, sau mới thành. Đặc tính này mạnh ở tiền vận rồi nhẹ dần. Chưa qua tiền vận thì đừng tính nhiều để khỏi thất vọng. Khốc Hư ở **Tý Ngọ**, nhất là Tý, là cách trước nghèo sau giàu.' },
    { t: 'h', x: 'Khi gặp cách khó trong lá số', i: 'steps' },
    { t: 'steps', items: [
      { t: 'Kiểm lại cho đủ', x: 'Có đủ bộ không? Sao đắc hay hãm?' }, { t: 'Tìm sao giải', x: 'Tuần, Triệt, Hóa Khoa, Thiên Lương, Quang Quý, Quan Phúc, Tứ Đức.' }, { t: 'Nhìn Mệnh, Thân, Phúc', x: 'Hai, ba cung này khá thì mức khó giảm hẳn.' }, { t: 'Nói thành việc làm', x: 'Chỉ ra điều cần giữ, đừng dán nhãn người nghe.' }
    ] }
  ],
  remember: ['Nhật Tý Hợi: có tài mà lâu được biết.', 'Cự Kỵ: ngọc có vết, giữ lời nói.', 'Thai Phục Vượng Tướng phải đủ bốn sao.', 'Khốc Hư: trước trở, sau thành.']
}

export default lesson
