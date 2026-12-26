import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tam-thuc-nhan-qua',
  title: '8 thức và kho hạt giống', sub: 'Duy thức học giải thích Nhân Quả vận hành ra sao', i: 'brain', min: 10,
  goals: ['Kể được 8 thức và việc của từng thức.', 'Hiểu vì sao một ý nghĩ cũng là gieo nhân.', 'Biết khi nào hạt giống trổ quả, khi nào hư đi.'],
  blocks: [
    { t: 'lead', x: 'Muốn hiểu Nhân Quả thì phải biết “cái gì ghi lại” mọi điều ta làm, nói, nghĩ. Duy thức học của đạo Phật trả lời bằng **8 thức**. Bài này hơi trừu tượng, bạn đọc để hiểu, không cần thuộc.' },
    { t: 'h', x: 'Căn, trần và thức', i: 'eye' },
    { t: 'p', x: '**Thức** là khả năng nhận biết và phân biệt. Thức không tự có, nó chỉ sinh ra khi **căn** (giác quan) gặp **trần** (ngoại cảnh). Không có giác quan thì không có cảm giác; có giác quan mà không có gì để tiếp xúc thì cũng không.' },
    { t: 'table', head: ['Căn (giác quan)', 'Trần (ngoại cảnh)', 'Thức sinh ra', 'Nhận biết'], rows: [
      ['Mắt', 'Sắc', '1. Nhãn thức', 'Hình ảnh, màu sắc'],
      ['Tai', 'Thanh', '2. Nhĩ thức', 'Âm thanh'],
      ['Mũi', 'Hương', '3. Tỷ thức', 'Mùi'],
      ['Lưỡi', 'Vị', '4. Thiệt thức', 'Vị'],
      ['Thân', 'Xúc', '5. Thân thức', 'Cảm giác khi chạm: nóng, lạnh, êm, đau']
    ], cap: 'Năm thức đầu, gọi là tiền ngũ thức' },
    { t: 'note', tone: 'info', x: 'Bản thân giác quan không tốt không xấu. Khen chê, tốt xấu là do **thức** phân biệt.' },
    { t: 'h', x: 'Thức thứ 6: Ý, người dẫn đầu', i: 'bulb' },
    { t: 'example', i: 'seed', title: 'Nhìn một bông hoa', x: 'Khoảnh khắc đầu tiên mắt chạm bông hoa, ta chưa có khái niệm gì về hình dáng, màu sắc. Chỉ khi **ý thức** có mặt thì mới thành “bông hoa đỏ, đẹp”. Vậy một sự vật hiện ra trọn nghĩa khi có đủ ba thứ: căn, trần, thức.' },
    { t: 'ul', items: [
      'Ý thức phân biệt cả những thứ **có hình tướng** lẫn những hình ảnh **trong nội tâm**.',
      'Ý thức có đủ ba tính: **thiện, ác**, và **vô ký** (không thiện không ác).',
      'Ý thức **ghi nhớ và hồi tưởng**, làm sống lại chuyện đã qua; năm thức trước không làm được.',
      'Trong ba nghiệp thân, khẩu, ý thì **ý nghiệp dẫn đầu** và làm chủ mọi hành động. Ý đưa người ta lên bậc Thánh, mà cũng chính ý làm người ta chìm trong biển khổ sinh tử.'
    ] },
    { t: 'h', x: 'Thức thứ 7 và thứ 8: băng chuyền và nhà kho', i: 'layers' },
    { t: 'compare', cols: [
      { t: 'Thức 7: Mạt-na thức', i: 'cycle', tone: 'blue', items: ['Làm việc thường trực như một **băng chuyền**.', 'Gom hình ảnh, ý niệm từ 6 thức đầu đưa vào kho.', 'Lấy kinh nghiệm cũ trong kho ra để ý thức nhớ lại, làm cơ sở nhận xét chuyện mới.'] },
      { t: 'Thức 8: A-lại-ya thức', i: 'home', tone: 'jade', items: ['Còn gọi là [[Tàng thức]] hay Tạng thức: **nhà kho**, vi tế và quan trọng nhất.', 'Sức chứa vô tận: mọi khái niệm mà ý thức đã can dự, thiện hay ác, đều nằm đó dưới dạng **hạt giống** (chủng tử).', 'Giác quan ngừng rồi, hạt giống vẫn ngầm hoạt động. Vì thế mới nói “tác ý là nghiệp”.'] }
    ] },
    { t: 'fig', d: 'tamThuc', title: 'Thử gieo hạt vào kho', cap: 'Cùng một cảnh, cách tâm bạn phản ứng quyết định hạt giống là lành hay xấu.' },
    { t: 'h', x: 'Khi nào hạt giống trổ quả?', i: 'hourglass' },
    { t: 'p', x: 'Hạt giống trong kho chờ “một trận mưa duyên”. Có ba khả năng:' },
    { t: 'cards', cols: 3, items: [
      { i: 'seed', t: 'Gặp thuận duyên', x: 'Hạt đủ mạnh, đủ điều kiện thì nảy mầm. Người gieo nhận quả của mình.', tone: 'gold' },
      { i: 'ban', t: 'Gặp nghịch duyên', x: 'Hạt đang chuyển mình mà bị duyên ngược chặn lại thì **hư đi**, không trổ quả nữa.', tone: 'red' },
      { i: 'clock', t: 'Chưa đủ duyên', x: 'Hạt vẫn nằm trong kho ở dạng tiềm năng, chờ dịp khác.', tone: 'blue' }
    ] },
    { t: 'example', i: 'scale', title: 'Hai người cùng làm ác cả đời', items: [
      '**Người thứ nhất**: cuối đời không làm ác nữa, nhưng lúc sắp mất, hạt ác cũ quá mạnh lấn át hạt lành, hình ảnh việc ác hiện lên làm tâm rối loạn. Người ấy rơi vào đường ác.',
      '**Người thứ hai**: cuối đời bỏ ác làm lành. Lúc sắp mất, hạt ác cũng trỗi dậy, nhưng nhờ duyên tốt có người nhắc nhớ những việc lành đã làm, nhớ danh hiệu Phật, Bồ Tát, tâm người ấy lắng lại. Hạt ác không còn dịp trổ, hạt lành đưa người ấy sang cõi lành.'
    ] },
    { t: 'h', x: 'Rút ra điều gì cho mình?', i: 'heart' },
    { t: 'p', x: 'Tàng thức “vừa hằng lại vừa chuyển”: giữ lâu dài mà vẫn thay đổi. Gieo thêm thật nhiều hạt lành thì hạt xấu có thể **bị đẩy lui, được gột bớt một phần hoặc hoàn toàn**.' },
    { t: 'note', tone: 'heart', title: 'Nói bình dân', x: 'Muốn đời nhiều tốt ít xấu thì lo **tăng tỷ lệ hạt tốt trong kho**, bằng việc làm, lời nói và ý nghĩ tốt. Quả đến lúc nào, nặng nhẹ ra sao còn tùy duyên và tùy chính ta.' }
  ],
  remember: ['Căn gặp trần thì sinh thức; tốt xấu là do thức phân biệt.', '6 thức đầu tạo ý niệm, thức 7 là băng chuyền, thức 8 là nhà kho.', 'Trong thân, khẩu, ý thì ý dẫn đầu.', 'Hạt giống gặp thuận duyên thì trổ quả, gặp nghịch duyên thì hư, chưa đủ duyên thì nằm chờ.', 'Tăng tỷ lệ hạt lành là cách đổi quả.']
}

export default lesson
