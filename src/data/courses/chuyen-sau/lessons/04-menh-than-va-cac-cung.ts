import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'menh-than-va-cac-cung',
  title: 'Mệnh, Thân và vài cung cần hiểu thêm', sub: 'Mệnh nặng hơn Thân, Di đẹp là tốt, Phúc đứng thứ hai', i: 'c_menh', min: 11,
  goals: ['Biết Mệnh và Thân nặng bao nhiêu ở từng nửa đời.', 'Hiểu vì sao sinh giờ dương thường thuận hơn.', 'Đọc đúng cung Di, Quan, Phúc, Ách.'],
  blocks: [
    { t: 'lead', x: 'Mệnh là phần **lộ ra ngoài**, Thân là phần **ẩn bên trong**, là gốc gác. Tuổi trẻ đi ra, tuổi già quay về.' },
    { t: 'fig', d: 'bars', o: { rows: [['Trước tuổi 3x: Mệnh', 100, 'gold', '100%'], ['Trước tuổi 3x: Thân', 0, 'muted', 'chưa ảnh hưởng'], ['Sau tuổi 3x: Mệnh', 50, 'gold', '50%'], ['Sau tuổi 3x: Thân', 50, 'jade', '50%']], max: 100 }, title: 'Sức nặng của Mệnh và Thân', cap: 'x là số Cục. Thổ Ngũ Cục thì x = 5, mốc là 35 tuổi.' },
    { t: 'h', x: 'Vì sao Mệnh nặng hơn Thân?', i: 'scale' },
    { t: 'p', x: 'Đằng Sơn giải thích bằng thiên văn. Cung Thân luôn hướng về một phương cố định trong vũ trụ nên chỉ mang **một** biến số là mặt trời. Cung Mệnh chịu ảnh hưởng mặt trời y như Thân, lại đổi phương theo giờ sinh, nên mang **hai** biến số: mặt trời và vũ trụ.' },
    { t: 'p', x: 'Mệnh chính là Thân an theo **giờ tương đương**, tức giờ đối xứng qua trục Tý Ngọ: Tý với Tý, Sửu với Hợi, Dần với Tuất. Tác giả thú nhận không hiểu hết lập luận này, bạn đọc để biết là được.' },
    { t: 'note', tone: 'info', title: 'Ba cách hiểu Mệnh và Thân', items: ['Đằng Sơn: Mệnh là phần lộ ra, Thân là phần ẩn.', 'Nhiều sách: Mệnh là tư tưởng, Thân là hành động.', 'Tác giả: chỉ dùng như số mệnh tốt xấu của nửa đời trước và nửa đời sau.'] },
    { t: 'h', x: 'Sinh giờ dương thường thuận hơn', i: 'clock' },
    { t: 'compare', cols: [
      { t: 'Giờ dương', i: 'sun', tone: 'gold', items: ['Mệnh và Thân tam hợp hoặc đồng cung.', 'Tả Phù, Hữu Bật vào 6 cường cung.', 'Thiên Hình rơi vào 6 nhược cung.'] },
      { t: 'Giờ âm', i: 'moon', tone: 'blue', items: ['Mệnh và Thân ở thế xung: đối nhau hoặc cách nhau 2 cung.', 'Thân ở Phối, Di hoặc Phúc nên mình khó chủ động.', 'Tả Hữu vào nhược cung, Thiên Hình vào cường cung.'] }
    ] },
    { t: 'p', x: '**Cường cung** là sáu cung mạnh: Mệnh, Tài, Quan, Phúc, Di, Phối. **Nhược cung** là sáu cung còn lại: Phụ, Điền, Nô, Ách, Tử, Bào.' },
    { t: 'h', x: 'Bổ sung về nơi Thân đóng', i: 'pen' },
    { t: 'kv', items: [
      ['Thân cư Phúc', 'Sách nói Thân là kết quả của sự thanh thản, nhàn hạ. Tác giả sửa lại: Thân chịu ảnh hưởng lớn của **nhân quả** đời trước và đời này.'],
      ['Mệnh Thân đồng cung', 'Nghĩ và làm khớp nhau, lời nói đi đôi việc làm. Ở vị trí nào của vòng Thái Tuế cũng cố gắng phấn đấu.']
    ] },
    { t: 'note', tone: 'tip', title: '“Mệnh tốt không bằng Thân tốt” có đúng không?', x: 'Không. Mệnh là nhân, Thân là quả của Mệnh, và Mệnh quan trọng hơn. Câu “Mệnh hảo bất như Thân hảo” vì vậy không đứng vững.' },
    { t: 'h', x: 'Bốn cung cần hiểu thêm', i: 'target' },
    { t: 'h3', x: 'Cung Di: đẹp là tốt cho mình' },
    { t: 'p', x: 'Di là ta ở ngoài đời: quý nhân, đi lại, xuất ngoại, đổi chỗ ở hay công việc. Di đẹp thì đi đâu cũng thuận, được nhiều người biết đến và quý mến.' },
    { t: 'p', x: 'Riêng cụ Thiên Lương coi Di là **lực lượng đối kháng**, nên Di đẹp lại bất lợi. Hầu hết các sách khác không nói vậy, và tác giả theo số đông. Cung Di của tác giả có Tử Phủ Vũ Tướng sáng, và tác giả đã đi 21 nước, du học bằng học bổng ở hai nước.' },
    { t: 'h3', x: 'Cung Quan: còn dùng xem lần kết hôn thứ hai' },
    { t: 'kv', items: [['Người thứ nhất', 'Xem cung Phối.'], ['Người thứ hai', 'Xem cung Quan.'], ['Người thứ ba', 'Xem cung Nô.']] },
    { t: 'h3', x: 'Cung Phúc: quan trọng thứ hai, sau Mệnh' },
    { t: 'p', x: 'Mệnh Thân tốt mà Phúc xấu thì trời rót nhiều nhưng tay hứng được ít. Mệnh Thân xấu mà Phúc tốt thì đường cùng lại có lối ra. Điều may là **Phúc cải thiện được** bằng cách sống ở đời này.' },
    { t: 'h3', x: 'Cung Ách: như bóng theo hình' },
    { t: 'ul', items: [
      'Sách Tử Vi Toàn Khoa coi đây là cung Mệnh thứ hai, vì tạo họa phúc cho cả đời. Tác giả thì cho rằng cung này quan trọng nhưng chỉ nói về **bệnh tật và tai ách**.',
      'Cự Môn, Thiên Hình chiếu Ách: hạn xấu có thể mấy lần vào tù ra khám.',
      'Ách thuộc bộ Cơ Nguyệt Đồng Lương: hay bệnh bên trong. Thuộc bộ Sát Phá Tham: hay bị tai nạn.',
      'Ách vô chính diệu có Cơ Lương chiếu: hay gặp nạn nhưng thoát được.',
      'Muốn biết nặng nhẹ phải coi cả Mệnh, Thân, Phúc và hạn.'
    ] },
    { t: 'fig', d: 'cungPlacer', title: 'Đặt cung Mệnh và Thân để xem 12 cung' }
  ],
  remember: ['Trước tuổi 3x chỉ có Mệnh, sau đó Mệnh Thân mỗi bên một nửa.', 'Giờ dương: Mệnh Thân tam hợp.', 'Di đẹp là tốt.', 'Phúc đứng thứ hai và sửa được.']
}

export default lesson
