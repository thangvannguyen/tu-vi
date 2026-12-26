import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'bon-nguyen-tac-ngu-hanh',
  title: 'Bốn nguyên tắc ngũ hành', sub: 'Sao, cung và bản mệnh sinh khắc ra sao', i: 'cycle', min: 16,
  goals: ['Biết thứ tự quan trọng của bốn nguyên tắc.', 'Đọc được Vượng, Tướng, Hưu, Tù, Tử.', 'Hiểu vì sao tính chất sao nặng hơn ngũ hành.'],
  blocks: [
    { t: 'lead', x: 'Lý tưởng là **cung sinh sao, sao sinh bản mệnh**. Ví dụ cung Thổ có Vũ Khúc hay Thất Sát hành Kim, cho người mạng Thủy.' },
    { t: 'fig', d: 'nguHanh', title: 'Vòng tương sinh, tương khắc' },
    { t: 'note', tone: 'key', title: 'Đặt đúng chỗ trước khi học', items: ['**Đắc hãm quan trọng hơn ngũ hành.** Đây là hai chuyện khác nhau.', 'Ngũ hành chỉ gia giảm. Sao sáng được sinh thì tốt thêm. Hung tinh hãm được sinh thì xấu thêm.', 'Tử Vi định tính, khó định lượng, và phúc đức còn làm thay đổi kết quả. Vì vậy tác giả thường bỏ qua phần này, chỉ giới thiệu để bạn nắm.'] },
    { t: 'p', x: 'Sao đồng cung cũng sinh khắc nhau. Vũ Khúc (Kim) cùng Thiên Phủ (Thổ): Thổ sinh Kim, nên Thiên Phủ hao bớt để Vũ Khúc mạnh lên.' },
    { t: 'h', x: 'Năm trạng thái', i: 'cycle' },
    { t: 'p', x: 'Luôn lấy **ta** làm gốc. Trong ba nguyên tắc đầu, ta là bản mệnh.' },
    { t: 'table', head: ['Quan hệ', 'Ta ở trạng thái', 'Nghĩa'], rows: [
      ['Cùng hành', '**Vượng**', 'Cả hai cùng mạnh lên.'], ['Nó sinh ta', '**Tướng**', 'Ta tốt lên nhiều.'], ['Ta sinh nó', '**Hưu**', 'Ta hao tổn, không được lợi.'],
      ['Ta khắc nó', '**Tù**', 'Ta bị bó tay. Tác giả hiểu là thấy không hợp, như cá không về được nước.'], ['Nó khắc ta', '**Tử**', 'Ta bị hại nặng nhất.']
    ] },
    { t: 'note', tone: 'info', title: 'Vượng hay Tướng tốt hơn?', x: 'Câu “Vượng Tướng Hưu Tù Tử” xếp Vượng đầu, chỗ khác lại nói Tướng tốt nhất. Không mâu thuẫn. Theo Dịch, trung dung là nhất, nên Vượng tốt nhất và bền. Tướng là được lợi nhiều nhưng dễ không bền: khi xét đại hạn, Tướng rơi vào hạn Thiên Không, được nhiều mà không thuận Đạo thì mất hết. Vượng là hạn Thái Tuế, hạn tốt nhất. Để đơn giản, cứ coi cả hai đều tốt.' },
    { t: 'h', x: 'Nguyên tắc 1: sao với bản mệnh', i: 'star' },
    { t: 'p', x: 'Quan trọng nhất. Bản mệnh là [[nạp âm]] của tuổi.' },
    { t: 'table', head: ['Quan hệ', 'Cát tinh sáng', 'Cát tinh hãm', 'Hung tinh đắc', 'Hung tinh hãm'], rows: [
      ['**Sao sinh Mệnh**: sao yếu đi, Mệnh mạnh lên', 'Lợi trọn vẹn', 'Vẫn lợi, không trọn', 'Mệnh cũng hưng thịnh', 'Ít hại'],
      ['**Cùng hành**: cả hai mạnh, sao là của mình', 'Hưởng trọn', 'Chịu trọn', 'Phát huy mạnh', 'Phát huy mạnh, nhưng Mệnh vẫn vững'],
      ['**Mệnh sinh sao**: sao mạnh, Mệnh hao', 'Không lợi, còn hao', 'Không lợi', 'Không lợi', 'Càng bất lợi'],
      ['**Mệnh khắc sao**: sao rất yếu, Mệnh bị bó', 'Lợi chẳng bao nhiêu', 'Ít bị ảnh hưởng', 'Hưởng ít cả tốt lẫn xấu', 'Rất ít hại'],
      ['**Sao khắc Mệnh**: xấu nhất', 'Mệt mỏi, cát mà không lành', 'Bất lợi', 'Cũng bị nguy hại', 'Dễ mang tai họa nhất']
    ] },
    { t: 'example', i: 'c_tai', title: 'Vũ Khúc sáng (Kim, tài tinh)', x: ['Mạng Kim, Thủy: tiền bạc tốt.', 'Mạng Hỏa: không hưởng bao nhiêu.', 'Mạng Thổ: có tiền mà mệt vì tiền.', 'Mạng Mộc: tiền đem hại đến.'] },
    { t: 'table', head: ['Mạng', 'Không Kiếp đắc (Hỏa)', 'Không Kiếp hãm'], rows: [
      ['Hỏa', 'Bạo phát, bạo tàn', 'Ít bị hại'], ['Thổ', 'Phát ít hơn, suy cũng ít hơn', 'Ít bị hại'], ['Mộc', 'Phát mạnh mà không ích gì, bạo tàn', 'Bị hại'],
      ['Kim', 'Phát rồi đem tai họa đến', 'Bị hại nhiều nhất'], ['Thủy', 'Phát ít nhất, hại cũng không bao nhiêu', 'Ít bị hại nhất']
    ] },
    { t: 'h', x: 'Nguyên tắc 2: bản mệnh với cung', i: 'home' },
    { t: 'p', x: 'Cho biết Mệnh thịnh hay suy. Mệnh thịnh thì gặp xấu cũng dễ thoát, Mệnh suy thì khó thoát.' },
    { t: 'fig', d: 'ladder5', title: 'Từ tốt nhất đến xấu nhất' },
    { t: 'p', x: 'Cung sinh Mệnh là tốt nhất, cùng hành là tốt, Mệnh sinh cung là xấu vì hao, Mệnh khắc cung là không lợi gì, cung khắc Mệnh là xấu nhất.' },
    { t: 'p', x: 'Nên phân cả âm dương. Dương Mộc là Mộc đang thịnh nên sinh cho cung cũng đỡ hao hơn âm Mộc. Mệnh Mộc sinh cho cung Ngọ (dương Hỏa) thì hao hơn sinh cho cung âm Hỏa.' },
    { t: 'h', x: 'Nguyên tắc 3: bản mệnh với tam hợp cung Mệnh', i: 'users' },
    { t: 'p', x: 'Làm như nguyên tắc 2 nhưng lấy hành của **tam hợp** chứa cung Mệnh.' },
    { t: 'example', i: 'target', title: 'Bốn ví dụ của sách', x: [
      '**Mạng Thủy, Phá Quân (Thủy)**: Mệnh ở Tý hay hơn ở Ngọ, vì tam hợp Thân Tý Thìn là Thủy, còn Dần Ngọ Tuất là Hỏa.',
      '**Thất Sát (Kim) miếu ở Dần**: mạng Kim tốt hơn mạng Mộc, vì nguyên tắc 1 nặng hơn nguyên tắc 3. Mạng Kim cùng hành với sao, dù bị tam hợp Hỏa khắc. Mạng Mộc bị sao khắc. Sách ghi mạng Mộc được tam hợp Hỏa sinh, nhưng đúng ra là Mộc sinh Hỏa, nên bị hao.',
      '**Không Kiếp miếu ở Tỵ hay hơn ở Hợi**: Tỵ là Hỏa, cùng hành với sao. Hợi là Thủy, khắc sao. Mạng Thổ, Hỏa hưởng mạnh nhất, lên nhanh xuống nhanh. Mạng Kim phát mà vô ích. Mạng Mộc phát mạnh nhưng khó tránh thăng trầm. Mạng Thủy phát ít, phá cũng ít.',
      '**Thất Sát miếu ở Dần gặp Tuần, dương nam mạng Kim**: Tuần đè mạnh đến 80% ở hậu vận, nên cái tốt gần như mất. Mạng Kim cùng hành với sao nên chịu trọn phần xấu. Mạng Hỏa khắc Kim nên chịu ít hơn.'
    ] },
    { t: 'h', x: 'Nguyên tắc 4: sao với cung', i: 'grid' },
    { t: 'p', x: 'Ít quan trọng nhất, chỉ gia giảm chút ít. Lần này lấy **cung** làm gốc, vì cung là địa thế, sao không làm yếu được cung. Ví dụ ở Dần Mão, Mộc đang vượng:' },
    { t: 'table', head: ['Sao hành', 'Trạng thái ở cung Mộc'], rows: [['Mộc', 'Vượng: không đổi'], ['Hỏa', 'Tướng: được hưng thịnh'], ['Thủy', 'Hưu: hao vì sinh cho cung'], ['Kim', 'Tù: Mộc quá thịnh, khắc không nổi'], ['Thổ', 'Tử: bị khắc mạnh nhất']] },
    { t: 'p', x: 'Dần là dương Mộc, đang cực thịnh. Mão là âm Mộc, đã bắt đầu suy. Vì vậy sao Thổ ở Dần bị khắc mạnh hơn ở Mão.' },
    { t: 'example', i: 'compass', title: 'Cùng độ sáng, khác cung', x: [
      '**Phá Quân hãm ở Dần Thân**: ở Dần, Thủy phải sinh Mộc nên tính hao tán yếu bớt. Ở Thân, Kim sinh Thủy nên tính hao tán tăng lên.',
      '**Tử Phủ miếu ở Dần Thân**: ở Dần bị cung khắc, ở Thân phải sinh cho cung. Cả hai nơi đều phát huy yếu đi.',
      '**Vũ Phá hãm ở Tỵ Hợi**: ở Tỵ, Vũ bị cung khắc nên suy nhiều, Phá suy ít. Ở Hợi, Vũ sinh cho cung và cho Phá, còn Phá cùng hành nên mạnh. Người mạng Kim có Mệnh ở Hợi dễ hao tiền: tài tinh Vũ nuôi hao tinh Phá.',
      '**Thất Sát miếu ở Dần Thân, mạng Thổ**: ở Dần bị cung khắc, lại sinh cho sao. Ở Thân sinh cho cả cung lẫn sao, càng hao. Sao mạnh lên mà không lợi cho mình, gặp hạn xấu dễ nguy.'
    ] },
    { t: 'h', x: 'Tính chất sao quan trọng hơn ngũ hành', i: 'scale' },
    { t: 'p', x: 'Người thuần một tính, hoặc ôn nhu hoặc cương quyết, dễ thành công hơn người nửa nạc nửa mỡ. Các sao cũng vậy.' },
    { t: 'table', head: ['Bộ sao', 'Nên gặp', 'Không nên gặp'], rows: [
      ['Cơ Nguyệt Đồng Lương', 'Xương Khúc, Hóa Khoa', 'Võ tinh'],
      ['Sát Phá Liêm Tham', 'Lục sát tinh đắc', 'Thất Sát gặp Xương Khúc, Đào Hồng thì chẳng ra gì'],
      ['Tử Phủ Vũ Tướng', 'Cát tinh', 'Rất kỵ Không Kiếp'],
      ['Nhật Nguyệt', 'Đào Hồng Hỷ, Xương Khúc', '–']
    ] },
    { t: 'p', x: 'Không Kiếp hành Hỏa sinh cho Tử Phủ hành Thổ, đáng lẽ tốt, nhưng thực tế **làm hỏng** bộ Tử Phủ vì tính nóng nảy, làm liều. Phá Quân thì nắm được Không Kiếp, vì cùng tính hung và hành Thủy khắc được Hỏa.' },
    { t: 'p', x: '**Hóa Khoa là đệ nhất giải thần**, chế được Không Kiếp, Hỏa Linh và Kình Đà (Kim đới Hỏa).' },
    { t: 'note', tone: 'tip', title: 'Tính tình đổi theo đại hạn', x: 'Mệnh Sát Phá Liêm Tham mà hạn gặp Cơ Nguyệt Đồng Lương thì mềm yếu, hay đổi ý, khó phát mạnh. Hạn gặp lục sát tinh đắc là gặp cùng phe, phát mạnh bạo.' },
    { t: 'h', x: 'Tóm lại', i: 'layers' },
    { t: 'steps', items: [
      { t: 'Sao với bản mệnh', x: 'Mệnh được sinh là tốt, kế đến là cùng hành.' }, { t: 'Bản mệnh với cung', x: 'Mệnh được sinh hoặc cùng hành thì tốt.' },
      { t: 'Bản mệnh với tam hợp cung Mệnh', x: 'Cũng như vậy.' }, { t: 'Sao với cung', x: 'Để biết sao mạnh thêm hay yếu đi, bổ sung cho bước 1.' }
    ] }
  ],
  remember: ['Đắc hãm trước, ngũ hành sau.', 'Sao với bản mệnh là quan trọng nhất.', 'Sao khắc Mệnh là xấu nhất, dù là cát tinh.', 'Hợp tính chất hơn hợp ngũ hành.']
}

export default lesson
