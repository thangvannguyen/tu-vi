import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'mau-nguoi-van-tinh-hoa-cai-kinh-duong',
  title: 'Ba mẫu người: văn tinh, đài các, tay trắng làm nên', sub: 'Xương Khúc, Hoa Cái, Kình Dương ở Mệnh', i: 'user', min: 14,
  goals: ['Nhận ra ba mẫu người qua một, hai sao.', 'Phân biệt nét đẹp Đào Hoa với nét đẹp Xương Khúc.', 'Đọc Kình Dương ở từng nhóm cung.'],
  blocks: [
    { t: 'lead', x: 'Sách dành riêng phần này để tả con người, dễ nhớ hơn học từng câu phú. Nhớ rằng tả một mẫu người là tả nét nổi bật, còn phải xem cả lá số.' },
    { t: 'h', x: 'Văn tinh ám củng: Xương Khúc', i: 'pen' },
    { t: 'compare', cols: [
      { t: 'Văn Xương (Văn Quế)', i: 'course', tone: 'gold', items: ['Hành Kim', 'Văn học, sự cao quý'] }, { t: 'Văn Khúc (Văn Hoa)', i: 'pen', tone: 'blue', items: ['Hành Thủy', 'Nghệ thuật, sự xinh đẹp'] }
    ] },
    { t: 'p', x: 'Cả hai đắc ở Thìn Tuất Sửu Mùi Tỵ Hợi. Xương Khúc cùng cung, xung chiếu hay hợp chiếu Mệnh là cách này.' },
    { t: 'kv', items: [
      ['Đắc', 'Thông minh, hiếu học, công danh qua thi cử. Có khiếu văn, thơ, nhạc, kịch, điêu khắc, hội họa và **ngoại ngữ**. Hay học ngành văn chương, nhân văn.'], ['Gặp Đào Hồng Hỷ hay Long Phượng Tuế Tấu', 'Ca sĩ, nghệ sĩ, tài tử nổi danh.'],
      ['Hãm', 'Học dang dở nhưng khéo tay. Đan, may, thêu, dệt, thợ bạc, làm tóc: không giàu nhưng no ấm.'], ['Văn Khúc và Vũ Khúc đắc cùng thủ', '**Nhị Khúc vượng cung**: văn võ song toàn, thường có hai nghề ở hai lĩnh vực trái nhau mà bên nào cũng thành. Hợp nhất tuổi Giáp.'], ['Tham Hỏa ở Tứ Mộ thêm Văn Khúc đắc', 'Chức vị cao trong xã hội.']
    ] },
    { t: 'h3', x: 'Đẹp kiểu Đào Hoa và đẹp kiểu Xương Khúc' },
    { t: 'compare', cols: [
      { t: 'Đào Hoa', i: 'sparkle', tone: 'red', items: ['Đẹp lộ hết trên khuôn mặt, như hoa đã nở.', 'Lôi cuốn ngay phút đầu.', 'Tiếp xúc lâu có thể hơi thất vọng: nói năng kém duyên, hời hợt, suồng sã.'] },
      { t: 'Xương Khúc', i: 'lotus', tone: 'jade', items: ['Duyên hơn là đẹp, nhan sắc có thể chỉ trung bình.', 'Càng tiếp xúc càng bị thu hút: có học, có chiều sâu, nói khéo, lãng mạn.', 'Cũng đa tình nhưng tự kiềm chế được.'] }
    ] },
    { t: 'p', x: 'Nữ có Xương Khúc dù đắc hay hãm đều có nhan sắc, biết ăn mặc. Hãm thì dễ buông thả hơn, tình cảm nhiều nổi trôi. Thêm sát tinh thì khắc chồng con. Thêm Thiên Riêu thì mê tín, ưa đồng bóng. Thêm cả Hóa Kỵ thì rất kiều mị nhưng phóng túng, sách ghi là không thọ.' },
    { t: 'p', x: 'Nhìn chung đây là người thú vị để kết bạn, cộng tác và sống cùng, miễn lá số không quá tệ.' },
    { t: 'h', x: 'Người đài các: Hoa Cái', i: 'crown' },
    { t: 'p', x: 'Hoa Cái là cái lọng, hành Kim, còn gọi là Đài Các Tinh. Sách không ghi chỗ đắc hãm. Chỉ là sao nhỏ nhưng tạo nên nét riêng.' },
    { t: 'ul', items: [
      '**Ở Mệnh**: nét mặt thanh tú, vóc dáng thanh nhã, cư xử nhẹ nhàng, rất chú trọng bề ngoài. Chưng diện là nghệ thuật, cũng là nhu cầu, như con công thích múa.', '**Gặp Xương Khúc, Nguyệt, Đào Hồng Hỷ**: hợp quảng cáo, thời trang, diễn xuất. Người viết, vẽ, đàn thì phong cách nhẹ nhàng, lãng mạn.',
      '**Ở Di**: giống ở Mệnh, thêm nét ra ngoài được người trên kẻ dưới thương mến. Rất hợp việc giao tế.', '**Gặp Đào Hoa, Mộc Dục, Riêu**: lãng mạn quá trớn, thường là người có tiền, có quyền.', '**Nam**: cũng thích sửa soạn, tâm tính có phần nữ tính.',
      '**Tiền Cái hậu Mã**: trước Mệnh, Thân, Di hay Quan có Hoa Cái, sau có Thiên Mã. Lọng đi trước, ngựa theo sau, cảnh vinh quy bái tổ.'
    ] },
    { t: 'h', x: 'Bạch thủ thành gia: Kình Dương độc thủ', i: 'shield' },
    { t: 'p', x: 'Kình Dương hành Kim đới Hỏa, còn gọi là Dương Nhẫn, chủ sát phạt. Người cao gầy, mặt xương, quả quyết, gan dạ, việc gì cũng muốn mau. Nhiều mưu, nhiều tài nên cái tôi rất lớn. Hợp võ nghiệp hoặc kinh doanh kỹ nghệ.' },
    { t: 'table', head: ['Mệnh ở', 'Kình Dương là'], rows: [
      ['**Thìn Tuất Sửu Mùi**', 'Đắc. Nam nhiều sao tốt thì phát võ nghiệp. Gặp Tử Phủ thì phát kinh thương. Tuổi Tứ Mộ càng ứng.'], ['**Tý Ngọ Mão Dậu**', 'Không có sao tốt chế giải thì bệnh tật, tai họa, yểu.'],
      ['**Ngọ**', 'Mã đầu đới kiếm. Có Đồng, Nguyệt hay Khoa Quyền Lộc cùng cung: danh tướng trấn giữ biên cương. Nhưng thanh kiếm ấy cũng có ngày quay lại, như số Quan Vân Trường.'],
      ['**Dần Thân**', 'Tay làm hàm nhai, tệ nhất với tuổi Giáp, Mậu: có di sản cũng phá hết. Có sao tốt thì no ấm nhờ nghề thủ công, có sao chế giải thì trung vận, hậu vận có thể thành đại phú nhờ dệt, kim hoàn, điêu khắc.']
    ] },
    { t: 'ul', items: [
      'Đi với **Sát Phá Liêm Tham**: nên sự nghiệp trên chiến trường. Thêm Linh Hỏa, Kiếp Sát thì dễ sinh nghề tử nghiệp.', '**Tham Vũ ở Tứ Mộ** vốn là người thương trường, thêm Kình thì nghiêng về quân đội, giỏi tham mưu.',
      '**Hãm, không có sao tốt**: hung bạo, liều, xảo trá, dễ tai họa, bệnh, tù tội. Nhưng khéo tay. Gặp Nhật Nguyệt, Xương Khúc thì thành nghệ nhân điêu khắc, hội họa, trang trí, nữ trang.', 'Không có sao chế giải thì chủ trương “vô độc bất trượng phu”, thà mình phụ người.',
      '**Nữ, Mệnh ở Tứ Mộ**: đảm đang, dám nói dám làm, tay trắng giúp chồng dựng nghiệp. “Vượng phu ích tử” nên hiểu theo nghĩa ấy, còn tình cảm vợ chồng khó tránh xung khắc.',
      '**Nhật Nguyệt chỉ sợ Kình Đà**, không sợ Không Kiếp. Nhật Nguyệt là biểu tượng vợ chồng, gặp Kình Đà thì đau mắt, vợ chồng xung khắc, không có sao giải thì chia lìa.'
    ] },
    { t: 'note', tone: 'heart', title: 'Con đường chông gai', x: 'Người Kình Dương thành công từ hai bàn tay trắng. Lúc trẻ gian nan, đến trung vận hay hậu vận mới công thành danh toại.' }
  ],
  remember: ['Xương Khúc: học, nghệ thuật, duyên ngầm.', 'Hoa Cái: thanh nhã, được mến khi ra ngoài.', 'Kình Dương: đẹp ở Tứ Mộ.', 'Nhật Nguyệt sợ Kình Đà.']
}

export default lesson
