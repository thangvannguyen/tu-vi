import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'nhan-dien-giai-phap-lua',
  title: 'Nhận diện các “giải pháp cải số” lừa đảo', sub: 'Biết để không mất tiền oan', i: 'alert', min: 9,
  goals: ['Nhận ra những lời mời “cải số” phổ biến là không có cơ sở.', 'Biết dấu hiệu nhận diện lừa đảo đơn giản nhất.', 'Phân biệt tín ngưỡng lành mạnh với mê tín.'],
  blocks: [
    { t: 'lead', x: 'Phần này giúp bạn **không bị lừa**. Nguyên tắc nền tảng rất đơn giản: lá số là quả của nhân quả nhiều đời — **không ai có thể sửa nó thay bạn**, và thần thánh thì không cần tiền của bạn.' },
    { t: 'h', x: 'Những lời mời thường gặp', i: 'ban' },
    { t: 'cards', cols: 2, items: [
      { i: 'refresh', t: '“Di cung hoán số”', x: 'Đổi cung, đổi số bằng nghi lễ tốn hàng chục, hàng trăm triệu. Không ai có khả năng này. Ngay cả trong truyện, Gia Cát Lượng tài giỏi đến thế cũng không xin thêm được tuổi thọ.', tone: 'red' },
      { i: 'pen', t: '“Xóa sao”', x: 'Làm lễ xóa Phục Binh, Cô Quả, Thiên Hình… Lá số không thể bị sửa. Tác giả đùa: muốn xóa sao thì in lá số ra rồi dùng bút xóa!', tone: 'red' },
      { i: 'sparkle', t: '“Kích tài lộc, kích đào hoa, mở cung Tử Tức”', x: 'Cùng một bản chất: không gì thay đổi được lá số. Không có lá số đẹp 100% hay xấu 100%.', tone: 'red' },
      { i: 'lotus', t: '“Làm lễ” tốn kém', x: 'Gặp nạn thì thành tâm thắp nhang, hoa quả ở nhà hoặc lên chùa — vài trăm nghìn là đủ — và hứa làm điều có ích cho người khác. Không cần lễ lớn. Còn cầu cho số đẹp lên thì khó hiệu quả, chỉ có tự mình sống thiện, tích phúc.', tone: 'gold' },
      { i: 'user', t: '“Cắt duyên âm”', x: 'Duyên âm có thể có, do nợ nần nhiều đời, nhưng không ai cắt được, Trời Phật cũng không can thiệp. Có vong theo thì tự mình khuyên, hoặc nhờ sư, đức cha khuyên vong buông bỏ mà đi tu. Tác giả khuyên thêm đeo thạch anh tím.', tone: 'gold' },
      { i: 'crown', t: '“Căn số, trình đồng mở phủ”', x: 'Tác giả không tin lắm, vì nạn “mua Thần bán Thánh” thật giả khó lường. Tín ngưỡng là quyền của mỗi người, tin mà đừng mù quáng. Hễ phải tốn nhiều tiền thì nên cân nhắc thật kỹ.', tone: 'gold' }
    ] },
    { t: 'note', tone: 'warn', title: 'Dấu hiệu lừa đảo dễ nhận nhất: TIỀN', x: 'Người thật sự có khả năng và có tâm giúp người thường **không đòi nhiều tiền** — chủ yếu là nhang đèn hoa quả, thù lao tùy hỷ, 1–2 triệu đã là nhiều. Ai đòi hàng chục, hàng trăm triệu để “cải số” thì khả năng lừa rất cao.' },
    { t: 'example', i: 'heart', title: 'Thay vào đó', x: 'Số tiền định bỏ ra cho những nghi lễ ấy, hãy dùng để **giúp người nghèo khổ, bệnh tật**. Như vậy bạn còn tích được phúc — thứ thật sự làm “tổng số” của bạn tốt lên.' },
    { t: 'h', x: 'Tín ngưỡng: nên và không nên', i: 'scale' },
    { t: 'table', head: ['Nhờ cậy', 'Quan điểm trong sách'], rows: [
      ['**Chính mình**', 'Ta là “chủ nhân” của đời này. Chấp nhận điều không đổi được, và **biết** điều mình có thể đổi rồi làm.'],
      ['Tổ tiên', 'Có thể cầu khi vạn bất đắc dĩ. Tổ tiên mất rồi cũng có việc của họ, đừng quấy rầy.'],
      ['Thầy, bà', 'Thật giả khó lường. Có phúc thì tự gặp quý nhân. Dấu hiệu lừa là tiền.'],
      ['Thánh, Thần', 'Còn hỷ nộ ái ố, có thể giúp mà cũng có thể phạt. Không ai thay đổi được nhân quả của người khác. Lúc nguy cấp cứ thành tâm cầu, nhưng được hay không còn tùy phúc.'],
      ['Phật, Bồ Tát, Thượng Đế', 'Cầu không có “rủi ro”, nhưng vẫn nên trông cậy chính mình trước; cầu xong thì làm điều thiện để đáp lại.'],
      ['Vũ trụ (luật hấp dẫn)', 'Muốn gì thì nghĩ về điều đó thật rõ, thật mạnh. Không muốn gì thì đừng nghĩ hoài về nó.'],
      ['Âm binh, bùa hại người', '**Tránh hẳn** — “chơi dao có ngày đứt tay”, gieo nhân hại người thì quả sẽ quay về.']
    ] },
    { t: 'note', tone: 'key', title: 'Tóm lại cả khóa học', items: [
      'Lá số cho biết phần **Thiên định** — để ta **biết**.',
      'Đại vận, tiểu vận cho biết **lúc nào thuận, lúc nào nghịch** — để ta **thuận theo**.',
      'Phúc đức, Thân – Khẩu – Ý, thái độ là phần **Nhân định** — để ta **cải thiện**.',
      'Không ai, không nghi lễ nào làm thay được phần việc ấy.'
    ] },
    { t: 'link', href: '#/khoa-hoc/nhap-mon', i: 'course', title: 'Quay lại trang khóa học', x: 'Xem tiến độ hoặc ôn những bài chưa vững.' }
  ],
  remember: ['Không ai sửa được lá số: di cung hoán số, xóa sao, kích lộc… đều không có cơ sở.', 'Dấu hiệu lừa dễ nhận nhất là đòi nhiều tiền.', 'Tiền định chi cho lễ lớn hãy dùng giúp người khó khăn — vừa tích phúc vừa không mất oan.', 'Tín ngưỡng thì tôn trọng, nhưng đừng mù quáng; tránh xa bùa hại người.']
}

export default lesson
