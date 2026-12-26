import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'ba-vong-sao',
  title: 'Ba vòng sao: Thái Tuế, Trường Sinh, Bác Sĩ', sub: 'Thiên – Địa – Nhân trên mỗi cung', i: 'cycle', min: 11,
  goals: ['Biết ba vòng sao và cơ sở an của từng vòng.', 'Đọc được tính cách qua sao vòng Thái Tuế đóng ở Mệnh.', 'Biết ý nghĩa 12 sao vòng Trường Sinh và vòng Bác Sĩ.'],
  blocks: [
    { t: 'lead', x: 'Cung nào trên lá số cũng có đúng **một sao của mỗi vòng** trong ba vòng: Thái Tuế, Trường Sinh và Bác Sĩ (còn gọi vòng Lộc Tồn). Ba vòng này như khung xương nhỏ của mọi cung.' },
    { t: 'cards', cols: 3, items: [
      { i: 'sun', t: 'Vòng Bác Sĩ — yếu tố Thiên', x: 'An theo **Can** năm sinh (Can đại diện cho Trời).', tone: 'gold' },
      { i: 'tho', t: 'Vòng Thái Tuế — yếu tố Địa', x: 'An theo **Chi** năm sinh (Chi đại diện cho Đất). Thái Tuế luôn ở cung có Chi trùng Chi tuổi.', tone: 'jade' },
      { i: 'user', t: 'Vòng Trường Sinh — yếu tố Nhân', x: 'Dựa vào cung Mệnh (do tháng, giờ sinh quyết định).', tone: 'blue' }
    ] },
    { t: 'fig', d: 'ring', o: { ring: 'thaiTue', start: 0 }, title: 'Ba vòng sao trên lá số', cap: 'Chọn vòng và bấm vào một sao để xem ý nghĩa và nhóm tam hợp của nó.', wide: true },

    { t: 'h', x: 'Vòng Thái Tuế — tính khí và phẩm hạnh', i: 'user' },
    { t: 'p', x: 'Vòng quan trọng nhất trong ba vòng: cho biết **tính khí, phẩm hạnh** và nhịp thăng trầm của đời người. 12 sao theo thứ tự: Thái Tuế, Thiếu Dương, Tang Môn, Thiếu Âm, Quan Phù, Tử Phù, Tuế Phá, Long Đức, Bạch Hổ, Phúc Đức, Điếu Khách, Trực Phù. Chia thành 4 nhóm tam hợp:' },
    { t: 'table', head: ['Nhóm', 'Mệnh có một trong ba sao', 'Nét chung'], rows: [
      ['Chính phái', 'Thái Tuế · Quan Phù · Bạch Hổ', 'Chính trực, tốt bụng, thích giúp người, “thấy chuyện bất bình chẳng tha”; thường thuận lợi. Đây cũng là khi Mệnh nằm trong tam hợp tuổi.'],
      ['Thiên tả', 'Thiếu Dương · Tử Phù · Phúc Đức', 'Khôn ngoan hơn người, dễ lấn lướt. Đứng ở “ngã ba đường”: sống đúng thì gặp Tứ Đức, sống sai thì gặp Thiên Không (luôn đồng cung Thiếu Dương).'],
      ['Tả phái', 'Tuế Phá · Điếu Khách · Tang Môn', 'Hay bất mãn, than trách, nhìn tiêu cực. Có Thiên Mã hợp hành bản mệnh thì lại thành nghị lực vượt khó.'],
      ['Thiên hữu', 'Thiếu Âm · Long Đức · Trực Phù', 'Hiền, hay nhường nhịn, không thích hơn thua; dễ chịu thiệt nhưng thường được đền bù về sau.']
    ] },
    { t: 'h3', x: 'Sao vòng Thái Tuế đóng ở Mệnh' },
    { t: 'kv', items: [
      ['Thái Tuế', 'Tự hào, thấy mình có sứ mệnh với đời; chính trực, không thể làm điều sai trái. Cô độc, ít tri kỷ vì không ai hiểu mình.'],
      ['Quan Phù', 'Làm việc chính đáng, suy tính kỹ, biết tiến thoái, biết người biết ta, tế nhị. Giỏi lý luận, chinh phục người khác bằng lẽ phải.'],
      ['Bạch Hổ', 'Gắng sức theo đuổi mục tiêu đến cùng; nói thẳng, lời nói có uy.'],
      ['Thiếu Dương', 'Sáng suốt, khôn hơn người nên dễ sa chân, cần nghị lực lớn. Đồng cung hay chiếu có Hồng Loan thì quên mình gánh việc đời; đi với Đào Hoa thì ích kỷ. Đi đường chính thì ổn, đường tà rồi cũng mất hết.'],
      ['Tử Phù', 'Hơn người nhưng hay gặp trở ngại vì hành xử thiếu đạo đức; phải sống đúng Đạo mới thuận.'],
      ['Phúc Đức', 'Phải có đức độ thì mới đạt được ý nguyện.'],
      ['Tuế Phá', 'Bất mãn, muốn “quật ngược” tình thế.'],
      ['Điếu Khách', 'Bất mãn, hay phân trần, dùng lời lẽ để thuyết phục.'],
      ['Tang Môn', 'Bất mãn mà vẫn nặng lo toan; đa nghi, không thích đùa.'],
      ['Trực Phù', 'Hay chịu thiệt, công sức không được đền đáp xứng đáng.'],
      ['Thiếu Âm', 'Quá hiền, cả tin, dễ mủi lòng nên đôi khi bị lừa.'],
      ['Long Đức', 'Hiền lành an phận; bon chen không bằng ai nên quay về tu dưỡng — mà lại thuận.']
    ] },
    { t: 'note', tone: 'key', title: 'Đại vận khác tiểu vận', x: 'Đại vận rơi vào tam hợp có Thái Tuế (tam hợp tuổi) là **tốt nhất** về Thiên Thời ([bài #](#/hoc/nhap-mon/dai-van-10-nam)). Nhưng **tiểu vận 1 năm** gặp vòng Thái Tuế lại cần phòng: gặp Thái Tuế phòng thiệt thòi, gặp Quan Phù phòng thị phi, gặp Bạch Hổ phòng ốm đau tai nạn.' },

    { t: 'table', head: ['Ở ngay cung đại vận', 'Đắc thời kiểu nào'], rows: [['Thái Tuế', 'Một cách chính đáng'], ['Quan Phù', 'Nhờ biết tính toán'], ['Bạch Hổ', 'Trong vất vả làm việc']] },
    { t: 'note', tone: 'heart', title: 'Lời tác giả về nhóm Thiên hữu', x: 'Sách xưa ghi nhóm này là “thua thiệt, nhu nhược, bị lợi dụng”. Tác giả có Long Đức ở Mệnh và cho rằng nên sửa lại: không muốn hơn thua, sẵn sàng **nhường người một bước**. Bon chen không bằng ai nên tu tâm dưỡng tính, thế mà mọi chuyện lại thuận.' },

    { t: 'h', x: 'Vòng Trường Sinh — nhịp sống của một đời', i: 'seed' },
    { t: 'p', x: '12 sao mô tả vòng đời: **Trường Sinh** (khôn lớn) → **Mộc Dục** (dậy thì) → **Quan Đới** (lập nghiệp) → **Lâm Quan** (hãnh diện) → **Đế Vượng** (cực thịnh) → **Suy** → **Bệnh** → **Tử** → **Mộ** (chôn vùi) → **Tuyệt** (đứt đoạn) → **Thai** (tái sinh) → **Dưỡng** (bồi đắp). Mỗi sao chỉ ảnh hưởng khoảng 1–2% lên một cung, và **chỉ xét sao đóng tại cung**, không xét tam phương tứ chính.' },
    { t: 'h3', x: 'Sao vòng Trường Sinh đóng ở Mệnh' },
    { t: 'kv', items: [
      ['Tràng Sinh', 'Khỏe mạnh, ít tai nạn, ra đời ở bậc khá.'],
      ['Mộc Dục', 'Nhiều hy vọng để làm việc mà tiến lên.'],
      ['Quan Đới', 'Học hành đỗ đạt.'],
      ['Lâm Quan', 'Ra làm quan.'],
      ['Đế Vượng', 'Trạng thái tốt nhất, đóng ở đâu tốt ở đó.'],
      ['Suy', 'Giảm sút sau khi đã lên cao; tốt xấu còn tùy các yếu tố khác.'],
      ['Bệnh', 'Cuộc đời suy kém, hoặc bệnh hoạn.'],
      ['Tử', 'Suy kém nhiều, thấy đời chẳng còn nghĩa lý.'],
      ['Mộ', 'Ở yên, không vùng dậy được. Chọn ở ẩn, theo Đạo thì lại là hạnh phúc.'],
      ['Tuyệt', 'Đời trong bóng tối, ít ai biết đến. Theo đường Đạo thì không hẳn xấu.'],
      ['Thai', 'Hé mầm phát triển.'],
      ['Dưỡng', 'Được tốt để tu tâm dưỡng tính.']
    ] },
    { t: 'table', head: ['Mệnh thuộc tam hợp', 'Ý nghĩa'], rows: [
      ['Sinh – Vượng – Mộ', 'Sống đàng hoàng ngay thẳng, cuối đời yên ổn.'],
      ['Dục – Suy – Tuyệt', 'Ham sống vội, chạy theo cám dỗ, dễ uổng phí một đời.'],
      ['Đới – Bệnh – Thai', 'Trải qua đủ thăng trầm, lên rồi xuống như giấc mộng.'],
      ['Quan – Tử – Dưỡng', 'Có lên có xuống nhưng vẫn giữ phong cách, “giấy rách phải giữ lấy lề”.']
    ] },
    { t: 'note', tone: 'info', x: 'Tên sao như Tử, Mộ, Tuyệt nghe đáng sợ nhưng **không mang nghĩa chết chóc**. Mộ ở Mệnh nếu chọn sống ẩn dật, tu dưỡng thì lại là hạnh phúc; Tuyệt là ít được biết đến, không hẳn xấu.' },

    { t: 'h', x: 'Vòng Bác Sĩ (Lộc Tồn)', i: 'quote' },
    { t: 'p', x: 'Bắt đầu từ sao Bác Sĩ — luôn đồng cung Lộc Tồn nên còn gọi là vòng Lộc Tồn. Có một câu vè giúp nhớ thứ tự và ý nghĩa 12 sao:' },
    { t: 'quote', x: 'Bác Sĩ thông minh, Lực Sĩ quyền, Thanh Long hỉ khí, Tiểu Hao tiền, Tướng Quân uy vũ, Tấu Thư phúc, Phi Liêm khẩu thiệt, Hỉ Thần diên, Bệnh Phù bệnh tật, Hao phá sản, Phục Binh, Quan Phủ lắm chuyện phiền.', by: 'Câu vè truyền miệng' },
    { t: 'table', head: ['Sao', 'Nghĩa', 'Sao', 'Nghĩa'], rows: [
      ['Bác Sĩ', 'Thông minh, có quyền, thi đậu, học cao', 'Phi Liêm', 'Hình sát, cô đơn'],
      ['Lực Sĩ', 'Quyền thế, mạnh mẽ', 'Hỷ Thần', 'Vui mừng, điều lành, lợi cưới hỏi'],
      ['Thanh Long', 'Vui, có tài lộc, đổi hạn xấu thành tốt', 'Bệnh Phù', 'Bệnh tật, tai họa'],
      ['Tiểu Hao', 'Hao tốn ít', 'Đại Hao', 'Hao tốn nhiều'],
      ['Tướng Quân', 'Võ tướng, oai quyền', 'Phục Binh', 'Bị mắc mưu, bị làm hại'],
      ['Tấu Thư', 'Hay chữ, việc văn phòng', 'Quan Phủ', 'Hình thương, kiện cáo']
    ], cap: 'Chữ “diên” của Hỷ Thần trong câu vè không rõ nghĩa; có tài liệu hiểu là lừng khừng, chưa kiểm chứng.' },
    { t: 'table', head: ['Mệnh thuộc tam hợp', 'Hình dung'], rows: [
      ['Bác Sĩ (Lộc Tồn) – Tướng Quân – Bệnh Phù', 'Quang minh, nhân hậu, hiên ngang; dù có lúc suy vẫn giữ được danh dự.'],
      ['Lực Sĩ (Kình Dương) – Tấu Thư – Đại Hao', 'Kẻ ăn no vác nặng, cố học hỏi cũng khó đi đến đâu. Sức hơn người nhưng kiêu căng, lạm dụng thì dễ suy sụp, nguy hiểm.'],
      ['Quan Phủ (Đà La) – Hỷ Thần – Tiểu Hao', 'Lầm lì, ra vẻ hào phóng mà cũng nhỏ nhoi, dễ bị thiên hạ đàm tiếu; chịu hy sinh lúc đầu thì về sau được đền bù.'],
      ['Thanh Long – Phi Liêm – Phục Binh', 'Gặp vận may, làm việc như vũ bão nhưng chỉ nhất thời; hưởng mà không xây thêm thì dễ nguy.']
    ] },
    { t: 'link', href: '#/tra-cuu', i: 'dict', title: 'Tra từng sao trong Từ điển', x: 'Mỗi sao của ba vòng đều có trang riêng: hành, tính chất, ý nghĩa.' }
  ],
  remember: ['Mỗi cung có đúng 1 sao của mỗi vòng: Thái Tuế (Địa), Trường Sinh (Nhân), Bác Sĩ (Thiên).', 'Vòng Thái Tuế quan trọng nhất: cho biết tính khí, phẩm hạnh.', 'Thái Tuế – Quan Phù – Bạch Hổ ở Mệnh: chính phái, chính trực.', 'Đại vận gặp tam hợp Thái Tuế là tốt; tiểu vận gặp Thái Tuế, Quan Phù, Bạch Hổ thì nên phòng.', 'Sao vòng Trường Sinh chỉ xét tại cung, mỗi sao chỉ ảnh hưởng 1–2%.']
}

export default lesson
