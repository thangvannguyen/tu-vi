import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'doc-hieu-la-so',
  title: 'Đọc hiểu các thông tin trên lá số', sub: 'Ô trung tâm, 12 ô cung, màu sắc và độ sáng của sao', i: 'grid', min: 10,
  goals: ['Biết vị trí cố định của 12 Chi trên lá số.', 'Đọc được các thông tin ở ô chính giữa.', 'Hiểu từng thành phần trong một ô cung.', 'Biết 5 mức độ sáng: Miếu, Vượng, Đắc, Bình hòa, Hãm.'],
  blocks: [
    { t: 'lead', x: 'Lần đầu nhìn lá số, ai cũng thấy chi chít chữ. Thật ra lá số có bố cục rất chặt: **một ô ở giữa** ghi thông tin chung và **12 ô vòng ngoài** là 12 cung. Bài này giúp bạn “đọc bản đồ” trước khi đi đường.' },
    { t: 'fig', d: 'anSao', o: { year: 2008, month: 7, day: 8, gio: 5, sex: 'nam', fixed: true, sel: 11 }, title: 'Lá số mẫu dùng trong bài', cap: 'Nam, sinh 10h30 ngày 08/08/2008 dương lịch. Bấm từng ô để đối chiếu với phần giải thích bên dưới.', wide: true },
    { t: 'note', tone: 'tip', title: 'Học với lá số thật', x: 'Hãy mở thêm lá số của chính bạn hoặc của người thân song song với bài học. Đối chiếu từng mục sẽ nhớ nhanh hơn nhiều.' },
    { t: 'h', x: 'Bố cục: 12 Chi luôn đứng yên một chỗ', i: 'grid' },
    { t: 'fig', d: 'boardChi', title: 'Vị trí 12 Chi trên mọi lá số', cap: 'Góc dưới bên phải luôn là Hợi; đi theo chiều kim đồng hồ: Tý, Sửu, Dần… đến Tuất. Dấu + / – là cung dương / cung âm.' },
    { t: 'p', x: 'Vị trí 12 [[Địa chi|Chi]] **giống nhau trên mọi lá số**: Tý ở dưới, Ngọ ở trên, đi theo chiều kim đồng hồ. Bạn nên nhìn lâu cho quen vì mọi phép tính về sau đều dựa vào đây.' },
    { t: 'p', x: 'Còn **12 cung** (Mệnh, Phụ Mẫu, Phúc Đức…) thì luôn đi **theo chiều kim đồng hồ** với thứ tự không đổi, nhưng cung Mệnh đóng ở Chi nào thì tùy từng người. Lá số mẫu có Mệnh ở Mão, người khác có thể ở Tuất.' },
    { t: 'h', x: 'Ô chính giữa: thông tin chung', i: 'info' },
    { t: 'kv', items: [
      ['Năm / tháng / ngày', 'Con số là dương lịch, chữ bên cạnh là Can Chi theo âm lịch.'],
      ['Giờ', 'Giờ sinh và Can Chi của giờ (phần mềm tự tính).'],
      ['Năm xem', 'Năm đang xem hạn, Can Chi của năm đó và tuổi âm tính đến năm đó.'],
      ['Âm Dương – Nam Nữ', 'Ví dụ “Dương Nam”: nam, sinh năm dương. Cách biết năm âm hay dương có ở [bài #](#/hoc/nhap-mon/am-duong-ngu-hanh-can-chi).'],
      ['Mệnh', 'Bản mệnh theo [[Nạp âm]] của năm sinh (ví dụ Tích Lịch Hỏa → hành Hỏa). Không phân biệt nam nữ.'],
      ['Cục', 'Hành của Cục (ví dụ Thủy Nhị Cục). Số Cục cũng là tuổi bắt đầu đại vận đầu tiên.'],
      ['Chủ Mệnh, Chủ Thân', 'Rất ít tài liệu nói rõ — người không chuyên **bỏ qua**.'],
      ['Âm Dương thuận / nghịch lý', 'So âm dương của năm sinh với cung Mệnh (giải thích ngay dưới).'],
      ['Quan hệ Cục – Mệnh', 'Cục sinh Mệnh, Mệnh khắc Cục… (giải thích ngay dưới).']
    ] },
    { t: 'h3', x: 'Âm Dương thuận lý hay nghịch lý?' },
    { t: 'p', x: '[[Âm Dương thuận lý]] là khi tuổi và cung Mệnh **cùng** âm hoặc **cùng** dương: tuổi dương với Mệnh ở cung dương, hoặc tuổi âm với Mệnh ở cung âm. Ngược lại là nghịch lý. Thuận lý thường dễ thuận lợi hơn, nghịch lý hay gặp trắc trở hơn — nhưng đây chỉ là một yếu tố nhỏ, tốt xấu cụ thể vẫn phải xem cả lá số.' },
    { t: 'example', i: 'user', title: 'Trên lá số mẫu', x: 'Nam sinh năm Mậu Tý (Tý là Chi dương → Dương Nam), cung Mệnh đóng ở Mão (Chi âm). Tuổi dương mà Mệnh ở cung âm → **Âm Dương nghịch lý**.' },
    { t: 'h3', x: 'Mệnh là Ta, Cục là Thiên hạ' },
    { t: 'p', x: 'Hãy hiểu **Mệnh là bản thân ta**, còn **Cục là thiên hạ, môi trường quanh ta**. So ngũ hành của hai bên (cách so có ở [bài #](#/hoc/nhap-mon/am-duong-ngu-hanh-can-chi)) để biết ta và thiên hạ “hợp” nhau đến đâu:' },
    { t: 'table', head: ['Thứ hạng', 'Trường hợp', 'Hình dung'], rows: [
      ['1 — Tốt nhất', 'Cục sinh Mệnh', 'Thiên hạ lo cho ta, ta khỏe thân.'],
      ['2 — Tốt nhì', 'Mệnh, Cục tương hòa', 'Ta và thiên hạ cùng một hành, dễ hòa hợp.'],
      ['3 — Khá', 'Mệnh sinh Cục', 'Ta phải lo cho thiên hạ, vất vả hơn — nhưng đúng đạo lý nên vẫn khá.'],
      ['4 — Trung bình', 'Mệnh khắc Cục', 'Ta “trên cơ” thiên hạ, không thích hòa nhập nên bớt đi thuận lợi.'],
      ['5 — Xấu nhất', 'Cục khắc Mệnh', 'Thiên hạ khắc chế ta, dễ gặp đủ thứ bất thuận.']
    ] },
    { t: 'note', tone: 'info', title: 'Hạng 2 và 3 có thể đổi chỗ', x: 'Ở phần hướng dẫn luận giải (Bước 3), tác giả lại xếp **Mệnh sinh Cục lên thứ 2** và tương hòa xuống thứ 3, với lý do Mệnh sinh Cục là “đúng Đạo”. Bạn chỉ cần nhớ: Cục sinh Mệnh tốt nhất, Cục khắc Mệnh xấu nhất.' },
    { t: 'fig', d: 'cucMenh', title: 'Thử: Cục và Mệnh của bạn', cap: 'Chọn Cục và hành bản mệnh (có ghi ở ô giữa lá số) để xem quan hệ.' },
    { t: 'h', x: 'Giải phẫu một ô cung', i: 'layers' },
    { t: 'fig', d: 'cellAnatomy', title: 'Mỗi ô cung chứa những gì?', wide: true },
    { t: 'ul', items: [
      '**Con số ở góc trên** là tuổi bắt đầu một [[đại vận]] 10 năm. Trên lá số mẫu, ô Hợi ghi 82, ô Tý kế tiếp ghi 92 → ô Hợi ứng với 10 năm từ 82 đến 91 tuổi.',
      '**Chữ ở góc trên còn lại** là Can Chi của ô. Chữ Chi (Hợi, Tý…) luôn cố định; chữ Can viết tắt (G. = Giáp, Q. = Quý…) thay đổi theo từng lá số — tạm thời chưa cần quan tâm.',
      '**Chữ in hoa** là tên cung; ngay bên dưới là [[chính tinh]] kèm độ sáng trong ngoặc.',
      '**Hai cột sao nhỏ**: cột trái thường là cát tinh (sao tốt), cột phải là sao kém tốt. Sao có “L.” phía trước là [[sao lưu]], chỉ có tác dụng trong năm đang xem.',
      '**Giữa đáy ô** là sao vòng Trường Sinh. **Góc dưới** có tên Chi của năm [[tiểu hạn]] đi qua ô này và **tháng** tương ứng trong năm đang xem.'
    ] },
    { t: 'example', i: 'calendar', title: 'Tìm tiểu hạn và tháng trên lá số mẫu', items: ['Xem năm **Thìn** (2024): tìm ô có chữ “Thìn” nhỏ ở góc dưới bên trái, đó là ô **Dần**. Vậy cung ở Dần là tiểu hạn năm 2024.', 'Xem năm **Tỵ** (2025): chữ “Tỵ” nhỏ nằm ở ô **Mão**, cũng là cung Mệnh của lá số này.', 'Xem tháng 11 năm 2024: tìm ô ghi “tháng 11”, là ô **Hợi**; tháng 10 là ô **Tuất**.'] },
    { t: 'h3', x: 'Độ sáng của sao' },
    { t: 'fig', d: 'brightScale', title: '5 mức sáng: từ tốt nhất đến kém nhất' },
    { t: 'p', x: '[[Miếu]] và [[Vượng]] là sáng, tốt. [[Đắc]] là sáng vừa, tốt xấu ở mức trung bình. [[Bình hòa]] thấp hơn Đắc một chút nhưng chưa xấu. Chỉ khi [[Hãm]] sao mới tối và kém — kém nhiều hay ít còn tùy từng sao ([bài #](#/hoc/nhap-mon/muoi-bon-chinh-tinh)).' },
    { t: 'h3', x: 'Màu sắc tên sao chỉ ngũ hành, không phải tốt xấu' },
    { t: 'cards', cols: 5, items: [
      { i: 'hoa', t: 'Đỏ', x: 'Sao hành Hỏa', tone: 'red' },
      { i: 'moc', t: 'Xanh lá', x: 'Sao hành Mộc', tone: 'jade' },
      { i: 'thuy', t: 'Đen', x: 'Sao hành Thủy', tone: 'blue' },
      { i: 'kim', t: 'Xám', x: 'Sao hành Kim' },
      { i: 'tho', t: 'Vàng nâu', x: 'Sao hành Thổ', tone: 'gold' }
    ] },
    { t: 'note', tone: 'heart', x: 'Có người thấy lá số “đỏ rực” thì lo lắng. Đừng sợ: màu đỏ chỉ có nghĩa là nhiều sao hành Hỏa, **không phải điềm xấu**. Cách xem trong khóa này cũng không dựa nhiều vào hành của từng sao.' },
    { t: 'h', x: 'Tuần và Triệt', i: 'door' },
    { t: 'p', x: 'Trên lá số còn có hai dấu [[Tuần]] và [[Triệt]]. Mỗi dấu luôn chắn ngang **hai cung liền nhau** và chỉ tác động lên hai cung đó. Thường chúng đứng riêng, nhưng đôi khi cùng nằm trên hai cung giống nhau. Tác dụng cụ thể sẽ học ở [bài #](#/hoc/nhap-mon/trung-tinh-tuan-triet).' }
  ],
  remember: ['12 Chi cố định trên mọi lá số; Hợi ở góc dưới bên phải, đi theo chiều kim đồng hồ.', '12 cung luôn đi theo chiều kim đồng hồ, nhưng cung Mệnh ở đâu thì tùy người.', 'Mệnh là Ta, Cục là Thiên hạ: Cục sinh Mệnh tốt nhất, Cục khắc Mệnh xấu nhất.', 'Số ở góc ô là tuổi bắt đầu đại vận 10 năm của ô đó.', 'M – V – Đ – B – H: sáng dần đến tối; màu tên sao chỉ ngũ hành.']
}

export default lesson
