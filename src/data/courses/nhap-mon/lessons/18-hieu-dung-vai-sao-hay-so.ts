import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'hieu-dung-vai-sao',
  title: 'Hiểu đúng Khôi Việt, Lộc Tồn, Song Hao, Thiên Không', sub: 'Những sao hay bị mừng hụt hoặc sợ oan', i: 'bulb', min: 11,
  goals: ['Biết Khôi Việt khác Xương Khúc ở đâu.', 'Biết khi nào mới hưởng trọn Lộc Tồn.', 'Hết sợ Đại Tiểu Hao và Thiên Không.'],
  blocks: [
    { t: 'lead', x: 'Có những sao nghe tên đã mừng, có những sao nghe tên đã sợ. Bài này đi kỹ vào bốn trường hợp mà người mới hay hiểu sai.' },
    { t: 'h', x: 'Khôi Việt: quý nhân của người làm được việc', i: 'star' },
    { t: 'compare', cols: [
      { t: 'Thiên Khôi (Thiên Ất Quý Nhân)', i: 'sun', tone: 'gold', items: ['Dương Hỏa.', 'Hợp người sinh **ban ngày**, tuổi **dương**.'] },
      { t: 'Thiên Việt (Ngọc Đường Quý Nhân)', i: 'moon', tone: 'blue', items: ['Âm Hỏa.', 'Hợp người sinh **ban đêm**, tuổi **âm**.'] }
    ] },
    { t: 'p', x: 'Hai sao đều chỉ quý nhân, được Trời và người giúp, giải hung họa. Cung nào có đủ Khôi Việt hội về thì cung đó đã được **cộng điểm**. Văn Xương, Văn Khúc nghiêng về văn chương, nghệ thuật; còn Khôi Việt nghiêng về **hành động**: giỏi giang, làm nên việc.' },
    { t: 'ul', items: [
      'Hội về **Mệnh hoặc Thân**: thường là con trưởng, hoặc “đoạt trưởng”, tức không phải con cả nhưng có uy tín, chuyện gì trong nhà cũng được hỏi ý và nghe theo.',
      'Hội về **Tài**: giỏi kiếm tiền. Giữ được hay không thì phải xem cả cung Tài.'
    ] },
    { t: 'h', x: 'Lộc Tồn: lộc Trời gửi, không phải cho không', i: 'c_tai' },
    { t: 'p', x: 'Lộc Tồn là lộc trời cho, còn có nghĩa chứa dồn, cô đọng, thiên về tinh thần hơn vật chất. Có sách nói Lộc Tồn hoặc cho lộc, hoặc giải họa.' },
    { t: 'table', head: ['Lộc Tồn ở đâu?', 'Hưởng thế nào?'], rows: [
      ['Ngay cung tuổi (tuổi Mão, Lộc Tồn ở Mão)', 'Đẹp nhất: tiền của dồi dào, bền cả đời, ít tai nạn, được hưởng phúc.'],
      ['Hai cung tam hợp tuổi (tuổi Mão, Lộc Tồn ở Hợi hoặc Mùi)', 'Cũng được hưởng lộc Trời.'],
      ['Đóng hoặc chiếu Mệnh nhưng ngoài tam hợp tuổi', 'Lộc không bền.'],
      ['Nhị hợp với cung Mệnh', 'Có ảnh hưởng, nhưng ít hơn.']
    ] },
    { t: 'fig', d: 'ring', o: { ring: 'bacSi', start: 3 }, title: 'Lộc Tồn luôn có hai “người gác”', cap: 'Sao Bác Sĩ đi cùng Lộc Tồn. Ví dụ Lộc Tồn ở Mão thì Đà La ở Dần (cung trước), Kình Dương ở Thìn (cung sau).' },
    { t: 'note', tone: 'key', title: 'Vì sao có Kình Đà kẹp hai bên?', x: 'Lộc Tồn như kho báu Tạo hóa chọn mặt gửi vàng. Người được giao phải làm tròn bổn phận: **sống thiện, sống theo Đạo**. Lạm dụng thì Kình Đà ra tay, tiền tích lũy tan thành mây khói. Sống tử tế thì hai sao ấy chẳng có cớ gì để xử.' },
    { t: 'h', x: 'Song Hao: không hẳn là phá sản', i: 'cycle' },
    { t: 'p', x: 'Đại Hao và Tiểu Hao luôn chiếu nhau, nên cung nào có một Hao thì tam phương tứ chính luôn có đủ hai. Muốn biết có phá sản không, còn phải xem **Tài, Phúc, Mệnh, Thân và hạn**.' },
    { t: 'cards', cols: 2, items: [
      { i: 'c_tai', t: 'Tài, Phúc, Mệnh, Thân không tệ', x: 'Phóng khoáng, tiêu mạnh tay, tiền ra vào lớn. Cách Cự Cơ ở Mão, Dậu kinh doanh giỏi còn **cần** Song Hao mới thành cự phú.', tone: 'jade' },
      { i: 'c_tat', t: 'Hao ở Tật Ách', x: 'Rất nên có: hao hết bệnh tật, tai ách. Vẫn phải xét cả cung Ách tốt xấu.', tone: 'gold' },
      { i: 'c_di', t: 'Tiểu hạn gặp Hao', x: 'Thường ứng với đi nước ngoài.', tone: 'blue' },
      { i: 'alert', t: 'Các cung kia đều xấu', x: 'Lúc này mới lo hao tán, phá sản.', tone: 'red' }
    ] },
    { t: 'example', i: 'user', title: 'Chính lá số của tác giả', x: 'Mệnh Phá Quân, Đại Hao ở Phúc, Tiểu Hao ở Tài. Nghe như chắc chắn phá sản, vậy mà chưa từng, vì biết quản lý tiền, cẩn thận, không liều, không tham. Hao chỉ hiện ra ở tính phóng khoáng, không coi nặng đồng tiền. Và đúng năm tiểu hạn có Song Hao thì được đi du học.' },
    { t: 'h', x: 'Thiên Không: Trời lấy lại cho hợp Đạo', i: 'lotus' },
    { t: 'p', x: 'Nhiều người sợ Thiên Không vì “có rồi lại mất hết”. Đúng, nhưng không đúng 100%. Người Mệnh có Thiên Không luôn có **Thiếu Dương** đồng cung, tức khôn hơn người. Tùy họ dùng cái khôn ấy ra sao:' },
    { t: 'compare', cols: [
      { t: 'Dùng để giành giật, lấn người', i: 'alert', tone: 'red', items: ['Thiên Không ra tay, lấy đi mọi của cải, thành tựu có được bằng cách bất nghĩa.'] },
      { t: 'Sống thiện, biết cho đi', i: 'heart', tone: 'jade', items: ['Đã tự làm đúng chữ “Không”, nên Thiên Không chẳng còn cớ gì. Cho đi mà lại còn.'] }
    ] },
    { t: 'table', head: ['Đi cùng', 'Ý nghĩa'], rows: [
      ['Đào Hoa (Mộc)', 'Mộc sinh Hỏa, làm Thiên Không mạnh thêm: khôn quá mức, được quá hóa không.'],
      ['Hồng Loan (Thủy)', 'Thủy khắc Hỏa, làm Thiên Không dịu đi: chán cảnh được mất nên thoát tục, hướng Đạo.'],
      ['Hồng Loan và Kiếp Sát', 'Càng phải tu để tránh tai nạn.'],
      ['Hóa Khoa đồng cung', 'Giảm mất mát.']
    ] },
    { t: 'p', x: 'Người Thiên Không ở Mệnh hay **hướng Đạo**: có người đi tu, có người sống giữa đời mà tâm đã tu; có người bẩm sinh, có người lăn lộn được mất rồi mới chán. Theo tác giả, ai đi được trên con đường này là người may mắn.' },
    { t: 'h', x: 'Còn mấy chục sao nhỏ thì sao?', i: 'stars' },
    { t: 'p', x: 'Ngoài 14 chính tinh, 52 trung tinh và 36 sao của ba vòng, phần còn lại chỉ chiếm khoảng 5–6%. Tác giả thường bỏ qua khi luận, vì ba lẽ:' },
    { t: 'ol', items: [
      'Ảnh hưởng quá bé, mỗi sao chỉ 1–2%, trong khi ta đang xem **đại cục**.',
      'Đời không thể toàn tốt hay toàn xấu. Sao nhỏ tốt thì mừng, xấu thì coi như trở ngại nho nhỏ để rèn bản lĩnh và học bài cần học.',
      'Quan trọng nhất là **sống tốt, tích phúc**. Phúc đầy thì nghiệp xấu có đến cũng nhẹ đi nhiều; phải trả thì cứ vui vẻ mà trả.'
    ] }
  ],
  remember: ['Khôi Việt là quý nhân, thiên về làm được việc; Xương Khúc thiên về văn chương.', 'Lộc Tồn hưởng trọn khi ở tam hợp tuổi, nhất là ngay cung tuổi.', 'Song Hao khi Tài, Phúc, Mệnh, Thân không tệ là phóng khoáng, tiền ra vào lớn.', 'Thiên Không chỉ lấy lại thứ có được bằng cách trái Đạo.', 'Sao nhỏ mỗi sao chỉ 1–2%: không cần bận tâm.']
}

export default lesson
