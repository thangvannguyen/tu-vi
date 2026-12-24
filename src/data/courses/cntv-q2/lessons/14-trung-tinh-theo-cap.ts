import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'trung-tinh-theo-cap',
  title: 'Trung tinh: đọc theo cặp', sub: '18 sao mạnh, 34 sao vừa và những cặp sao tốt', i: 'stars', min: 15,
  goals: ['Phân biệt trung tinh mạnh, trung tinh vừa và phụ tinh nhỏ.', 'Hiểu Tả Hữu, Xương Khúc, Khôi Việt khác nhau ra sao.', 'Biết khi nào Lộc Tồn bền, khi nào không.'],
  blocks: [
    { t: 'lead', x: 'Quyển Căn Bản chỉ chia chính tinh và phụ tinh. Quyển Chuyên Sâu tách thêm một tầng ở giữa là **trung tinh**, vì có những phụ tinh nặng hơn hẳn các phụ tinh khác.' },
    { t: 'fig', d: 'bars', o: { rows: [['Chính tinh', 80, 'gold', '70–80%'], ['Trung tinh mạnh: 18 sao', 45, 'jade', '30–50%'], ['Trung tinh vừa: 34 sao', 22, 'blue', '15–25%'], ['Phụ tinh nhỏ', 6, 'red', 'vài %']], max: 80 }, title: 'Mức ảnh hưởng lên một cung', cap: 'Các mức này không cần cộng lại bằng 100%.' },
    { t: 'h', x: 'Danh sách hai tầng trung tinh', i: 'layers' },
    { t: 'table', head: ['Tầng', 'Các sao'], rows: [
      ['**Mạnh** (18)', 'Tứ Hóa: Lộc, Quyền, Khoa, Kỵ. Lục cát tinh: Khôi, Việt, Xương, Khúc, Tả, Hữu. Lộc Tồn, Thiên Mã. Lục sát tinh: Không, Kiếp, Kình, Đà, Linh, Hỏa.'],
      ['**Vừa, tốt** (22)', 'Đào Hoa, Hồng Loan, Thiên Hỷ, Tam Thai, Bát Tọa, Thai Phụ, Phong Cáo, Long Trì, Phượng Các, Thiếu Âm, Thiếu Dương, Giải Thần, Thiên Giải, Địa Giải, Ân Quang, Thiên Quý, Thiên Quan, Thiên Phúc, và Tứ Đức: Thiên, Nguyệt, Long, Phúc.'],
      ['**Vừa, không tốt** (12)', 'Thiên Hình, Thiên Riêu, Thiên Không, Thiên Khốc, Thiên Hư, Tang Môn, Bạch Hổ, Đại Hao, Tiểu Hao, Cô Thần, Quả Tú. Sách in Thiên Không hai lần nên thực ra là 11 tên.']
    ] },
    { t: 'note', tone: 'info', title: 'Sách Trung Quốc gọi là sao Giáp, sao Ất', items: ['**Sao Giáp**: 14 chính tinh và 18 trung tinh mạnh, tổng 32 sao.', '**Sao Ất**, 31 sao, theo *Tử vi đẩu số toàn thư*. 16 cát tinh: Hồng, Hỷ, Thai, Tọa, Thai Phụ, Phong Cáo, Giải Thần, Quang, Quý, Thiên Tọa, Tài, Thọ, Quan, Phúc, Long, Phượng.', '15 hung tinh: Hình, Riêu, Âm Sát, Thương, Sứ, Khốc, Hư, Thiên Nguyệt, Cô, Quả, Phi Liêm, Phá Toái, Thiên Không, Hoa Cái, Uy Trì.', 'Tử Vi Việt Nam không có Thiên Tọa, Âm Sát, Thiên Nguyệt, Uy Trì. Danh sách của Nguyễn Phát Lộc cũng gần giống vậy.'] },
    { t: 'p', x: 'Tuần, Triệt ảnh hưởng lớn nhưng không hẳn là sao, nên không nằm trong các danh sách này.' },
    { t: 'h', x: 'Mỗi sao một câu', i: 'pen' },
    { t: 'kv', items: [
      ['Văn Xương', 'Văn chương, đẹp đẽ.'], ['Văn Khúc', 'Hay chữ, thi đậu cao.'],
      ['Khôi, Việt', 'Công danh, giỏi giang, làm nên việc.'], ['Tả, Hữu', 'Được giúp đỡ.'],
      ['Thiên Mã', 'Làm việc lớn. Chiếu cung Điền mà đắc thì rất nhiều ruộng đất.'], ['Lộc Tồn', 'Chức tước, lợi lộc, lộc trời cho.'],
      ['Ân Quang, Thiên Quý', 'Quang là sáng suốt. Quý là vinh hiển, quyền quý.'], ['Thai, Tọa', 'Vinh hiển, nhàn nhã, quý.'],
      ['Long, Phượng', 'Sang trọng, như ở lầu son gác tía.'], ['Hóa Lộc, Quyền, Khoa', 'Lợi lộc. Quyền thế. Thi đậu, học cao.'],
      ['Hóa Kỵ', 'Trắc trở, bị ám hại.'], ['Đào Hoa', 'Đẹp, đào hoa, nhiều vợ hay chồng.'],
      ['Hồng Loan, Thiên Hỷ', 'Hồng là may mắn, có duyên, có hậu. Hỷ là vui vẻ, trẻ trung.'], ['Thiên Phúc', 'Phúc trời cho, nhiều người quý mến.'],
      ['Phong Cáo', 'Hàm tước, ban thưởng.'], ['Không, Kiếp', 'Hung bạo, gan lỳ, nghèo.'],
      ['Kình, Đà', 'Kình là cây kích, chết bất đắc vì tai nạn. Đà là hoạn họa, thất lợi.'], ['Hỏa, Linh', 'Hỏa là cháy nhà, tán tài. Linh là điện, sấm sét.'],
      ['Thiên Không', 'Có đó mất đó.'], ['Thiên Hình', 'Tù tội, hình án, mổ xẻ.'],
      ['Cô, Quả', 'Cô đơn, hiếm hoi, thích ẩn, ngại giao thiệp.'], ['Ba sao Giải', 'Giải nạn.'],
      ['Khốc, Hư', 'Khốc là than khóc, buồn rầu. Hư là hư hao, buồn.']
    ] },
    { t: 'note', tone: 'tip', x: 'Nhật, Nguyệt hãm mà gặp Đào Hoa, Hồng Loan, Thiên Hỷ thì sáng ra.' },
    { t: 'h', x: 'Thực lực quan trọng hơn vinh hoa', i: 'scale' },
    { t: 'cards', cols: 3, items: [
      { t: 'Nhật Nguyệt', i: 'sun', tone: 'gold', x: 'Thông minh, sáng suốt.' },
      { t: 'Tả Hữu', i: 'users', tone: 'jade', x: 'Tài quán xuyến.' },
      { t: 'Thiên Mã', i: 'compass', tone: 'blue', x: 'Ý chí, nghị lực.' }
    ] },
    { t: 'p', x: 'Chỉ cần có **một** trong ba bộ thực lực này đã hơn hẳn bộ ba Hóa. **Khoa Quyền Lộc** như gấm thêu hoa, là người có vận hội tốt, nhưng đừng trông chờ. Không có thì lo bồi đắp phúc. Có mà ỷ lại, tư lợi, tiêu hết phúc thì kết cục về sau rất tối.' },
    { t: 'p', x: '**Tứ Linh** (Long, Phượng, Hổ, Cái) chỉ tư cách của người chính phái, tức cái sang, cái quý. Chưa chắc đã đem lại công danh, tài lộc.' },
    { t: 'h', x: 'Tả Phù, Hữu Bật', i: 'users' },
    { t: 'p', x: 'Nghĩa đen là tay trái, tay phải: những người tay chân. **Chủ tốt thì giúp cho tốt thêm, chủ xấu thì hùa vào cho xấu thêm.**' },
    { t: 'table', head: ['Tả Hữu đi cùng', 'Thành người'], rows: [
      ['Long Phượng', 'Chính nhân, việc gì cũng giỏi.'], ['Long Phượng, Không Kiếp', 'Chính nhân có tài mà không được dùng.'],
      ['Tuế Phá', 'Tài hơn người nhưng thất chí.'], ['Tuế Phá, Không Kiếp', 'Kẻ bất lương nhiều thủ đoạn.']
    ] },
    { t: 'p', x: 'Hai sao cũng khác nhau: **Hữu Bật** đi từ chỗ tối ra chỗ sáng, quật cường, tranh đấu bằng thực lực. **Tả Phù** là bạch diện thư sinh, người trợ tá trung thành.' },
    { t: 'h', x: 'Văn Xương, Văn Khúc', i: 'pen' },
    { t: 'table', head: ['Xương Khúc đi cùng', 'Kết quả'], rows: [
      ['Tử Phủ Vũ Tướng', 'Rất đẹp, văn võ toàn tài.'],
      ['Cơ Nguyệt Đồng Lương', 'Văn tinh gặp văn tinh, đồng tâm nhất trí.'],
      ['Sát Phá Tham', 'Tối kỵ: không chứng nọ cũng tật kia. Thêm sát tinh thì thành tựu lớn lại giảm thọ.']
    ] },
    { t: 'compare', cols: [
      { t: 'Văn Xương: người thầy', i: 'course', tone: 'gold', items: ['Tên một học giả được phong Đế quân về văn học.', 'Cả một nền văn học, bao gồm cả Văn Khúc.', 'Sao đi kèm: Ân Quang, phần thưởng vinh dự.'] },
      { t: 'Văn Khúc: người trò', i: 'pen', tone: 'blue', items: ['Khúc là một đoạn: bản đàn, bài thơ, vở kịch.', 'Một khoa mỹ thuật.', 'Sao đi kèm: Thiên Quý, một bảo vật.'] }
    ] },
    { t: 'p', x: 'Mệnh hay Thân có một trong hai sao đã là có dòng dõi nhà nho. Sinh **giờ âm** thì Xương Khúc tam hợp, thầy trò cùng ra sức. Sinh **giờ dương** thì Văn Khúc ở thế nghịch, nhưng vẫn cử Thai Phụ, Phong Cáo thay mặt đề cao Văn Xương.' },
    { t: 'p', x: 'Thai Tọa, Quang Quý là thuộc hạ của Tả Hữu, Xương Khúc, cũng như Đẩu Quân là phụ tá của Thái Tuế.' },
    { t: 'h', x: 'Thiên Khôi, Thiên Việt', i: 'crown' },
    { t: 'p', x: 'Xương Khúc nghiêng về nghệ thuật, Khôi Việt nghiêng về **hành động thực tế**, làm được việc. Cả hai là quý nhân. Cung nào có thì cung ấy được giúp, được giải bớt hung họa.' },
    { t: 'compare', cols: [
      { t: 'Thiên Khôi', i: 'sun', tone: 'gold', items: ['Còn gọi là Thiên Ất Quý Nhân.', 'Dương Hỏa. Hợp người sinh ngày, tuổi dương.'] },
      { t: 'Thiên Việt', i: 'moon', tone: 'blue', items: ['Còn gọi là Ngọc Đường Quý Nhân.', 'Âm Hỏa. Hợp người sinh đêm, tuổi âm.'] }
    ] },
    { t: 'p', x: 'Cung Tài có Khôi Việt một thủ một chiếu thì kiếm tiền giỏi. Ở Mệnh thì là con trưởng hoặc **đoạt trưởng**: con thứ nhưng anh chị cả mất hay đi xa nên phải gánh vai trưởng, hoặc là người có tiếng nói nhất nhà.' },
    { t: 'h', x: 'Long Trì, Phượng Các', i: 'sparkle' },
    { t: 'p', x: 'Thìn và Tuất là nơi xuất phát của ba bộ: Long Phượng theo năm, Tả Hữu theo tháng, Xương Khúc theo giờ, dương đi thuận, âm đi nghịch. Tuất thuộc phía Tây (Kim) khắc phía Đông (Mộc), nên Phượng Các, Hữu Bật, Văn Xương đi từ Tuất đều trội hơn Long Trì, Tả Phù, Văn Khúc.' },
    { t: 'p', x: 'Long Phượng là bộ mặt của tam hợp Thái Tuế. Người tuổi âm mới đủ bốn sao Long Phượng Hổ Cái, quý cách của người được giao trách nhiệm cao cả. Người tuổi dương chỉ có ba, vì Phượng Các đã nhường cho phía Tuế Phá.' },
    { t: 'h', x: 'Lộc Tồn: khi nào lộc bền?', i: 'c_tai' },
    { t: 'p', x: 'Lộc trời cho. Chữ Tồn còn có nghĩa là chứa dồn, cô đọng, thiên về tinh thần hơn vật chất, giống Thiên Quan, Thiên Phúc, Thiên Khôi. Có sách cho rằng Lộc Tồn hoặc cho lộc, hoặc giải họa.' },
    { t: 'table', head: ['Tuổi', 'Lộc Tồn ở', 'Chi được hưởng lâu dài'], rows: [
      ['**Giáp**', 'Dần', 'Dần, Ngọ, Tuất'], ['**Ất**', 'Mão', 'Hợi, Mão, Mùi'], ['Bính, Mậu', 'Tỵ', '–'], ['Đinh, Kỷ', 'Ngọ', '–'],
      ['**Canh**', 'Thân', 'Thân, Tý, Thìn'], ['**Tân**', 'Dậu', 'Tỵ, Dậu, Sửu'], ['Nhâm', 'Hợi', '–'], ['Quý', 'Tý', '–']
    ], cap: 'Đáng chú ý nhất là Lộc Tồn ở Dần, Mão, Thân, Dậu.' },
    { t: 'p', x: 'Nguyên tắc là Lộc Tồn phải nằm trong **tam hợp tuổi**, nhất là ngay cung tuổi, thì lộc mới dồi dào bền bỉ, bớt tai nạn. Lộc Tồn ở Mệnh hay chiếu Mệnh mà ngoài tam hợp tuổi thì có nhưng không bền. Nhị hợp với Mệnh cũng ảnh hưởng, nhưng ít hơn.' },
    { t: 'p', x: 'Lộc Tồn luôn tam hợp với Tướng Quân và Bệnh Phù:' },
    { t: 'kv', items: [
      ['Mệnh ở cung có Lộc Tồn', 'Tài lộc yên bình, hạnh phúc.'],
      ['Mệnh ở cung có Tướng Quân', 'Được thêm lộc và Quốc Ấn: oai dũng, anh hùng, tranh đấu.'],
      ['Mệnh ở cung có Bệnh Phù', 'Vẫn có lộc nhưng yếu, lộc bị bệnh.'],
      ['Lộc Tồn ở Tứ Sinh', 'Phải sống vị tha.'], ['Lộc Tồn ở Tứ Chính', 'Phải ăn ở cho hợp Đạo.']
    ] },
    { t: 'note', tone: 'heart', title: 'Kho báu gửi nhờ', x: 'Lộc Tồn là kho báu Tạo hóa chọn mặt gửi vàng. Người giữ phải làm trọn bổn phận. Lạm dụng thì tiền tích lũy cũng thành mây khói.' },
    { t: 'h', x: 'Cô Quả khác Đẩu Quân', i: 'user' },
    { t: 'p', x: 'Cô Thần chỉ ở Tứ Sinh, Quả Tú chỉ ở Tứ Mộ. Hai sao nói cảnh đơn chiếc của ba nhóm Tuế Phá, Thiếu Âm, Thiếu Dương. **Tam hợp Thái Tuế không bao giờ có Cô Quả**, vì người Thái Tuế sinh ra để làm việc chung, được nhiều người mến, nhất là tuổi Tứ Mộ mệnh Kim.' },
    { t: 'compare', cols: [
      { t: 'Cô Quả', i: 'user', tone: 'red', items: ['Luôn ở cảnh không đắc ý.', 'Vì thế mà hành động khắc nghiệt, bị coi là ích kỷ.'] },
      { t: 'Đẩu Quân', i: 'scale', tone: 'gold', items: ['Đặc tính của Thái Tuế: khẳng khái, nghiêm nghị.', 'Đẩu là cái đấu để đo: cẩn thận, đúng mức. Sách Trung Quốc gọi là Nguyệt Tướng.'] }
    ] },
    { t: 'ul', items: ['Nhóm Thiếu Dương tuổi Tứ Mộ: không muốn phiền ai, thông minh, nếu sớm tỉnh thức mà có Cô Quả thì dễ đi tu, tu tại gia hoặc sống ẩn dật.', 'Tuổi Nhâm, Quý, hoặc mệnh Thủy, khi hạn gặp Cô Quả thường bị kìm hãm, khó khăn.'] }
  ],
  remember: ['18 trung tinh mạnh, 34 trung tinh vừa.', 'Tả Hữu giúp cả tốt lẫn xấu.', 'Xương Khúc kỵ Sát Phá Tham.', 'Lộc Tồn trong tam hợp tuổi mới bền.']
}

export default lesson
