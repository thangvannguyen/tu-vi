import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'thuan-nghich-can-chi',
  title: 'Âm dương thuận nghịch và Can Chi năm sinh', sub: 'Trời cho mình nhiều hay ít', i: 'yinyang', min: 17,
  goals: ['Biết mình thuận lý hay nghịch lý.', 'So được Can với Chi của năm sinh.', 'So được tuổi mình với một năm hạn.'],
  blocks: [
    { t: 'lead', x: 'Năm sinh và cung Mệnh cùng dương hoặc cùng âm là **âm dương thuận lý**. Một bên âm, một bên dương là **âm dương nghịch lý**. Phần mềm lập lá số thường ghi sẵn ở ô giữa.' },
    { t: 'table', head: ['', 'Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'], rows: [
      ['Can dương', 'Giáp', 'Bính', 'Mậu', 'Canh', 'Nhâm'],
      ['Can âm', 'Ất', 'Đinh', 'Kỷ', 'Tân', 'Quý'],
      ['Chi dương', 'Dần', 'Ngọ', 'Thìn, Tuất', 'Thân', 'Tý'],
      ['Chi âm', 'Mão', 'Tỵ', 'Sửu, Mùi', 'Dậu', 'Hợi']
    ], cap: 'Đếm theo thứ tự, số lẻ là dương, số chẵn là âm.' },
    { t: 'example', i: 'calc', title: 'Tuổi Thân, Mệnh ở Hợi', x: 'Đếm từ Tý là 1: Thân là 9, số lẻ, dương. Hợi là 12, số chẵn, âm. Một dương một âm: **nghịch lý**.' },
    { t: 'h', x: 'Thuận và nghịch khác nhau thế nào?', i: 'yinyang' },
    { t: 'compare', cols: [
      { t: 'Thuận lý', i: 'check', tone: 'jade', items: ['Sao tốt dồn vào những cung quan trọng, lá số trung bình trở lên.', 'Như thuyền xuôi gió. Lá số đẹp nữa thì làm nên việc lớn.', 'Dễ quên chuyện phúc đức. Say danh lợi mà làm điều bất thiện thì hết phúc sẽ rơi tự do.'] },
      { t: 'Nghịch lý', i: 'refresh', tone: 'blue', items: ['Nhiều thử thách, lên xuống, thành tựu khó bằng.', 'Cường cung hay có phúc tinh che chở.', 'Gặp trở ngại nên dễ biết quay đầu tìm đến Đạo. Càng tranh giành thì càng khổ.'] }
    ] },
    { t: 'p', x: 'Ba nhóm phúc tinh dành cho người nghịch lý:' },
    { t: 'kv', items: [
      ['Thiên Quan, Thiên Phúc', 'Ơn trên che chở.'],
      ['Thiên Khôi, Thiên Việt', 'Khả năng gánh vác, làm nên việc.'],
      ['Tứ Đức', 'Chỉ con đường nên đi cho người đang gặp Thiên Không, Kiếp Sát, Đào Hoa: đừng quá tham vọng thì khi ngã đau còn được đỡ.']
    ] },
    { t: 'h', x: 'Người và cung: bốn kiểu', i: 'users' },
    { t: 'table', head: ['Người', 'Cung Mệnh', 'Sách nói'], rows: [
      ['Âm', 'Âm', 'Hai lần âm: vẻ nhu mà thâm trầm, khôn ngoan'],
      ['Dương', 'Dương', 'Hai lần dương: quá cứng, rất nóng nảy'],
      ['Dương', 'Âm', 'Có thực lực mà kín đáo, biết mình biết người'],
      ['Âm', 'Dương', 'Kém thực lực, sống giả tạo, nhiệt tình vay mượn']
    ] },
    { t: 'note', tone: 'warn', title: 'Tác giả phản đối dòng cuối', x: 'Tác giả tuổi Mão là âm, Mệnh ở Tuất là dương, và thấy **hoàn toàn không đúng** với mình. Sách xưa nói không hẳn đúng hết, hãy tự kiểm.' },
    { t: 'h', x: 'Tháng dương, giờ dương: hai điểm cộng', i: 'clock' },
    { t: 'p', x: 'Giờ sinh định khoảng cách giữa Mệnh và Tả Hữu. Tháng sinh định khoảng cách giữa Mệnh và Xương Khúc. Sinh tháng dương, giờ dương thì cường cung gặp Tả Hữu, Xương Khúc mà tránh được Hình Riêu, Không Kiếp.' },
    { t: 'table', head: ['Sinh vào', 'Được gì'], rows: [
      ['Giờ Dần, Ngọ, Tuất', 'Tả Phù ở bộ Mệnh, Tài, Quan'],
      ['Giờ Thân, Tý, Thìn', 'Tả Phù ở bộ Phúc, Di, Phối'],
      ['Tháng 1, 5, 9', 'Văn Xương ở bộ Mệnh, Tài, Quan'],
      ['Tháng 3, 7, 11', 'Văn Xương ở bộ Phúc, Di, Phối']
    ] },
    { t: 'p', x: 'Văn Xương là dương: kiến thức, lý trí, được người trọng. Văn Khúc là âm: nghệ thuật, cảm xúc, được người thích. Lỡ sinh tháng âm hay giờ âm thì coi như đời trước tạo ít nhân lành. Can đảm mà trả, trả rồi mới nhẹ nợ.' },
    { t: 'h', x: 'Can và Chi của năm sinh', i: 'calendar' },
    { t: 'p', x: '**Can là gốc**, là trời, là phúc đức. **Chi là ngọn**, là đất, là thân thế. Theo cụ Thiên Lương, so hành của Can với hành của Chi thì biết trời cho mình nhiều hay ít.' },
    { t: 'table', head: ['Hạng', 'Quan hệ', 'Ví dụ', 'Nghĩa'], rows: [
      ['1', 'Can sinh Chi', 'Ất Tỵ: Mộc sinh Hỏa', 'Trời sinh đất, hợp đạo lý. Phúc lớn, lợi thế hơn người, như diều gặp gió'],
      ['2', 'Can Chi cùng hành', 'Ất Mão: đều Mộc', 'Nhiều thuận lợi, bình yên, năng lực vững chắc'],
      ['3', 'Chi sinh Can', 'Nhâm Thân: Kim sinh Thủy', 'Đất sinh trời, hơi ngược nhưng vẫn là sinh. May mắn nhiều hơn thực lực'],
      ['4', 'Can khắc Chi', 'Mậu Tý: Thổ khắc Thủy', 'Đời nhiều trở ngại'],
      ['5', 'Chi khắc Can', 'Bính Tý: Thủy khắc Hỏa', 'Đã khắc còn ngược. Nhiều nghịch cảnh, chua cay']
    ], cap: 'Đây chỉ là một yếu tố trong hàng trăm yếu tố.' },
    { t: 'fig', d: 'canChi', title: 'Xem Can Chi, nạp âm của một năm' },
    { t: 'h', x: 'So tuổi mình với năm hạn', i: 'scale' },
    { t: 'p', x: 'So ba lớp: Can với Can, Chi với Chi, [[nạp âm]] với nạp âm. Can là gốc, việc xảy ra là do Can. Chi cho biết hợp hay xung. Nạp âm mới đầy đủ: **nạp âm được sinh thì hạn xấu cũng không đến nỗi**. Tác giả cho ba lớp nặng bằng nhau.' },
    { t: 'table', head: ['Thứ tự', 'Tuổi mình (ta) so với năm hạn', 'Điểm'], rows: [
      ['Tốt nhất', 'Ta được sinh (sinh nhập)', 'Cộng'],
      ['Tốt nhì', 'Cùng hành (tương hòa)', 'Cộng'],
      ['Tốt ba', 'Ta khắc nó (khắc xuất)', 'Cộng nhẹ'],
      ['Hơi xấu', 'Ta sinh nó (sinh xuất)', 'Trừ nhẹ'],
      ['Xấu', 'Nó khắc ta (khắc nhập)', 'Trừ']
    ] },
    { t: 'example', i: 'calc', title: 'Tuổi Nhâm Thân gặp năm Tân Sửu 2021', x: ['Can: Tân (Kim) sinh Nhâm (Thủy).', 'Chi: Sửu (Thổ) sinh Thân (Kim).', 'Nạp âm: Thổ sinh Kim.', 'Ba điểm cộng: một năm nhiều may mắn.'] },
    { t: 'example', i: 'alert', title: 'Tuổi Ất Mão gặp năm Tân Sửu 2021', x: 'Tân (Kim) khắc Ất (Mộc): một điểm trừ ở lớp Can. Còn phải xem Chi, nạp âm và nhiều thứ khác rồi mới cộng lại.' },
    { t: 'note', tone: 'info', title: 'Chữ “hạn”', x: '“Hạn” nghĩa là một khoảng thời gian, không phải vận xấu. Đại hạn là đại vận, tiểu hạn là tiểu vận.' },
    { t: 'h', x: 'Bệnh hay gặp theo Can và mạng', i: 'c_tat' },
    { t: 'table', head: ['Người', 'Gặp', 'Sách nhắc'], rows: [
      ['Giáp, Ất hoặc mạng Mộc', 'Thiên Hình (Kim)', 'Dễ bị mổ, có sẹo, hoặc yếu gan'],
      ['Bính, Đinh hoặc mạng Hỏa', 'Hóa Kỵ (Thủy)', 'Nạn sông nước, tim, máu, hoặc danh tiếng bị kìm'],
      ['Mậu, Kỷ hoặc mạng Thổ', 'Hóa Kỵ (Thủy)', 'Sự nghiệp trồi sụt, tiêu hóa kém'],
      ['Canh, Tân hoặc mạng Kim', 'Sát tinh hành Hỏa', 'Bệnh phổi, lửa bỏng'],
      ['Nhâm, Quý hoặc mạng Thủy', '', 'Hay làm ơn mắc oán, khó gần, bệnh nội thương, thận']
    ], cap: 'Tác giả ghi rõ là chưa kiểm chứng. Có bệnh thì đi khám, đừng dựa vào bảng này.' },
    { t: 'note', tone: 'info', x: 'Một điều lạ: trong năm hành chỉ có tuổi Giáp, Ất là không bao giờ có mạng cùng hành với Can. Không có tuổi Giáp hay Ất nào mạng Mộc.' },
    { t: 'note', tone: 'key', x: 'Những yếu tố trong bài này là **gió**, không phải con thuyền. Chính tinh và ba cung Mệnh, Thân, Phúc mới là con thuyền.' }
  ],
  remember: ['Cùng âm hoặc cùng dương là thuận lý.', 'Can là gốc, Chi là ngọn.', 'Can sinh Chi tốt nhất, Chi khắc Can khó nhất.', 'So năm hạn: Can, Chi, nạp âm.']
}

export default lesson
