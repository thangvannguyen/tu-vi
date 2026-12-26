import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tri-thuan-che',
  title: 'Tri mệnh, Thuận mệnh, Chế mệnh', sub: 'Biết số, nương theo số, rồi cải thiện số', i: 'lotus', min: 4,
  goals: ['Phân biệt ba thái độ và thứ tự của chúng.', 'Biết khi nào tiến, khi nào lui.', 'Hiểu vì sao cúng bái không đổi được số.'],
  blocks: [
    { t: 'lead', x: 'Xem số tốt để vui, số xấu để buồn thì uổng công cụ Tử Vi. Mục tiêu cuối cùng là **cải thiện cuộc đời**.' },
    { t: 'fig', d: 'triThuanChe', title: 'Ba bước' },
    { t: 'h', x: 'Tri mệnh: biết', i: 'eye' },
    { t: 'p', x: 'Phần Thiên định chiếm đại khái 50%, phần Nhân định 50%. Nói theo đạo Phật thì đó là quả của nghiệp. Nói theo vũ trụ thì đó là âm dương ngũ hành tác động lên ta vào giờ khắc ta ra đời.' },
    { t: 'ul', items: ['Biết thì không quá cao vọng, không tự ti, không trách mình trách đời, thôi hỏi “tại sao, tại sao”.', 'Biết lúc nào thuận, lúc nào không, khỏi dã tràng xe cát hay đánh nhau với cối xay gió.'] },
    { t: 'example', i: 'c_tai', title: 'Không có số đại gia', x: 'Tác giả Thân cư Tài, trẻ từng mơ sự nghiệp cỡ “đại gia”. Xem lá số thấy mình không có số ấy thì vui vẻ chấp nhận, không cố chịu đấm ăn xôi.' },
    { t: 'example', i: 'c_phoi', title: 'Biết cung Phối xấu', x: 'Thì bớt đòi hỏi ở bạn đời, sống chung với lũ và dần tự tìm hạnh phúc nơi mình. Ly dị hay không là tùy duyên, tùy hai bên có trân trọng gia đình không.' },
    { t: 'h', x: 'Thuận mệnh: nương theo', i: 'compass' },
    { t: 'p', x: 'Số là kết quả của rất nhiều đời nên “lớn” lắm, khó đổi trắng thay đen. Khôn ngoan nhất là đi theo chiều gió. Như người mắc lưới, càng vùng càng mắc, bình tĩnh gỡ từ từ thì mới thoát.' },
    { t: 'compare', cols: [{ t: 'Vận thuận', i: 'sun', tone: 'jade', items: ['Tranh thủ phất cờ', 'Mở rộng, nhận cơ hội'] }, { t: 'Vận xấu', i: 'moon', tone: 'blue', items: ['Co lại, bớt phấn đấu ngoài đời', 'Quay vào trong, làm điều mình thích, rèn nội công', 'Cứ lao ra thì thường chỉ nhận thất bại, tốn tiền, tốn sức'] }] },
    { t: 'note', tone: 'tip', title: 'Đừng giở lá số cho mọi việc', x: 'Nhiều người hỏi mình hợp nghề gì, có học được Tử Vi không. Tác giả chỉ xem chung Tài, Quan, tính người để biết nên tự làm chủ hay làm thuê. Còn thích thì cứ làm, làm rồi sẽ biết. Nghề của chính tác giả đến hoàn toàn do duyên, trước đó không nghĩ ra được.' },
    { t: 'h', x: 'Chế mệnh: cải thiện', i: 'shield' },
    { t: 'fig', d: 'causeCycle', title: 'Nhân, duyên và quả' },
    { t: 'p', x: 'Số từ đâu ra? Từ Nhân đã gieo nhiều đời, đời này nhận Quả. Quá khứ không hoàn tác được, nhưng ta gieo được **Nhân mới tốt đẹp** để tổng Quả đẹp hơn.' },
    { t: 'steps', items: [{ t: 'Phúc đức', x: 'Việc bất thiện không làm, việc thiện dù nhỏ cũng làm.' }, { t: 'Thái độ', x: 'Chấp nhận, tích cực, lạc quan, tự tin, biết đủ. Khó, nhưng làm được thì rất xứng đáng.' }, { t: 'Linh động', x: 'Uyển chuyển theo hoàn cảnh, mỗi cung xấu có cách ứng xử riêng, xem [bài #](#/hoc/can-ban/cung-xau-lam-gi).' }] },
    { t: 'note', tone: 'warn', title: 'Đừng bỏ tiền cúng “di cung hoán số”', x: 'Tác giả không tin thời nay còn ai làm được. Ngày xưa có người công lực cao xin kéo dài tuổi thọ để làm nốt việc hệ trọng cho số đông, mà cũng không phải lúc nào cũng thành, như chuyện Khổng Minh. Đừng bỏ vài chục, vài trăm triệu cho việc này.' }
  ],
  remember: ['Biết để không cao vọng, cũng không tự ti.', 'Vận thuận thì phất cờ, vận xấu thì co lại.', 'Chế mệnh bằng phúc đức và thái độ.', 'Chỉ mình mới chế được mệnh mình.']
}

export default lesson
