import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cung-sinh-cung',
  title: 'Cung nào nuôi cung nào?', sub: 'Tam hợp, nhị hợp, xung chiếu và giáp', i: 'cycle', min: 16,
  goals: ['Đọc được chiều sinh trong một bộ tam hợp.', 'Dùng cung nhị hợp để biết mình cho hay nhận.', 'Nhớ trọng số 100, 80, 60, 20.'],
  blocks: [
    { t: 'lead', x: 'Trước khi nhìn sao, 12 cung đã kể một câu chuyện: tiền từ đâu đến, mình lo cho ai, ai giúp mình.' },
    { t: 'h', x: 'Bốn bộ tam hợp', i: 'cycle' },
    { t: 'fig', d: 'tamPhuong', title: 'Chọn một cung để xem bộ của nó' },
    { t: 'p', x: 'Các cung tam hợp cùng nhóm sao và hỗ trợ nhau. Hành của cả bộ là hành của Chi đứng giữa, ví dụ Dần Ngọ Tuất lấy hành của Ngọ là Hỏa.' },
    { t: 'table', head: ['Bộ', 'Vì sao đi với nhau'], rows: [
      ['Mệnh, Tài, Quan', 'Quan trọng nhất: bản thân, tiền bạc, sự nghiệp. Ba cung này đẹp là cuộc đời ổn.'],
      ['Phúc, Di, Phối', 'Quan trọng nhì: gốc phúc, môi trường xã hội, bạn đời. Bạn đời tốt thì lòng yên và có thêm người đỡ đần.'],
      ['Phụ, Nô, Tử', 'Cha mẹ nuôi dạy lúc nhỏ. Bạn bè, đồng nghiệp, quý nhân giúp lúc vào đời. Con cái tốt thì yên tâm phấn đấu và già có nơi nương tựa.'],
      ['Điền, Ách, Bào', 'Nhà cửa, bệnh tật, anh em. Bộ này có vẻ ít ăn khớp với nhau nhất.']
    ] },
    { t: 'h', x: 'Chiều sinh trong một bộ', i: 'right' },
    { t: 'kv', items: [
      ['Thân Tý Thìn', 'Thìn (Thổ) → Thân (Kim) → Tý (Thủy)'],
      ['Tỵ Dậu Sửu', 'Tỵ (Hỏa) → Sửu (Thổ) → Dậu (Kim)'],
      ['Dần Ngọ Tuất', 'Dần (Mộc) → Ngọ (Hỏa) → Tuất (Thổ)'],
      ['Hợi Mão Mùi', 'Hợi (Thủy) → Mão (Mộc). Mùi (Thổ) không nối được với hai cung kia']
    ] },
    { t: 'note', tone: 'warn', title: 'Hợi Mão Mùi “đứt gánh giữa đường”', x: 'Đây là bộ duy nhất không sinh trọn vòng. Mùi bị đứt kết nối. Hãy nhớ điều này, về sau còn gặp lại.' },
    { t: 'p', x: 'Áp tên cung vào chiều sinh là đọc được chuyện: cung nào sinh, cung nào hưởng.' },
    { t: 'example', i: 'target', title: 'Mệnh Tuất, Tài Ngọ, Quan Dần', x: ['Quan → Tài → Mệnh.', 'Phải làm việc mới có tiền, không phải tiền cho hay trúng số.', 'Tiền làm ra mình được hưởng, không thất thoát cho ai.'] },
    { t: 'example', i: 'c_phoi', title: 'Phúc Tý, Di Thìn, Phối Thân', x: ['Di → Phối → Phúc.', 'Ra xã hội mà gặp được bạn đời, hoặc bôn ba kiếm tiền cho bạn đời hưởng.', 'Bạn đời lại đem phúc về: người hiền hậu, biết giúp mình tích phúc.'] },
    { t: 'example', i: 'c_dien', title: 'Điền → Ách → Bào', x: 'Vì nhà đất mà sinh tai ách, nhưng khi có tai ách thì được anh em gánh giúp.' },
    { t: 'h', x: 'Tam hợp tuổi với Mệnh, Thân và đại hạn', i: 'user' },
    { t: 'p', x: 'Tam hợp của Chi năm sinh cũng chính là **tam hợp Thái Tuế**, vì Thái Tuế luôn đóng ở cung mang Chi của tuổi. Cung nào nằm trong đó thì thuận.' },
    { t: 'table', head: ['Cung', 'Nằm trong tam hợp tuổi', 'Đối với một cung của tam hợp tuổi'], rows: [
      ['Mệnh', 'Dễ đạt điều mình muốn. Khẳng khái, chính trực, làm nên việc', 'Thuộc nhóm Tang Môn, Tuế Phá, Điếu Khách: khó đạt điều mình muốn, có đạt cũng chật vật'],
      ['Thân', 'Hành động đàng hoàng', 'Hành động trong bất mãn'],
      ['Đại hạn', 'Phải “bốc”, tức phát lên. Hết hạn thì xuống ngay', 'Hay gặp chuyện trái ý']
    ] },
    { t: 'p', x: 'Theo cụ Thiên Lương còn một trường hợp “bốc” nữa: **Mệnh có Tuần gặp đại hạn có Triệt, hoặc ngược lại**. Hai cánh cửa tháo gỡ nhau.' },
    { t: 'note', tone: 'warn', title: 'Đại hạn khác tiểu hạn', x: 'Đại hạn vào Thái Tuế là tốt. Nhưng **tiểu hạn một năm** gặp Thái Tuế thì sách lại coi là không hay: kiện cáo, thị phi.' },
    { t: 'h', x: 'Nhị hợp: cho hay nhận', i: 'users' },
    { t: 'fig', d: 'chiWheel', o: { mode: 'nhihop' }, title: 'Sáu cặp nhị hợp đối nhau qua trục dọc' },
    { t: 'p', x: 'Hai cung [[nhị hợp]] thuộc hai bộ tam hợp luôn sinh nhau. Lấy **hành của bộ tam hợp** để so. Cách nhanh hơn: **cung dương được nhận, cung âm là bên cho**.' },
    { t: 'table', head: ['Cặp', 'Bên cho (cung âm)', 'Bên nhận (cung dương)'], rows: [
      ['Tý, Sửu', 'Sửu', 'Tý'], ['Dần, Hợi', 'Hợi', 'Dần'], ['Mão, Tuất', 'Mão', 'Tuất'],
      ['Thìn, Dậu', 'Dậu', 'Thìn'], ['Tỵ, Thân', 'Tỵ', 'Thân'], ['Ngọ, Mùi', 'Mùi', 'Ngọ']
    ] },
    { t: 'example', i: 'users', title: 'Mệnh ở Tuất, Nô ở Mão', x: 'Bộ của Mệnh là Hỏa, bộ của Nô là Mộc. Mộc sinh Hỏa nên Mệnh được nhờ bạn bè, người cộng sự.' },
    { t: 'example', i: 'c_tu', title: 'Thân ở Ngọ, Tử Tức ở Mùi', x: 'Bộ của Thân là Hỏa, bộ của Tử là Mộc. Mộc sinh Hỏa: nửa đời sau được nhờ con.' },
    { t: 'h', x: 'Xung chiếu: đối nghịch hoặc bù cho nhau', i: 'refresh' },
    { t: 'p', x: 'Hai cung [[xung chiếu]] đối nhau qua tâm lá số. Khác nhóm sao nhưng ràng buộc rất mạnh. **Di** là hoàn cảnh ta gặp khi rời lớp vỏ an toàn của Mệnh. **Tài và Phúc** luôn chiếu nhau: phúc tốt làm tiền tốt lên, có tiền cũng tạo điều kiện để làm phúc.' },
    { t: 'h', x: 'Sức nặng của từng cung', i: 'scale' },
    { t: 'fig', d: 'bars', o: { rows: [['Chính cung', 100, 'gold', '100%'], ['Xung chiếu', 80, 'jade', '80%'], ['Tam hợp', 60, 'blue', '60%'], ['Nhị hợp, giáp', 20, 'red', '20–40%']], max: 100 }, title: 'Ảnh hưởng lên cung đang xét' },
    { t: 'p', x: 'Xem một cung là xem [[tam phương tứ chính]], tức 4 cung. Nhị hợp và hai cung giáp chỉ cần nhìn khi có sao **quá tốt hay quá xấu**. Các con số này là kinh nghiệm của tác giả, không phải phép đo.' },
    { t: 'h', x: 'Giáp: hai cung hàng xóm', i: 'grid' },
    { t: 'kv', items: [
      ['Giáp Kình Đà', 'Xảy ra khi cung có Lộc Tồn. Chỉ xấu khi Lộc Tồn đứng một mình không có sao tốt, hoặc có Hóa Kỵ cùng cung, và Kình Đà đều hãm.'],
      ['Giáp Không Kiếp', 'Không phải lúc nào cũng xấu. Mệnh tốt thì chỉ bớt tốt.'],
      ['Giáp Khôi Việt', 'Tốt, nhưng kém cách Thiên Khôi ở Mệnh có Thiên Việt chiếu từ Di. Khôi Việt cho công danh bất ngờ, có khi không cần bằng cấp, và là người làm được việc.']
    ] }
  ],
  remember: ['Quan sinh Tài sinh Mệnh: làm ra tiền và được hưởng.', 'Hợi Mão Mùi đứt ở Mùi.', 'Nhị hợp: dương nhận, âm cho.', '100, 80, 60, 20.']
}

export default lesson
