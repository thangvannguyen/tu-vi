import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tri-thuan-che-menh',
  title: 'Tri mệnh – Thuận mệnh – Chế mệnh', sub: 'Xem Tử Vi để làm gì?', i: 'compass', min: 9,
  goals: ['Hiểu ba tầng mục đích của việc xem Tử Vi.', 'Biết cách “thuận mệnh” theo vận tốt – vận xấu.', 'Tin rằng mình có thể cải thiện số mệnh qua phần [[Nhân định]].'],
  blocks: [
    { t: 'lead', x: 'Học đến đây, bạn đã đọc được lá số. Câu hỏi quan trọng nhất lúc này là: **biết rồi thì làm gì?** Người xưa trả lời bằng ba chữ: **Tri mệnh – Thuận mệnh – Chế mệnh**.' },
    { t: 'fig', d: 'triThuanChe', title: 'Ba tầng của việc xem Tử Vi' },
    { t: 'fig', d: 'split', o: { a: ['Thiên định', 'Quả của nhân nhiều đời trước — thể hiện qua lá số.', 'stars', 50], b: ['Nhân định', 'Lựa chọn, hành động, thái độ của ta ở đời này.', 'hand', 50] }, title: 'Hai nửa làm nên kết quả thực tế' },
    { t: 'h', x: 'Tri mệnh — biết', i: 'eye' },
    { t: 'p', x: 'Biết mệnh giúp ta **không quá cao vọng mà cũng không tự ti**, không trách mình trách đời. Biết vận nào thuận, vận nào nghịch để tùy cơ ứng biến, tránh “dã tràng xe cát”, tránh tiêu hao sức lực vào những trận chiến không thể thắng.' },
    { t: 'example', i: 'user', title: 'Ví dụ', items: [
      'Một người từng mơ làm “đại gia”, xem lá số thấy không có số giàu lớn → vui vẻ chấp nhận, bớt “cố đấm ăn xôi”, sống nhẹ nhàng hơn.',
      'Một người có cung Phối không đẹp → biết để không đòi hỏi quá cao ở bạn đời, học cách tự tìm hạnh phúc từ bên trong. Còn giữ hay buông vẫn phụ thuộc nhiều vào phần Nhân định của cả hai.'
    ] },
    { t: 'note', tone: 'warn', x: 'Nhưng chỉ biết thôi thì chưa đủ.' },
    { t: 'h', x: 'Thuận mệnh — nương theo', i: 'compass' },
    { t: 'p', x: 'Phần Thiên định là kết quả của rất nhiều đời, nó “lớn” lắm; khó mà đổi trắng thay đen. Cách khôn ngoan nhất là **nương theo chiều gió**:' },
    { t: 'cards', cols: 2, items: [
      { i: 'sun', t: 'Vận thuận → “phất cờ”', x: 'Tranh thủ xông pha, mở rộng, nắm cơ hội.', tone: 'gold' },
      { i: 'moon', t: 'Vận nghịch → “co lại”', x: 'Bớt phấn đấu ngoài đời, quay về bên trong: học hỏi, rèn “nội công”, làm điều mình thích. Cố lao ra lúc vận xấu thường chỉ chuốc thất bại và hao tổn.', tone: 'blue' }
    ] },
    { t: 'note', tone: 'tip', title: 'Đừng việc gì cũng giở lá số', x: 'Thuận mệnh không có nghĩa là làm gì cũng phải xem Tử Vi trước. Nhiều cơ duyên đến hoàn toàn bất ngờ. Hãy để **duyên** làm việc của nó: thích thì cứ thử, làm rồi sẽ biết — miễn là sống thiện. Hỏi “tôi có học Tử Vi được không” cũng vậy: đầu óc logic là học được, còn lại tùy duyên. Lá số chỉ cho biết chung chung nên tự làm chủ hay làm thuê, hợp nhóm nghề nào.' },
    { t: 'h', x: 'Chế mệnh — cải thiện', i: 'seed' },
    { t: 'p', x: 'Quá khứ không thể “hoàn tác”, nhưng ta luôn có thể **gieo nhân mới** để tổng quả tốt đẹp hơn. Ba trụ cột của chế mệnh:' },
    { t: 'cards', cols: 3, items: [
      { i: 'heart', t: 'Nhân – Quả', x: 'Tích thêm phúc đức ở đời này.', tone: 'jade' },
      { i: 'brain', t: 'Thái độ', x: 'Hiểu, chấp nhận, tích cực, tự tin; “biết đủ là đủ”.', tone: 'gold' },
      { i: 'compass', t: 'Thuận thời', x: 'Vận thuận thì bung ra, vận nghịch thì lui về.', tone: 'blue' }
    ] },
    { t: 'quote', x: 'Xem Tử Vi là mượn vật để chỉnh tâm, chứ không phải mượn vật để quên tâm… Tâm có chính thì dù Mệnh suy vẫn sáng.', by: 'Trích ý từ “Tử Vi Đông A” (Huệ Túc Phu Nhân), được tác giả sách dẫn lại' },
    { t: 'note', tone: 'key', title: 'Thái độ khi xem cho người khác', items: ['Nhìn toàn diện rồi mới nói; không phán đoán vội từ một vài sao.', 'Cẩn trọng lời nói — lời nói gây hoang mang cho người khác cũng là tạo nghiệp.', 'Không để ai “bám” vào Tử Vi đến mức không dám tự quyết, tự chịu trách nhiệm. Tiểu tiết trên lá số hoàn toàn có thể bị chính ta thay đổi.', 'Liệt kê nghĩa các sao, xét nặng nhẹ, tìm sao hóa giải rồi mới tổng luận.', 'Biết cách rồi phải làm. Thực hành mới thật sự là chế mệnh.'] }
  ],
  remember: ['Tri mệnh: biết để không ảo tưởng, không tự ti.', 'Thuận mệnh: vận thuận thì xông pha, vận nghịch thì lui về rèn luyện.', 'Chế mệnh: tích phúc, giữ thái độ đúng, thuận thời — phần Nhân định khoảng 50% nằm trong tay ta.']
}

export default lesson
