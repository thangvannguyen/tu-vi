import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'ba-muoi-nap-am',
  title: 'Phụ lục: 60 hoa giáp và 30 nạp âm', sub: 'Tính Can Chi từ năm sinh, và tính tình từng nạp âm', i: 'dict', min: 18,
  goals: ['Đổi năm dương lịch ra Can Chi, ra mạng.', 'Đọc được nghĩa nạp âm của mình.', 'Biết đây chỉ là một yếu tố nhỏ.'],
  blocks: [
    { t: 'h', x: 'Từ năm ra Can Chi', i: 'calc' },
    { t: 'steps', items: [{ t: 'Can: nhìn số cuối của năm', x: '4 là Giáp, 5 là Ất… 3 là Quý.' }, { t: 'Chi: lấy năm trừ 1920 hoặc 1980, chia 12, xem số dư', x: 'Dư 4 là Tý, 5 là Sửu… 3 là Hợi.' }] },
    { t: 'example', i: 'pen', title: 'Năm 1983', x: 'Đuôi 3 là Quý. 1983 trừ 1980 còn 3 là Hợi. Vậy là Quý Hợi. Can, Chi thứ lẻ là dương, thứ chẵn là âm.' },
    { t: 'table', head: ['Chi', 'Giáp Ất', 'Bính Đinh', 'Mậu Kỷ', 'Canh Tân', 'Nhâm Quý'], rows: [['Tý Sửu, Ngọ Mùi', 'Kim', 'Thủy', 'Hỏa', 'Thổ', 'Mộc'], ['Dần Mão, Thân Dậu', 'Thủy', 'Hỏa', 'Thổ', 'Mộc', 'Kim'], ['Thìn Tỵ, Tuất Hợi', 'Hỏa', 'Thổ', 'Mộc', 'Kim', 'Thủy']], cap: 'Bảng trong sách in lệch vài ô Mộc, Hỏa, Thổ, trái với chính danh sách 30 nạp âm ở dưới (Mậu Tý là Tích Lịch **Hỏa**). Bảng này đã sửa theo danh sách.' },
    { t: 'fig', d: 'canChi', title: 'Tra năm sinh của bạn' },
    { t: 'note', tone: 'info', x: 'Nghĩa dưới đây là **một trong hàng trăm yếu tố**. Mệnh tốt thì hiện mặt hay, Mệnh xấu thì hiện mặt dở.' },
    { t: 'h', x: 'Kim', i: 'kim' },
    { t: 'table', head: ['Nạp âm', 'Hình ảnh', 'Tính người'], rows: [
      ['**Hải Trung Kim**: Giáp Tý, Ất Sửu', 'Vàng giấu dưới biển, như thai trong bụng mẹ', 'Kín như biển. Có khả năng mà thiếu sức xông pha, cần người đề bạt. Mệnh có sao thủ đoạn thì rất giỏi quyền thuật. Nữ giấu kín tình cảm. Giáp Tý phấn đấu hơn'],
      ['**Kim Bá Kim**: Nhâm Dần, Quý Mão', 'Vàng lá, yếu, làm trang sức', 'Phải học, phải có thầy giỏi mới thành. Cần Xương Khúc, Khoa. Quý Mão chống vận xấu tốt hơn'],
      ['**Bạch Lạp Kim**: Canh Thìn, Tân Tỵ', 'Vàng mới thành, ngọc chưa mài', 'Nên học chuyên môn, bươn chải để mài. Canh Thìn chính, Tân Tỵ mưu chước hơn'],
      ['**Sa Trung Kim**: Giáp Ngọ, Ất Mùi', 'Vàng trong cát, chưa đủ cứng', 'Dễ đầu voi đuôi chuột, cần kiên trì. Ất Mùi uyển chuyển hơn'],
      ['**Kiếm Phong Kim**: Nhâm Thân, Quý Dậu', 'Mũi kiếm, khí rất thịnh', 'Sắc bén, chí lớn, cương nghị. Hợp binh nghiệp, chính trị. Nhiều hung tinh thì hung bạo'],
      ['**Thoa Xuyến Kim**: Canh Tuất, Tân Hợi', 'Trang sức, công dụng đã xong', 'Suy nhược, dễ âm trầm hoặc khoe. Hợp buôn bán đồ cho nữ, hoặc nhờ vợ giàu']
    ] },
    { t: 'h', x: 'Thủy', i: 'thuy' },
    { t: 'table', head: ['Nạp âm', 'Hình ảnh', 'Tính người'], rows: [
      ['**Giản Hạ Thủy**: Bính Tý, Đinh Sửu', 'Nước lạch, lúc nông lúc sâu', 'Thực tế, sắc, có phần nhỏ nhen. Có Phục Binh, Phá Kiếp, Tử Phá, Linh Hỏa hãm thì hay lật lọng. Mệnh nhu nhược thì hoảng trước việc. Bính Tý mạnh hơn'],
      ['**Đại Khê Thủy**: Giáp Dần, Ất Mão', 'Suối lớn, thác đổ', 'Nhà chiến lược, nhìn rộng, nhưng tư tâm. Mệnh kém thì mơ mộng. Ất Mão mềm dẻo hơn'],
      ['**Trường Lưu Thủy**: Nhâm Thìn, Quý Tỵ', 'Sông dài chảy mãi', 'Chí lớn, ít tư lợi. Hay quên tiểu tiết, lỗ nhỏ đắm thuyền. Biết lo xa. Nhâm Thìn vững hơn'],
      ['**Thiên Hà Thủy**: Bính Ngọ, Đinh Mùi', 'Mưa tưới muôn vật', 'Thương người, hợp việc xã hội, tôn giáo. Cần thêm trí tuệ. Đinh Mùi linh hoạt hơn'],
      ['**Tuyền Trung Thủy**: Giáp Thân, Ất Dậu', 'Nước giếng sâu, không cạn', 'Tư tưởng sâu, việc làm kín, hơi lạnh. Phải dựa vào thời. Hợp tình báo. Sau trung niên giảm sức'],
      ['**Đại Hải Thủy**: Nhâm Tuất, Quý Hợi', 'Biển cả bao la', 'Anh hùng hoặc gian hùng, làm gì cũng dữ dội. Nhâm Tuất sáng suốt, phân minh. Quý Hợi khó hiểu, quyền biến giỏi']
    ] },
    { t: 'h', x: 'Mộc', i: 'moc' },
    { t: 'table', head: ['Nạp âm', 'Hình ảnh', 'Tính người'], rows: [
      ['**Tang Đố Mộc**: Nhâm Tý, Quý Sửu', 'Cây dâu vừa lớn đã bị chặt dùng', 'Bị động, rộng rãi, hay phải giúp người. Không hợp lãnh đạo, hợp công tác xã hội. Nhâm Tý ứng phó tốt hơn'],
      ['**Tùng Bách Mộc**: Canh Dần, Tân Mão', 'Cây tùng, cây bách, cực thịnh', 'Kỷ luật, nghị lực, muốn vượt thiên hạ. Mệnh xấu thì bất đắc chí. Tân Mão nhẫn nại hơn'],
      ['**Đại Lâm Mộc**: Mậu Thìn, Kỷ Tỵ', 'Cả rừng cây', 'Nhạy theo thời, thừa hành tốt, chỉ huy kém, ít cá tính riêng. Kỷ Tỵ chống vận xấu tốt hơn'],
      ['**Dương Liễu Mộc**: Nhâm Ngọ, Quý Mùi', 'Cây liễu lá rũ', 'Kín, thiếu chủ kiến, ngả theo gió, tình cảm phức tạp. Có sao trung kiên thì đáng tin. Nhâm Ngọ cứng hơn'],
      ['**Thạch Lựu Mộc**: Canh Thân, Tân Dậu', 'Cây lựu, dao búa khó đốn', 'Ít đổi chí hướng, hợp nghiên cứu, kém nhạy với biến động. Có sao gan dạ thì dám làm dám chịu, thiếu trí thì ngoan cố'],
      ['**Bình Địa Mộc**: Mậu Tuất, Kỷ Hợi', 'Cây mùa đông trơ cành, gốc còn', 'Tài hay ẩn, cần quý nhân biết dùng. Kỷ Hợi mẫn cán hơn']
    ] },
    { t: 'h', x: 'Hỏa', i: 'hoa' },
    { t: 'table', head: ['Nạp âm', 'Hình ảnh', 'Tính người'], rows: [
      ['**Tích Lịch Hỏa**: Mậu Tý, Kỷ Sửu', 'Lửa sấm sét', 'Nhanh, nhiệt tình, kỷ luật, thích việc lớn, càng loạn càng phát. Mệnh thường thì ham hư danh, dễ bị xúi'],
      ['**Lô Trung Hỏa**: Bính Dần, Đinh Mão', 'Lửa lò', 'Chí bao la, có danh khi đắc thế. Sát tinh hãm thì kiêu, thất bại vì nịnh. Thiếu trầm tĩnh'],
      ['**Phúc Đăng Hỏa**: Giáp Thìn, Ất Tỵ', 'Đèn đêm', 'Tài hoa mà không thích lộ mặt, cần đến thì rất được việc. Giáp Thìn mạnh hơn'],
      ['**Thiên Thượng Hỏa**: Mậu Ngọ, Kỷ Mùi', 'Lửa trên trời chiếu khắp', 'Công bằng, hào sảng, ưa danh tiếng. Kỷ Mùi nhu hòa, có lúc lạnh nhạt'],
      ['**Sơn Hạ Hỏa**: Bính Thân, Đinh Dậu', 'Hoàng hôn dưới núi', 'Hay lý luận, tự lợi, mưu lược chưa đủ, rối trước biến động'],
      ['**Sơn Đầu Hỏa**: Giáp Tuất, Ất Hợi', 'Mặt trời giữa trưa', 'Thâm trầm, giấu tài, gặp vận thì lên như cháy rừng, làm không biết mệt. Giáp Tuất linh hoạt hơn']
    ] },
    { t: 'h', x: 'Thổ', i: 'tho' },
    { t: 'table', head: ['Nạp âm', 'Hình ảnh', 'Tính người'], rows: [
      ['**Bích Thượng Thổ**: Canh Tý, Tân Sửu', 'Bùn trát vách, cần có khung', 'Dựa vào người mà thành, phải trải đời. Bao dung. Nhiều sát tinh thì đa nghi. Tân Sửu cứng hơn'],
      ['**Thành Đầu Thổ**: Mậu Dần, Kỷ Mão', 'Núi, nơi rồng nấp cọp ở', 'Trung thực, chất phác. Mệnh tốt thì chí lớn, lãnh đạo giỏi, coi nhẹ thành bại. Hợp thời bình'],
      ['**Sa Trung Thổ**: Bính Thìn, Đinh Tỵ', 'Phù sa theo sóng gió', 'Uyển chuyển, giỏi nắm thời cơ. Bính Thìn kiên trì hơn'],
      ['**Lộ Bàng Thổ**: Canh Ngọ, Tân Mùi', 'Đất ven đường, chưa nuôi được cây', 'Nóng, chính trực, chưa chín chắn. Học vấn như nước tưới đất. Hợp làm lý thuyết. Tân Mùi nhẫn nại hơn'],
      ['**Đại Dịch Thổ**: Mậu Thân, Kỷ Dậu', 'Đất rộng sông sâu', 'Có lòng làm việc ích chung, kiên trì, ít rối. Nhiều sát tinh thì hỏng việc'],
      ['**Ốc Thượng Thổ**: Bính Tuất, Đinh Hợi', 'Ngói lợp nhà, phải nung', 'Qua gian nan mới thành. Đi đường dễ thì như ngói chưa nung gặp nước. Bính Tuất dẻo dai hơn']
    ] }
  ],
  remember: ['Đuôi 4 là Giáp.', 'Nạp âm chỉ là một yếu tố nhỏ.', 'Hai tuổi cùng nạp âm vẫn khác sức.', 'Tính tình chính xem ở cung Mệnh.']
}

export default lesson
