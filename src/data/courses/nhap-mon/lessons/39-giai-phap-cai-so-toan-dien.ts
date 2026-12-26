import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'giai-phap-cai-so-toan-dien',
  title: 'Giải pháp cải số toàn diện', sub: 'Tự lực 70% – Tha lực 30%', i: 'lotus', min: 12,
  goals: ['Hiểu câu “Nhất Mệnh, nhì Vận, tam Phong thủy, tứ tích Âm đức, ngũ Độc thư”.', 'Biết hai trụ cột tự lực: Phúc đức và Thân – Khẩu – Ý.', 'Biết vì sao tự lực đi trước, tha lực theo sau.'],
  blocks: [
    { t: 'lead', x: '“Toàn diện” nghĩa là **từ trong ra ngoài**: bắt đầu từ chính mình (tự lực), rồi mới nhờ đến những hỗ trợ bên ngoài (tha lực). Đây là phần tác giả tâm đắc nhất của cuốn sách.' },
    { t: 'h', x: 'Năm yếu tố của một đời người', i: 'steps' },
    { t: 'fig', d: 'ladder5', title: 'Nhất Mệnh, nhì Vận, tam Phong thủy, tứ tích Âm đức, ngũ Độc thư' },
    { t: 'ul', items: [
      '**Mệnh, Vận**: gần như không thay đổi được, nhưng **biết** để chọn cách thích ứng tốt nhất. Cùng một người, vận đẹp thì như “phiên bản ưu tú”, vận xấu thì như “phiên bản lỗi”, u u mê mê. Vận đẹp thì xông xáo; vận xấu thì giữ cái đang có, không mong cầu nhiều, đang mắc lưới thì đừng vùng vẫy.',
      '**Phong thủy**: năng lượng (khí) quanh ta và cả năng lượng ta tỏa ra — tốt khi sạch, thông thoáng, cân bằng.',
      '**Tích Âm đức**: tích phúc — “áo giáp” che chở ta khi nghiệp xấu chín muồi.',
      '**Độc thư**: tự bồi dưỡng kiến thức, kỹ năng, tư duy, bản lĩnh — “rèn nội công”.',
      'Ba yếu tố sau **gần như 100% nằm trong tay ta**.'
    ] },
    { t: 'fig', d: 'donut', o: { center: 'Cải số', center2: '100%' }, title: 'Tự lực và Tha lực', cap: 'Ước lượng của tác giả: tự lực quyết định khoảng 70%, tha lực khoảng 30%.' },
    { t: 'h', x: 'Tự lực 1: Phúc đức — nền tảng của nền tảng', i: 'heart' },
    { t: 'p', x: 'Phúc gồm phần tích từ các đời trước (thấy qua lá số, không đổi được) và phần **tích ở đời này** — phần duy nhất làm thay đổi “tổng phúc”.' },
    { t: 'compare', cols: [
      { t: 'Không gieo nhân xấu', i: 'ban', tone: 'red', items: ['Không làm việc trái đạo lý, trái pháp luật.', 'Không làm điều gây hại cho người khác và cho chính mình.'] },
      { t: 'Tích cực gieo nhân lành', i: 'seed', tone: 'jade', items: ['Sẵn lòng giúp người, biết cho đi.', 'Thương cả người dưng, cả loài vật.', 'Cho có trí tuệ: đúng chỗ, giúp được người chứ không hại thêm.'] }
    ] },
    { t: 'p', x: 'Hình ảnh của tác giả: phúc như **cái bình chứa** những thành tựu Trời ban — phúc nhiều thì bình lớn, chứa được nhiều. Đời nay nhiều rủi ro khó lường (tai nạn, lừa đảo…); khi “phần người” đã hết đường tính toán thì phúc là thứ che chở.' },
    { t: 'h', x: 'Tự lực 2: Thân – Khẩu – Ý', i: 'user' },
    { t: 'cards', cols: 3, items: [
      { i: 'hand', t: 'Thân — hành động', x: 'Chân, thiện, nhẫn: thật, lành, biết nhịn.', tone: 'gold' },
      { i: 'mouth', t: 'Khẩu — lời nói', x: 'Trung thực, từ ái: cảm thông, động viên, nhẹ nhàng. Chưa rõ thì chưa nói; đừng vội hùa theo đám đông.', tone: 'blue' },
      { i: 'brain', t: 'Ý — suy nghĩ', x: 'Tích cực, nhìn mặt tốt của sự việc. Theo luật hấp dẫn: tỏa ra gì sẽ hút về nấy.', tone: 'jade' }
    ] },
    { t: 'note', tone: 'tip', x: 'Sống thiện, sống nhường nhịn **không hề thua thiệt** như người đời hay nói. Nhìn bằng con mắt của Đạo, đó là con đường tối ưu.' },
    { t: 'h', x: 'Tha lực: những hỗ trợ bên ngoài', i: 'users' },
    { t: 'p', x: 'Đá phong thủy, phong thủy, bùa chú, cầu nguyện là sức của bên ngoài, xếp sau tự lực.' },
    { t: 'link', href: '#/hoc/nhap-mon/tha-luc', i: 'users', title: 'Tha lực', x: 'Tác giả nói gì về từng loại, dùng thế nào cho phải.' },
    { t: 'note', tone: 'key', title: 'Thứ tự ưu tiên', x: 'Tự lực trước, tha lực sau. Tha lực tốt nhất cũng chỉ như “dầu bôi trơn” giúp mọi việc thuận hơn — nó **không thay đổi được vận mệnh** nếu bản thân không thay đổi.' }
  ],
  remember: ['Nhất Mệnh, nhì Vận, tam Phong thủy, tứ tích Âm đức, ngũ Độc thư — ba yếu tố sau nằm trong tay ta.', 'Tự lực ~70%: Phúc đức + Thân Khẩu Ý. Tha lực ~30%.', 'Phúc là “bình chứa” và “áo giáp”.', 'Tha lực chỉ hỗ trợ; không thay thế y tế, không thay đổi được nhân quả.']
}

export default lesson
