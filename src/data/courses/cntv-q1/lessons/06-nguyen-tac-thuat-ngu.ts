import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'nguyen-tac-thuat-ngu',
  title: 'Năm nguyên tắc và những từ hay gặp', sub: 'Cư, ngộ, đới, hội chiếu, Nam đẩu, Bắc đẩu', i: 'dict', min: 9,
  goals: ['Áp dụng 5 nguyên tắc trước khi luận.', 'Đọc hiểu cách viết tắt trong sách Tử Vi.', 'Chia được 14 chính tinh theo hai chòm và hai đẩu.'],
  blocks: [
    { t: 'lead', x: 'Sách Tử Vi thường viết rất cô đọng, kiểu “Kình Đà ngộ Tang Hổ”. Bài này cho bạn chìa khóa để đọc những câu như vậy, cùng 5 nguyên tắc giúp cân nhắc nặng nhẹ.' },
    { t: 'h', x: 'Năm nguyên tắc', i: 'scale' },
    { t: 'steps', items: [
      { t: 'Chính tinh mạnh hơn phụ tinh', x: 'Chính tinh tốt mà phụ tinh xấu thì chỉ bớt tốt, không thành xấu. Khi hãm, phúc tinh chỉ kém tốt, còn hung tinh mới thật sự xấu.' },
      { t: 'Tuần, Triệt làm giảm, không làm đảo', x: 'Tốt thì bớt tốt, xấu thì bớt xấu. Sát Phá Tham hãm gặp Tuần Triệt sẽ về khoảng bình hòa, không còn đáng ngại như trước.' },
      { t: 'Thứ tự quan trọng', x: 'Mệnh → Thân → Phúc → Đại vận → Tiểu vận. Nền tốt mà gặp đại vận xấu thì chỉ giảm tốt.' },
      { t: 'Không luận từ một sao, một cung', x: 'Một cung chịu ảnh hưởng của chính nó và 3 cung hội chiếu.' },
      { t: 'Cung mạnh hơn hạn', x: 'Cung quyết định trần. Vận tốt đi qua một cung Tài yếu chỉ giúp tiền bạc khá hơn, không biến thành cự phú.' }
    ] },
    { t: 'example', i: 'hourglass', title: 'Ví dụ cho nguyên tắc 5', x: 'Cung Phối bị Triệt thì dưới 3x tuổi chuyện hôn nhân khó thành. Trong thời gian đó dù vận có Đào Hồng Hỷ là các sao cưới hỏi thì cũng khó vượt qua cái Triệt của cung.' },

    { t: 'h', x: 'Từ điển bỏ túi', i: 'dict' },
    { t: 'kv', items: [
      ['An sao', 'Phân bố các sao vào 12 cung theo quy tắc để thành lá số.'],
      ['Cư, thủ, tọa', 'Đóng ở. “Tham Lang cư Tuất”: Tham Lang nằm ở ô Tuất.'],
      ['Đơn thủ, độc tọa', 'Chỉ một chính tinh trong cung.'],
      ['Đồng cung', 'Hai sao cùng một ô.'],
      ['Ngộ, gặp', 'Gặp nhau, thường xét trong tam phương tứ chính.'],
      ['Hội chiếu', 'Đến từ hai cung tam hợp hoặc cung xung chiếu.'],
      ['Giáp', 'Nằm ở hai ô kề hai bên.'],
      ['Đới', 'Mang thêm tính chất. “Thủy đới Hỏa”: gốc Thủy, có thêm tính Hỏa.'],
      ['Đắc', 'Nghĩa hẹp là một mức sáng; nghĩa rộng là chung cho Miếu, Vượng, Đắc.'],
      ['Vô chính diệu', 'Cung không có chính tinh nào.'],
      ['TTSM', 'Viết tắt của Thìn Tuất Sửu Mùi.']
    ] },
    { t: 'fig', d: 'brightScale', title: 'Thang độ sáng', cap: 'Tác giả ví: Miếu khoảng 10, Vượng 8, Đắc 6. Bình hòa không tốt không xấu.' },

    { t: 'h', x: 'Hai chòm, hai đẩu', i: 'stars' },
    { t: 'p', x: 'Khi an sao, 14 chính tinh đi theo hai chòm. Tử Vi và Thiên Phủ luôn đối xứng nhau qua trục Dần – Thân.' },
    { t: 'compare', cols: [
      { t: 'Chòm Tử Vi (6 sao, an nghịch)', i: 'crown', tone: 'gold', items: ['Tử Vi, Thiên Cơ, Thái Dương', 'Vũ Khúc, Thiên Đồng, Liêm Trinh'] },
      { t: 'Chòm Thiên Phủ (8 sao, an thuận)', i: 'layers', tone: 'blue', items: ['Thiên Phủ, Thái Âm, Tham Lang, Cự Môn', 'Thiên Tướng, Thiên Lương, Thất Sát, Phá Quân'] }
    ] },
    { t: 'table', head: ['Nhóm', 'Gồm', 'Ảnh hưởng mạnh ở'], rows: [
      ['Nam đẩu (7 sao)', 'Phủ, Cơ, Tướng, Lương, Đồng, Thất Sát, Thái Dương', 'Nửa sau của vận'],
      ['Bắc đẩu (7 sao)', 'Tử Vi, Thái Âm, Tham, Cự, Liêm, Vũ, Phá', 'Nửa đầu của vận']
    ], cap: 'Cung vận có Tuần hoặc Triệt thì đảo lại.' },
    { t: 'note', tone: 'tip', title: 'Mẹo nhớ Nam đẩu', x: 'Năm sao tên bắt đầu bằng chữ “Thiên” (Phủ, Cơ, Tướng, Lương, Đồng) cộng hai sao vần “Th”: Thất Sát, Thái Dương. Còn lại là Bắc đẩu.' },
    { t: 'note', tone: 'info', x: 'Các sách không thống nhất hoàn toàn: có nơi xem Tử Vi thuộc cả hai đẩu, có nơi xếp Thái Dương, Thái Âm vào nhóm “trung thiên”. Khóa học theo cách chia ở trên.' }
  ],
  remember: ['Mệnh → Thân → Phúc → Đại vận → Tiểu vận.', 'Tuần Triệt chỉ làm nhẹ đi, không đổi trắng thay đen.', 'Cung là trần, vận là lúc lên xuống dưới cái trần đó.', 'Nam đẩu mạnh nửa sau vận, Bắc đẩu mạnh nửa đầu.']
}

export default lesson
