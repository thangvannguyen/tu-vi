import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'dich-ma-tang-ho-dao-hong',
  title: 'Dịch Mã: Thiên Mã thủ Mệnh, Thân', sub: 'Con ngựa nào mới là của mình?', i: 'compass', min: 6,
  goals: ['Biết khi nào Thiên Mã hợp với bản mệnh.', 'Nhận ra các cách của Thiên Mã.', 'Đọc được Lưu Thiên Mã trong hạn.'],
  blocks: [
    { t: 'lead', x: 'Thiên Mã chỉ là phụ tinh nhưng vai trò rất lớn, vì nó tượng trưng cho **tài năng**. Từ vua, tướng đến người buôn bán hay dân thường, lúc dựng được sự nghiệp thì hầu như đều có Thiên Mã góp phần.' },
    { t: 'h', x: 'Người Dịch Mã', i: 'user' },
    { t: 'p', x: '“Dịch” là xê dịch, chuyển đổi. Người có Thiên Mã ở Mệnh, Thân năng động, tháo vát, đảm đang, thích đi, thích tranh cãi, hay đổi cũ thay mới. Lá số từ trung bình trở lên thì **đa tài**, thành công ở nhiều lĩnh vực, và càng động càng thành. Thiên Mã cũng chỉ tay chân và xe cộ, tàu, máy bay.' },
    { t: 'h', x: 'Ngựa có hợp với mình không?', i: 'compass' },
    { t: 'p', x: 'Thiên Mã chỉ đóng ở Dần, Thân, Tỵ, Hợi. Có sách nói nó thuộc Hỏa, chỉ đắc ở Dần và Tỵ. Sách khác nói **hành của Mã theo hành cung nó đóng**, và đây là cách dùng để xét hợp mạng.' },
    { t: 'table', head: ['Mã ở', 'Hành', 'Là ngựa của mạng'], rows: [['Dần', 'Mộc', 'Mộc, Hỏa'], ['Tỵ', 'Hỏa', 'Hỏa, Thổ'], ['Thân', 'Kim', 'Kim, Thủy'], ['Hợi', 'Thủy', 'Thủy, Mộc']] },
    { t: 'compare', cols: [{ t: 'Hợp mạng', i: 'check', tone: 'jade', items: ['Có tài và có cơ hội thi thố'] }, { t: 'Không hợp', i: 'ban', tone: 'red', items: ['Có tài, có nghị lực nhưng không gặp vận, ít ai biết đến', 'Rụt rè, nhút nhát, thiếu tự tin, không nắm lấy cơ hội', 'Dễ thành bất đắc chí, con ngựa chỉ là cái bóng'] }] },
    { t: 'h', x: 'Những cách đẹp', i: 'star' },
    { t: 'table', head: ['Tên cách', 'Thiên Mã gặp', 'Ý nghĩa'], rows: [['**Phù Dư Mã**', 'Mệnh ở Dần, Thân, đồng cung Tử Phủ', 'Ngựa kéo xe vua. Cố vấn, phụ tá cho người chỉ huy, giám đốc. Không có chức thì cũng hay được gần người quyền thế'], ['**Thư Hùng Mã**', 'Nhật Nguyệt đồng cung hay hợp chiếu', 'Đôi ngựa tốt, văn võ song toàn, phát về văn nhiều hơn. Hợp ngoại giao, chính trị, văn học, nghệ thuật, có thể thành công hai lĩnh vực cùng lúc'], ['**Chiết Tiễn**', 'Lộc Tồn đồng cung', 'Bẻ roi giục ngựa. Có tài, khởi sự việc gì cũng may'], ['**Lộc Mã giao trì**', 'Lộc Tồn ở Di chiếu về', 'Ngựa ăn cỏ trên đồng xanh. Được hưởng thành quả người khác làm ra'], ['**Chiến Mã**', 'Hỏa hoặc Linh', 'Ngựa ra trận. Phát về võ, thăng cấp rất nhanh. Phải giữ tay chân'], ['**Mã Khốc Khách**', 'Thiên Khốc, Điếu Khách', 'Ngựa đeo lục lạc vàng. Có tài, có tiếng trong một lĩnh vực'], ['**Phi Mã**', 'Phi Liêm đồng cung hay xung chiếu', 'Ngựa có cánh. Làm gì cũng nhanh và dễ, hợp việc đi đây đi đó']] },
    { t: 'note', tone: 'info', title: 'Có Lộc Mã thì mạnh dạn', x: 'Hai cách Chiết Tiễn và Lộc Mã giao trì cũng chỉ người giàu nhờ trúng số hoặc thừa hưởng tài sản ông bà, cha mẹ. Mưu sự nên mạnh dạn vì hay gặp may.' },
    { t: 'note', tone: 'warn', title: 'Mặt trái của Chiến Mã', x: 'Tiềm ẩn thương tật tay chân nếu không có gì hóa giải. Đủ bộ Mã, Hỏa, Linh thì có thể tê bại từ nhỏ, hoặc liệt về sau do tai biến mạch máu não, tiểu đường.' },
    { t: 'h', x: 'Những cách khó', i: 'alert' },
    { t: 'table', head: ['Tên cách', 'Thiên Mã gặp', 'Ý nghĩa'], rows: [['**Phù Thi Mã**', 'Thiên Hình đồng cung', 'Ngựa kéo xe tang. Cực khổ, thành ít bại nhiều, hay gặp chuyện buồn, tang tóc'], ['**Chiết Túc Mã**', 'Đà La đồng cung', 'Ngựa què. Cùng một việc, người khác làm thì thuận, mình làm thì trở ngại'], ['**Cùng Đồ Mã**', 'Tuyệt đồng cung', 'Ngựa chạy đến đường cùng. Hay thất bại, bế tắc'], ['**Tử Mã**', 'Tuần, Triệt', 'Ngựa chết. Nặng hơn Cùng Đồ Mã']] },
    { t: 'note', tone: 'key', title: 'Đừng làm thầy bói mù sờ voi', x: 'Các cách trên chỉ nói về Thiên Mã và một vài sao. Phải xem cả Mệnh, Thân, Phúc, Di, Tài, Quan rồi mới khẳng định.' },
    { t: 'h', x: 'Thiên Mã trong hạn', i: 'calendar' },
    { t: 'table', head: ['Hạn gặp', 'Ý nghĩa'], rows: [['Mã Khốc Khách', 'Vận may tới, tiếng tăm được biết đến. Lá số trung bình cũng được cấp trên tin dùng, thăng thưởng'], ['Phi Mã', 'Thay đổi, di chuyển. Khởi sự thì đừng ngần ngại, thời cơ đã đến'], ['Mã Hình', 'Hết sức thận trọng, dễ có chuyện buồn hoặc ngoài mong đợi'], ['Thiên Mã gặp **Lưu Thiên Mã**', 'Mua xe, đổi xe, đổi chỗ ở, đổi việc, đi du lịch']] },
    { t: 'p', x: 'Có thể chỉ xảy ra một việc, cũng có thể hai việc cùng lúc. **Lưu Thiên Mã đóng cung nào thì đổi thay ở lĩnh vực đó**, có thêm Thiên Mã cố định hội chiếu thì càng chắc. Tốt hay xấu tùy các sao trong hạn: cùng là đổi việc, có thể vì bị mất việc, cũng có thể vì được thăng chức.' }
  ],
  remember: ['Mã mang hành của cung nó đóng.', 'Cùng hành hoặc sinh cho mạng mới là ngựa của mình.', 'Kỵ Đà La, Thiên Hình, Tuyệt, Tuần, Triệt.', 'Lưu Mã ở đâu thì đổi thay ở đó.']
}

export default lesson
