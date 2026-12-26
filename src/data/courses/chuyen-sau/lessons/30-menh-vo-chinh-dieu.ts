import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'menh-vo-chinh-dieu',
  title: 'Mệnh vô chính diệu: tám trường hợp', sub: 'Nhà không có chủ, ai sẽ giữ nhà?', i: 'door', min: 14,
  goals: ['Xếp được một Mệnh vô chính diệu vào tám trường hợp.', 'Phân biệt Đắc, Kiến và Ngộ tam không.', 'Biết khi nào mượn được sao cung chiếu.'],
  blocks: [
    { t: 'lead', x: '[[Vô chính diệu]] là cung Mệnh không có chính tinh nào. Phần này theo cụ Thiên Lương trong *Tử vi nghiệm lý*, xếp từ tốt nhất.' },
    { t: 'compare', cols: [
      { t: 'Ưu điểm', i: 'check', tone: 'jade', items: ['Quyền biến, sắc sảo, nhạy bén hơn người', 'Đa năng, dễ thích nghi', 'Dễ thành công ở hậu vận', 'Hoàn cảnh rèn bản lĩnh'] },
      { t: 'Khuyết điểm', i: 'alert', tone: 'red', items: ['Gốc không vững, như nhà không nóc', 'Khó đóng vai chính', 'Khó phát sớm, phát sớm thì đáng lo', 'Nghị lực kém. Lo cho người dễ, lo cho mình khó'] }
    ] },
    { t: 'h', x: 'Hai cách tốt', i: 'crown' },
    { t: 'h3', x: '1. Hung tinh độc thủ: tốt nhất' },
    { t: 'p', x: 'Mạng Kim hay Hỏa có sát tinh **đắc, cùng hành với mạng** làm chủ nhà, không bị Tuần Triệt xâm phạm.' },
    { t: 'table', head: ['Mạng', 'Cần một trong các sao'], rows: [['Kim', 'Kình Dương, Đà La, Linh Tinh, Bạch Hổ đắc'], ['Hỏa', 'Địa Không, Địa Kiếp, Hỏa Tinh, Thiên Không đắc, hoặc Tuần đứng một mình']] },
    { t: 'p', x: 'Tung hoành, lẫy lừng, mức độ tùy các sao phò tá. Có Khoa Quyền Lộc chiếu, hung tinh miếu ở tam hợp là thượng cách. Phải tránh Triệt và ác sát tinh khác cùng cung. Ngược lại, nếu hung tinh **hãm** khắc mạng, xung chiếu và tam hợp lại có sát tinh, thì là cách thương tật hay yểu nếu Phúc xấu.' },
    { t: 'h3', x: '2. Nhật Nguyệt chiếu về: tốt nhì' },
    { t: 'cards', cols: 2, items: [
      { t: 'Nhật Nguyệt tịnh minh', i: 'sun', tone: 'gold', x: 'Mệnh ở Mùi, Nguyệt ở Hợi, Nhật ở Mão cùng chiếu, Mệnh có Tuần và Hóa Kỵ đắc. Thông minh, luôn ở cạnh người đứng đầu, quyền chỉ thua vua.' },
      { t: 'Nhật Nguyệt chiếu hư không', i: 'moon', tone: 'blue', x: 'Nhật và Nguyệt miếu vượng hợp chiếu, Mệnh như bầu trời không gợn mây. Đa tài, đa mưu như Gia Cát Lượng.' }
    ] },
    { t: 'ul', items: [
      'Đúng cách phải **không** có Tuần Triệt, **không** có sao xấu ở Mệnh. Nên có Thiên Không hay Thiên Hư. Riêng cách tịnh minh ở trên lại cần Tuần.',
      'Có Tuần Triệt thì chỉ được cái vỏ phú quý. Sách khác có câu phú coi Tuần Triệt ở đây là đẹp, nên hai ý này chưa thống nhất.',
      'Có Địa Kiếp, Hỏa Linh, Phục Binh ở Mệnh thì Nhật Nguyệt sáng chiếu vào chẳng khác gì vạch áo cho người xem lưng: vẫn thành công nhưng ai cũng biết cái xấu của mình. Khi đó Nhật Nguyệt hãm lại hay hơn.',
      'Nên làm **phó, làm người phò tá** thì mới lâu bền.'
    ] },
    { t: 'h', x: 'Ba chữ “tam không”', i: 'ban' },
    { t: 'p', x: 'Tam không là **Tuần Không, Thiên Không, Địa Không**. Nhiều sách không tính Triệt.' },
    { t: 'table', head: ['Trường hợp', 'Điều kiện', 'Nghĩa'], rows: [
      ['3. **Đắc** tam không', 'Mạng Hỏa, một Không đắc ở Mệnh, hai Không tam hợp, Mệnh không có trung tinh đắc cách', 'Được. Giàu sang lớn.'],
      ['4. **Kiến** tam không', 'Một Không ở Mệnh, hai Không tam hợp, nhưng Mệnh có hung tinh hay trung tinh đắc cách', 'Chỉ thấy. Có tiếng mà không có miếng, phú quý như giấc mộng, như ngồi nhìn người khác đếm tiền.'],
      ['5. **Ngộ** tam không', 'Mệnh có sát tinh khắc mạng, ba Không tam hợp hay chiếu', 'Không nghèo thì yểu.']
    ] },
    { t: 'h', x: 'Ba trường hợp còn lại', i: 'layers' },
    { t: 'table', head: ['Trường hợp', 'Điều kiện', 'Nghĩa'], rows: [
      ['6', 'Mệnh có sát tinh khắc mạng, lại bị hợp chiếu, xung sát', 'Rất xấu. Rất cần Triệt ở Mệnh để thoát.'],
      ['7', 'Sát tinh đắc ở Mệnh, trung tinh đắc chiếu về, mà Mệnh có Tuần', 'Hão huyền.'],
      ['8', 'Không sát tinh đắc, không có Không nào, trung tinh đắc chiếu về, không phạm Tuần Triệt', 'Luận bình thường theo tam phương tứ chính, mượn chính tinh cung chiếu.']
    ] },
    { t: 'h', x: 'Khi nào cần Tuần Triệt giữ nhà', i: 'shield' },
    { t: 'ul', items: [
      'Mệnh không có sao cùng hành với mạng, có hung tinh hãm, tam phương có ác sát: rất cần Tuần Triệt. Không có thì dễ ác bệnh hay thương tật. Có thì tránh được, nhưng đời chỉ trung bình. **Bình an là được.**',
      'Tam phương lẫn lộn cát hung mà Mệnh không có Triệt bảo vệ: sách ghi là suốt đời nghèo hèn.',
      'Có hung tinh đắc cách hay nhiều trung tinh tốt, nhưng một Không thủ, hai Không chiếu: cách phù vân, có rồi không.',
      'Hung tinh khắc mạng, Không hội chiếu: nghèo, yểu.',
      'Trường hợp xấu thì “đắc nhất Triệt nhi khả bằng”: được một Triệt ở Mệnh là yên. Mệnh tốt mà gặp Triệt thì bị phá nhiều.',
      'Chỉ có nhị không, nhất không hay không có Không nào cũng chưa chắc xấu. Điều cần nhất là **cung Phúc tốt**.'
    ] },
    { t: 'h', x: 'Mượn sao cung chiếu', i: 'refresh' },
    { t: 'p', x: 'Theo cách xét kỹ này, chỉ mượn được chính tinh cung chiếu khi tam hợp của cung mình **khắc** tam hợp của cung chiếu.' },
    { t: 'compare', cols: [
      { t: 'Cung ở Tý, chiếu Ngọ', i: 'check', tone: 'jade', items: ['Thân Tý Thìn là Thủy', 'Dần Ngọ Tuất là Hỏa', 'Thủy khắc Hỏa: **mượn được**'] },
      { t: 'Cung ở Ngọ, chiếu Tý', i: 'ban', tone: 'red', items: ['Hỏa bị Thủy khắc', '**Không mượn được**'] }
    ] },
    { t: 'h', x: 'Cung Phúc và cung Ách trống lại tốt', i: 'c_phuc' },
    { t: 'kv', items: [
      ['Phúc vô chính diệu', 'Vùng hư không, cái phúc cao quý, nhất là khi có Nhật Nguyệt chiếu. Thêm Tuần để hút Nhật Nguyệt thì càng đẹp.'],
      ['Ách vô chính diệu', 'Không có hung họa, còn hơn cả có Triệt ở Ách. Tác giả nghi ngờ điều này: không có sao hãm thì tốt rồi, nhưng có chính tinh đắc ở Ách cũng tốt chứ? Bạn thử kiểm thêm.']
    ] },
    { t: 'note', tone: 'heart', title: 'Bình dị là ổn', x: 'Dù cách tốt đến đâu, Mệnh vô chính diệu cũng khó được cái tốt to lớn trọn vẹn. Rơi vào cách đẹp thì bùng lên rất mạnh nhưng thường không thọ. Quan trọng là xem vòng Thái Tuế ở Mệnh, Thân để biết cách sống. Sống bậc trung, bình dị thì yên.' }
  ],
  remember: ['Mạng Kim, Hỏa cần sát tinh đắc cùng hành giữ Mệnh.', 'Đắc là được, Kiến là chỉ thấy, Ngộ là gặp họa.', 'Nên làm phó, làm người phò tá.', 'Cung Phúc tốt thì không đáng lo.']
}

export default lesson
