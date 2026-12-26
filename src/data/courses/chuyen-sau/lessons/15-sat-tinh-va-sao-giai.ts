import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'sat-tinh-va-sao-giai',
  title: 'Sát tinh, bại tinh và cách hóa giải', sub: 'Lục sát, Hình Riêu, Kỵ, lục bại, Thiên Không, Tuần Triệt', i: 'shield', min: 15,
  goals: ['Biết sát tinh nào chịu sự chỉ huy của chính tinh nào.', 'Không còn sợ Song Hao và Thiên Không một cách vô lý.', 'Dùng được Thiên Tài, Thiên Thọ để tìm việc nên làm.'],
  blocks: [
    { t: 'lead', x: 'Đây là những sao nghe tên đã ngại. Đọc xong bài này bạn sẽ thấy mỗi sao có một việc riêng, và phần lớn đều có cách sống chung.' },
    { t: 'h', x: 'Sáu sát tinh', i: 'alert' },
    { t: 'table', head: ['Cặp', 'Hành', 'Đắc ở', 'Khi đắc', 'Hại bằng cách', 'Nghe lệnh của'], rows: [
      ['**Không Kiếp**', 'Hỏa', 'Dần Thân Tỵ Hợi', 'Dám nói, dám làm, dám chịu', 'Kìm hãm', 'Phá Quân'],
      ['**Kình Đà**', 'Kim đới Hỏa', 'Kình: Thìn Tuất Sửu Mùi. Đà: xem lưu ý', 'Kiêu căng, bất khuất', 'Gieo tai họa', 'Thất Sát'],
      ['**Hỏa Linh**', 'Hỏa', 'Dần Mão Thìn Tỵ Ngọ', 'Chí khí hiên ngang', 'Giảm sức khỏe', 'Tham Lang']
    ] },
    { t: 'compare', cols: [
      { t: 'Đắc địa', i: 'check', tone: 'jade', items: ['Mưu trí, can đảm, dũng mãnh.', 'Giúp phát trong một hạn nào đó.', 'Phát rồi không bền, thăng trầm.'] },
      { t: 'Hãm địa', i: 'ban', tone: 'red', items: ['Hung bạo, liều lĩnh, gian ác.', 'Hành hạ ngay từ đầu.'] }
    ] },
    { t: 'note', tone: 'key', title: 'Phát dã như lôi: phát như sấm', items: ['Phá Quân được Không Kiếp ở Dần Thân Tỵ Hợi.', 'Tham Lang được Hỏa Linh đắc.', 'Thất Sát được Đà La ở Dần Thân Tỵ Hợi hay Kình Dương ở Tứ Mộ, nhất là người tuổi Thìn Tuất Sửu Mùi.', 'Điều kiện: Sát, Phá, Tham **cũng phải đắc**. Phát rất mạnh nhưng không bền.'] },
    { t: 'note', tone: 'info', title: 'Đà La đắc ở đâu? Sách ghi ba kiểu', x: 'Trang 48 ghi miếu ở Tứ Mộ, hãm ở Tứ Sinh. Trang 62–63 ghi ngược lại: đắc ở Tứ Sinh, hãm ở Tứ Mộ. Bảng trang 73–74 ghi đắc ở Tứ Mộ và cả Tỵ, Hợi. Khi tra độ sáng, bạn nên dùng thống nhất [bảng đắc hãm](#/hoc/chuyen-sau/mieu-vuong-dac-ham).' },
    { t: 'h', x: 'Đà La và lưới trời', i: 'grid' },
    { t: 'p', x: 'Đà La là tấm lưới giăng ra. Ở Thìn gọi là Thiên La, ở Tuất gọi là Địa Võng. **Chỉ khi có Đà La đóng tại đó** thì Thìn, Tuất mới là đất La Võng thật sự. Hai cung này là nơi cái ác của Đà La phát ra hết, khác với Sửu Mùi là nơi nó bị gò lại.' },
    { t: 'h', x: 'Thiên Hình, Thiên Riêu', i: 'scale' },
    { t: 'p', x: 'Cùng đắc ở Dần Thân Mão Dậu nhưng xuất phát lệch nhau: Hình từ Dậu, Riêu từ Sửu. Vì vậy rất khó có bộ Hình Riêu đắc cả đôi.' },
    { t: 'kv', items: [
      ['Thiên Hình', 'Hành Kim, thanh kiếm phạt vạ. Hình và Kình Dương là một cặp phi đao, một mười một chín, Hình nghiêm khắc hơn.'],
      ['Thiên Riêu', 'Hành Thủy, lai láng, huyền diệu. Đi cùng Xương Khúc thì có tài văn học như thần đồng.'],
      ['Riêu gặp Đào Hoa, tuổi dương', 'Như sen gần bùn mà chẳng hôi tanh mùi bùn. Áp dụng cho cả nam lẫn nữ.'],
      ['Riêu gặp Đào Hoa, tuổi âm', 'Sa ngã như xe tụt dốc.'],
      ['Riêu ở Phúc vô chính diệu, có Nhật Nguyệt sáng chiếu', 'Phúc đức vô biên, được thế lực thiêng liêng phù trợ.']
    ] },
    { t: 'p', x: 'Tóm lại, Hình Riêu đi với bộ nào thì làm tính chất của bộ ấy **tăng lên**, lợi hay hại tùy trường hợp.' },
    { t: 'h', x: 'Hóa Kỵ, Kiếp Sát, Lưu Hà', i: 'eye' },
    { t: 'p', x: 'Ba sao này cùng Thiên Hình có khi phá mạnh hơn cả lục sát tinh.' },
    { t: 'kv', items: [
      ['Hóa Kỵ', 'Làm giảm, gây thị phi, oán hận. Tai nạn phần nhiều là nội thương. Phái nữ hay gặp chuyện máu huyết, sinh nở khó.'],
      ['Kiếp Sát, Lưu Hà', 'Nghiêm với ai cố lướt qua số phận. Số đã định mà làm liều thì hai sao này như hai lưỡi kéo.']
    ] },
    { t: 'note', tone: 'heart', title: 'Người cai ngục', x: 'Các ác sát tinh giống cai ngục, trừng phạt để giáo hóa người sống không ngay. Sống thiện, thuận Đạo thì có gì phải sợ? Nếu vẫn gặp thì đó là nghiệp cũ phải trả. Cứ an nhiên mà trả, trả hết thì thôi, và cái xấu đến cũng nhẹ đi nhiều.' },
    { t: 'h', x: 'Lục bại tinh', i: 'c_tai' },
    { t: 'h3', x: 'Đại Hao, Tiểu Hao' },
    { t: 'p', x: 'Hao **không hẳn là phá sản**. Muốn biết có phá sản không phải xem cung Tài, Phúc, Mệnh, Thân và hạn. Nếu các cung ấy không tệ thì Hao nghĩa là phóng khoáng, tiêu mạnh tay, dòng tiền vào ra lớn.' },
    { t: 'ul', items: ['**Cự Cơ ở Mão Dậu** cần gặp Song Hao mới thành cự phú: tiền vào ra mỗi ngày cuồn cuộn.', '**Hao ở cung Ách** rất nên, vì làm hao hết bệnh tật. Dĩ nhiên còn phải xem cung Ách tốt xấu.', '**Tiểu hạn gặp Hao** còn có nghĩa là đi nước ngoài. Gặp một Hao thì Hao kia luôn xung chiếu.'] },
    { t: 'example', i: 'user', title: 'Lá số của chính tác giả', x: 'Mệnh Phá Quân, Đại Hao ở Phúc, Tiểu Hao ở Tài. Nghe thì tưởng phải phá sản, nhưng chưa từng, vì biết quản lý tiền, không liều, không tham. Hao thể hiện ở tính xài thoải mái, không nặng đồng tiền. Và đúng tiểu hạn có Song Hao thì đi du học.' },
    { t: 'h3', x: 'Tang Môn, Bạch Hổ' },
    { t: 'p', x: 'Tang Môn là lo âu, không đắc ý. Bạch Hổ thuộc tam hợp Thái Tuế, có ý xây dựng bằng hết khả năng để thành công.' },
    { t: 'h3', x: 'Thiên Khốc, Thiên Hư' },
    { t: 'p', x: 'Hai tiếng kêu thảm thiết, cùng xuất phát từ Ngọ. Khốc thuộc âm, đi nghịch. Hư thuộc dương, đi thuận. Hư không bao giờ gặp Thái Tuế mà luôn đi cùng Tuế Phá, nên luôn ở cảnh bất mãn.' },
    { t: 'h', x: 'Thiên Không: trời lấy lại', i: 'moon' },
    { t: 'table', head: ['Thiên Không đi cùng', 'Nghĩa'], rows: [
      ['Hồng Loan', 'Có hướng Đạo. Hồng Loan hành Thủy làm dịu Thiên Không hành Hỏa, chán đời mà thoát tục.'],
      ['Hồng Loan, Kiếp Sát', 'Càng phải tu để tránh tai nạn.'],
      ['Đào Hoa ở Tý Ngọ Mão Dậu', 'Đa tình, xảo quyệt. Đào Hoa hành Mộc làm Thiên Không mạnh thêm, khôn quá mức, được rồi lại thành không.'],
      ['Mệnh ở Tứ Mộ', 'Sa sút nặng khi hạn xấu đến.']
    ] },
    { t: 'p', x: 'Người có Thiên Không ở Mệnh luôn có Thiếu Dương cùng cung, tức là khôn hơn người. Dùng cái khôn ấy để giành giật, lấn lướt thì Thiên Không lấy lại hết. **Sống thiện, biết cho đi** thì đã tự làm đúng chữ Không, nó không còn cớ ra tay. Người này cũng dễ hướng Đạo: đi tu, buông xả, hoặc sống giữa đời mà lòng đã tu. Hiểu vậy rồi thì Thiên Không không đáng sợ.' },
    { t: 'h', x: 'Những gì chế được hung sát tinh', i: 'checkc' },
    { t: 'fig', d: 'doors', title: 'Tuần và Triệt' },
    { t: 'kv', items: [
      ['Triệt', 'Đóng chặt cửa. Tốt lẫn xấu đều không vào được.'],
      ['Tuần', 'Khép hờ cửa. Tốt lẫn xấu đều phải xếp hàng chờ.'],
      ['Hóa Khoa', 'Thấm nhuần, gột rửa, tự sửa mình: phần Nhân định, nhân quả.']
    ] },
    { t: 'note', tone: 'info', title: 'Hai cung của Tuần Triệt có nặng như nhau?', items: ['Một số sách: người tuổi dương, cung dương chịu 70%, cung âm 30%. Người tuổi âm, cung âm chịu 80%, cung dương 20%.', 'Các sách không thống nhất. Tác giả tính 50 – 50 cho đơn giản và mời bạn tự kiểm.', 'Có sách gán Triệt là Kim đới Thủy, Tuần là Hỏa đới Mộc. Tác giả **không** gán ngũ hành, vì đây là cánh cửa chứ không phải sao.'] },
    { t: 'h', x: 'Thiên Tài, Thiên Thọ: tìm việc nên làm', i: 'heart' },
    { t: 'steps', items: [
      { t: 'Thiên Tài ở cung nào', x: 'Mình sẽ phải vất vả ở cung ấy.' },
      { t: 'Thiên Thọ ở cung nào', x: 'Đối xử tốt với người hay lĩnh vực của cung ấy thì cung có Thiên Tài mới yên.' }
    ] },
    { t: 'table', head: ['Thiên Tài ở', 'Thiên Thọ ở', 'Việc nên làm'], rows: [
      ['Phu Thê', 'Phụ Mẫu', 'Sống tốt với cha mẹ thì vợ chồng êm ấm. Cung Phu Thê dù rất xấu cũng ở được mức trung bình.'],
      ['Tài Bạch', 'Phúc Đức', 'Sống tốt, tích phúc thì tiền bạc mới khá.']
    ], cap: 'Khác với vận hạn, chỗ vất vả này mình chủ động sửa được. Đó là nhân quả ngay trong hiện tại.' },
    { t: 'h', x: 'Còn những phụ tinh nhỏ?', i: 'filter' },
    { t: 'p', x: 'Ngoài chính tinh, trung tinh và 36 sao của ba vòng, các phụ tinh còn lại chỉ ảnh hưởng chừng 5–10%, mỗi sao vài phần trăm. Tác giả thường **bỏ qua**, vì ba lẽ:' },
    { t: 'ol', items: ['Ảnh hưởng quá nhỏ. Cần nắm đại cục trước.', 'Đời không có gì toàn tốt hay toàn xấu. Trở ngại nhỏ giúp rèn bản lĩnh.', 'Quan trọng nhất là biết cách cải thiện rồi làm. Phúc đầy thì điều xấu đến cũng nhẹ.'] },
    { t: 'p', x: 'Cũng đừng bỏ quá tay. Liễu Vô cư sĩ (Đài Loan) chỉ giữ 28 sao: 14 chính tinh, Tả Hữu Xương Khúc Khôi Việt, sáu sát tinh, Hóa Lộc và Hóa Kỵ. Đằng Sơn và tác giả đều không theo cách này.' }
  ],
  remember: ['Không Kiếp theo Phá, Kình Đà theo Sát, Hỏa Linh theo Tham.', 'Hao không phải là phá sản.', 'Thiên Không: biết cho thì còn.', 'Sống tốt ở cung Thiên Thọ để cung Thiên Tài yên.']
}

export default lesson
