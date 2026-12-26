import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'su-hinh-thanh-cac-sao',
  title: 'Các sao từ đâu mà có?', sub: 'Lời giải của Đằng Sơn: Tử Vi như một bài toán cân bằng', i: 'sparkle', min: 14,
  goals: ['Hiểu vì sao có đúng 14 chính tinh.', 'Biết sao trợ và sao phá được đặt ra để cân nhau.', 'Thấy ba vòng sao là Thiên, Địa, Nhân.'],
  blocks: [
    { t: 'lead', x: 'Tử Vi là khoa học hay mê tín? Tác giả tin đó là **công thức**. Muốn xem được chỉ cần có duyên và đầu óc bình thường trở lên, không cần ai nhập, không cần thờ tổ. Tin mù quáng mới là mê tín.' },
    { t: 'p', x: 'Bài này kể lại những ý tác giả tâm đắc trong bộ Tử Vi Hoàn Toàn Khoa Học của Đằng Sơn, một tiến sĩ hóa học. Phần chứng minh bằng toán rất khó, tác giả cũng không theo hết. Đọc để biết, **không hiểu cũng không ảnh hưởng đến việc luận lá số**.' },
    { t: 'h', x: 'Bốn đế tinh', i: 'crown' },
    { t: 'compare', cols: [
      { t: 'Thái Dương, Thái Âm', i: 'sun', tone: 'blue', items: ['Có thật: mặt trời, mặt trăng.', 'Hoàn cảnh vũ trụ bên ngoài trái đất.', 'Ảnh hưởng gián tiếp, về tinh thần.', 'Chi phối nhóm tĩnh: Lương, Cự, Đồng, Cơ.'] },
      { t: 'Tử Vi, Thiên Phủ', i: 'crown', tone: 'gold', items: ['Không giống ngôi sao thật nào ta quen biết.', 'Hoàn cảnh trên mặt đất.', 'Ảnh hưởng trực tiếp, về vật chất.', 'Chi phối nhóm động: Liêm, Vũ, Tướng, Sát, Phá, Tham.'] }
    ] },
    { t: 'p', x: 'Tử Vi luôn đứng trước Thái Dương 3 cung, nên không bao giờ gặp Thái Dương qua tam hợp, xung chiếu hay nhị hợp. Như ông vua đứng ngoài ảnh hưởng của mặt trời, vì vậy Tử Vi được coi là **cao quý nhất**. Hầu hết sách Việt Nam chỉ coi Tử Phủ là đế tinh. Một số sách phái Trung Châu ở Hồng Kông coi cả Âm Dương là đế tinh.' },
    { t: 'h', x: 'Vì sao có 14 chính tinh?', i: 'calc' },
    { t: 'steps', items: [
      { t: 'Đặt 4 đế tinh', x: 'Xét tháng 2, lúc trời đất hài hòa: Tử Phủ cùng ở Dần. Bốn sao chiếm 3 cung, còn 9 cung trống.' },
      { t: 'Cần số chẵn', x: 'Thêm 9 sao thì lệch âm dương, nên phải thêm **10**.' },
      { t: 'Mượn tên sao có thật', x: 'Lấy 5 sao âm từ Bắc Đẩu và 5 sao dương từ Nam Đẩu. 4 + 10 = 14.' }
    ] },
    { t: 'table', head: ['Chùm sao trên trời', 'Được chọn', 'Để lại làm phụ tinh'], rows: [
      ['Bắc Đẩu thất tinh', 'Tham Lang, Cự Môn, Liêm Trinh, Vũ Khúc, Phá Quân', 'Lộc Tồn, Văn Khúc'],
      ['Nam Đẩu lục tinh', 'Thiên Cơ, Thiên Tướng, Thiên Lương, Thiên Đồng, Thất Sát', 'Văn Xương']
    ] },
    { t: 'h3', x: 'Mười sao ấy chia về hai chòm ra sao?' },
    { t: 'p', x: 'Tử Vi đi cùng chiều với Thái Dương, Thiên Phủ đi cùng chiều với Thái Âm. So tháng 2 với tháng 5: tháng 2 êm nhất, cung nào cũng có chính tinh. Tháng 5 căng nhất, nhiều cung có hai sao và nhiều cung trống nhất. Hai sao muốn **đối nhau ở tháng 2 mà chung cung ở tháng 5** thì phải đi ngược chiều, tức thuộc hai chòm khác nhau.' },
    { t: 'ul', items: [
      'Thiên Đồng cùng cung Thái Âm: Đồng thuộc chòm Tử Vi.',
      'Cự Môn cùng cung Thái Dương: Cự thuộc chòm Thiên Phủ.',
      'Tham Lang cùng cung Vũ Khúc ở Mùi: Tham thuộc chòm Thiên Phủ, Vũ thuộc chòm Tử Vi.',
      'Thất Sát cùng cung Tử Vi hoặc Thiên Phủ. Thiên Lương cùng cung Thiên Cơ. Liêm Trinh đối Thiên Tướng.'
    ] },
    { t: 'compare', cols: [
      { t: 'Chòm Tử Vi: 6 sao', i: 'star', tone: 'gold', items: ['Tử Vi, Thiên Cơ, Thái Dương', 'Vũ Khúc, Thiên Đồng, Liêm Trinh'] },
      { t: 'Chòm Thiên Phủ: 8 sao', i: 'stars', tone: 'jade', items: ['Thiên Phủ, Thái Âm, Tham Lang, Cự Môn', 'Thiên Tướng, Thiên Lương, Thất Sát, Phá Quân'] }
    ] },
    { t: 'note', tone: 'info', x: 'Trang 46 của sách in ngược thành “8 sao ở chòm Tử Vi, 6 sao ở chòm Thiên Phủ”. Trang 51 và 56 ghi đúng như trên.' },
    { t: 'p', x: 'Dưới góc bát quái, hai nhóm cung đối nhau Tuất Hợi Tý và Thìn Tỵ Ngọ mang tính trái nghịch, thuộc âm. Hai nhóm Sửu Dần Mão và Mùi Thân Dậu mang tính tương đồng, thuộc dương. Cả tác giả cũng dặn: đọc để biết, đừng thắc mắc vì sao.' },
    { t: 'h', x: 'Phụ tinh sinh ra để cân nhau', i: 'scale' },
    { t: 'p', x: 'Hai luật chi phối tất cả: **toàn không** (tổng âm bằng tổng dương) và **cân xứng**. Thêm một cặp trợ thì phải thêm một cặp phá.' },
    { t: 'table', head: ['Sao trợ', 'Vì sao có', 'Sao đối trọng'], rows: [
      ['Văn Xương, Văn Khúc', 'Để giải bài toán Hóa Kỵ, thế chỗ hai sao không hóa Kỵ là Phá Quân, Thiên Lương', 'Địa Không, Địa Kiếp'],
      ['Tả Phù, Hữu Bật', 'Để giải bài toán Hóa Khoa', 'Thiên Hình, Thiên Riêu']
    ], cap: 'Xương Khúc ở cung dương thì Không Kiếp ở cung âm, và ngược lại. Tả Hữu với Hình Riêu cũng vậy.' },
    { t: 'kv', items: [
      ['Ân Quang, Thiên Quý', 'Bổ sung cho Xương và Khúc, đối xứng qua trục Sửu Mùi. Mạnh hơn Thai Tọa nhiều, không cần đủ cặp vẫn có tác dụng.'],
      ['Tam Thai, Bát Tọa', 'Bổ sung cho Tả và Hữu, cũng đối xứng qua trục Sửu Mùi. Tả Hữu là thực chất, Thai Tọa là hình thức.'],
      ['Thai Phụ, Phong Cáo', 'Bổ sung cho Xương Khúc.'],
      ['Thiên Giải', 'Luôn tam hợp Tả Phù: bộ nào có Tả Phù thì dễ tốt.'],
      ['Địa Giải', 'Luôn đối Thiên Riêu: Riêu có xấu thì cung đối diện vẫn yên.']
    ] },
    { t: 'p', x: 'Quang Quý và Thai Tọa **không tự tạo ra hoàn cảnh**, chỉ tăng cái tốt hay giảm cái xấu đã có. Không Kiếp gặp Quang Quý thì đỡ xấu. Hình Riêu gặp Quang Quý thì sự cực đoan thành có ích, như thuốc đắng giã tật. Vì thế Mệnh Cơ Lương có Hình Riêu, Quang Quý dễ thành thầy thuốc có tiếng.' },
    { t: 'h', x: 'Lộc Tồn và hai người hộ vệ', i: 'shield' },
    { t: 'table', head: ['Can năm sinh', 'Lộc Tồn ở'], rows: [
      ['Giáp, Ất (Mộc)', 'Dần, Mão'], ['Bính, Mậu', 'Tỵ'], ['Đinh, Kỷ', 'Ngọ'], ['Canh, Tân (Kim)', 'Thân, Dậu'], ['Nhâm, Quý (Thủy)', 'Hợi, Tý']
    ], cap: 'Lộc Tồn không bao giờ đóng ở Tứ Mộ.' },
    { t: 'p', x: 'Lộc Tồn mang tính của cả bốn Hóa. Ở **lục thân** (Mệnh, Bào, Tử, Phối, Phụ, Nô) nó mang tính Kỵ, nên gặp thêm Hóa Kỵ là phá cách. Một mình Lộc Tồn thì mất cân bằng, vì vậy có Kình trước, Đà sau: **Kình là quá sớm, Đà là quá trễ**. Khi đến đường cùng, Kình hóa Hình, Đà hóa Kỵ.' },
    { t: 'p', x: 'Ba sao nhỏ chỉ là tín hiệu đi kèm: Quốc Ấn tam hợp Lộc Tồn, Đường Phù tam hợp Kình Dương, Lưu Niên Văn Tinh tam hợp Đà La.' },
    { t: 'h', x: 'Thiên, Địa, Nhân trong lá số', i: 'layers' },
    { t: 'cards', cols: 3, items: [
      { t: 'Vòng Lộc Tồn: Thiên', i: 'sun', tone: 'gold', x: 'An theo Can năm sinh. Lộc trời cho.' },
      { t: 'Vòng Thái Tuế: Địa', i: 'grid', tone: 'jade', x: 'An theo Chi năm sinh.' },
      { t: 'Vòng Tràng Sinh: Nhân', i: 'user', tone: 'blue', x: 'An theo nạp âm của cung Mệnh.' }
    ] },
    { t: 'p', x: 'Sao an theo **năm** là sức của trời đất đặt lên con người, vì vậy Tứ Hóa mạnh như thế. Lộc, Quyền, Khoa, Kỵ là một vòng xuân, hạ, thu, đông. Sao an theo tháng, ngày, giờ là phần của **người**. Tả Hữu, Xương Khúc là cầu nối giữa hai bên.' },
    { t: 'note', tone: 'key', title: 'Năm tháng ngày giờ không tạo ra số mệnh', x: 'Chúng chỉ ghi lại hoàn cảnh vũ trụ lúc ta ra đời. Ta sống thế nào trong hoàn cảnh ấy mới là phần còn lại.' },
    { t: 'h', x: 'Vì sao Tử Vi phương Tây chỉ đoán tính cách?', i: 'info' },
    { t: 'table', head: ['', 'Tử Vi phương Đông', 'Tử Vi phương Tây'], rows: [
      ['Dữ kiện', 'Giờ, ngày, tháng, năm, giới tính', 'Không có giờ sinh'],
      ['Nền tảng', 'Âm dương, ngũ hành', 'Bốn nguyên tố: đất, nước, gió, lửa']
    ], cap: 'Tác giả thấy lập luận này chưa chặt, nhưng tạm chấp nhận.' },
    { t: 'note', tone: 'info', title: 'Ai tìm ra?', x: 'Theo Đằng Sơn, công giải thích 10 chính tinh thuộc về ông Tạ Phồn Trị, một người ít tiếng tăm, chỉ có một cuốn sách đến năm 2001. Đằng Sơn diễn giải lại cho khoa học hơn.' }
  ],
  remember: ['4 đế tinh cộng 10 sao thành 14.', 'Chòm Tử Vi 6 sao, chòm Thiên Phủ 8 sao.', 'Xương Khúc cân với Không Kiếp, Tả Hữu cân với Hình Riêu.', 'Kình là quá sớm, Đà là quá trễ.']
}

export default lesson
