import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'menh-vo-chinh-dieu',
  title: 'Mệnh vô chính diệu', sub: 'Không có chính tinh ở Mệnh thì xem thế nào, có đáng sợ không?', i: 'c_menh', min: 10,
  goals: ['Hiểu [[vô chính diệu]] là gì và cách đếm sao “Không”.', 'Tra được lá số thuộc trường hợp nào trong 8 trường hợp.', 'Biết người Mệnh vô chính diệu hợp vai trò gì.'],
  blocks: [
    { t: 'lead', x: '“Diệu” là sao. [[Vô chính diệu]] (viết tắt VCD) là cung **không có chính tinh nào**. Người Mệnh VCD hay bị dọa bằng câu “Mệnh vô chính diệu, phi bần tắc yểu”: không nghèo thì chết sớm. Sự thật không đơn giản như vậy.' },
    { t: 'h', x: 'Bước đầu: đếm sao “Không”', i: 'calc' },
    { t: 'p', x: 'Trong bốn cung **Mệnh, Di, Tài, Quan**, đếm xem có bao nhiêu trong 4 sao Không: **Tuần Không, Triệt Không, Thiên Không, Địa Không**.' },
    { t: 'table', head: ['Số sao Không', 'Nhìn chung'], rows: [
      ['4 (Tứ Không)', 'Rất tốt, nhưng tốt quá lại hóa không tốt. Thái quá hay thiếu hụt đều không hay, vừa đủ mới là tốt.'],
      ['3 (Tam Không)', 'Nhìn chung tốt, còn phải xét là **đắc**, **kiến** hay **ngộ** (bảng dưới).'],
      ['2 (Nhị Không)', 'Bình thường.']
    ] },
    { t: 'p', x: 'Dù được 3–4 Không thì vẫn là VCD: phải đấu tranh nhiều mà cái được không lâu bền. Có **Nhật Nguyệt sáng** hội chiếu thì tốt hơn, nhưng cũng chưa trọn vẹn.' },
    { t: 'h', x: '8 trường hợp', i: 'steps' },
    { t: 'p', x: 'Dò kỹ xem lá số thuộc trường hợp nào. Không thuộc trường hợp nào thì **mượn chính tinh của cung chiếu** (cung Di) để luận.' },
    { t: 'steps', items: [
      { t: 'Tốt nhất: hung tinh độc thủ', x: 'Mạng **Kim**, Mệnh có sát tinh **hành Kim, đắc địa** làm “chủ nhà”, không bị Tuần Triệt. Không dùng sao hành Hỏa, nên chỉ có Kình Dương (đắc ở Thìn Tuất Sửu Mùi) hoặc Đà La (đắc ở Thìn Tuất Sửu Mùi, Tỵ Hợi). Có thể rất “nổi”, nhưng nổi quá lại sợ hưởng hết phúc mà đi sớm.' },
      { t: 'Tốt nhì: Nhật Nguyệt tịnh minh', x: 'Mệnh VCD ở **Mùi**, Thái Âm ở Hợi, Thái Dương ở Mão hội về, có Tuần và Hóa Kỵ đắc. Thông minh, giàu có, hưởng phúc. Không thuộc loại “phi bần tắc yểu”.' },
      { t: 'Tốt ba: Đắc Tam Không', x: 'Mạng **Hỏa**, một sao Không đắc địa thủ Mệnh, hai sao Không tam hợp, không có trung tinh đắc địa. Công danh phú quý toại nguyện một đời, vì ba sao Không đều hành Hỏa. Ở đây chỉ tính Địa Không, Thiên Không, Tuần; **không tính Triệt**.' },
      { t: 'Kiến Tam Không', x: 'Một Không thủ Mệnh, hai Không tam hợp, nhưng **có hung tinh hay trung tinh đắc cách**. Có tiếng không có miếng, phú quý như mộng, không bền.' },
      { t: 'Ngộ Không', x: 'Mệnh có **sát tinh khắc hành bản mạng** (ví dụ Địa Không hành Hỏa, mạng Kim), hai Không tam hợp hay chiếu. Đây **mới đúng** là “phi bần tắc yểu”.' },
      { t: 'Cần Triệt trấn Mệnh', x: 'Không có hung sát tinh đắc địa thủ, lại bị sát tinh khắc mạng thủ, hợp hay xung chiếu. Phải có **Triệt** ở Mệnh mới mong thoát tai họa.' },
      { t: 'Có hung sát tinh đắc địa thủ', x: 'Hợp chiếu có thêm trung tinh đắc địa thì được. Nhưng Mệnh có **Tuần** thì coi như hão huyền.' },
      { t: 'Trông cậy hợp chiếu', x: 'Không có hung sát tinh đắc địa thủ, không có sao Không nào. Có trung tinh đắc địa hợp chiếu và không phạm Tuần Triệt thì cuộc đời cũng ổn.' }
    ] },
    { t: 'h', x: '“Không nghèo thì yểu” có đúng không?', i: 'quote' },
    { t: 'p', x: 'Tốt xấu tùy trường hợp cụ thể. Người Mệnh VCD đắc cách có thể làm nên “kỳ tích”, nhưng kết cục thường khó có hậu. Tác giả lý giải: phần tốt của họ có hạn, ai đã lẫy lừng thiên hạ hay cực giàu thì đã “xài hết xăng” nên mới ra đi sớm. Người bình thường không ở vào chỗ ấy.' },
    { t: 'h', x: 'Người Mệnh vô chính diệu', i: 'user' },
    { t: 'compare', cols: [
      { t: 'Hợp', i: 'check', tone: 'jade', items: ['Làm **người thứ hai**: phò tá, tham mưu, cố vấn, quân sư, soạn kế hoạch.', 'Thâm trầm, khôn ngoan, sắc sảo, rất thông minh.', 'Mưu việc cho người khác thì dễ thành.'] },
      { t: 'Không hợp', i: 'ban', tone: 'red', items: ['Đứng đầu, dù làm công hay tự làm chủ: như đoàn quân không có tướng, hay gặp trở ngại, nặng thì thất bại, tai họa.', 'Mưu việc cho chính mình: dự tính hay mà khó đạt.'] }
    ] },
    { t: 'note', tone: 'heart', x: 'Ảnh hưởng này mạnh nhất ở **tiền vận**, càng lớn tuổi càng giảm.' }
  ],
  remember: ['VCD là không có chính tinh; không thuộc 8 trường hợp thì mượn chính tinh cung chiếu.', 'Đếm sao Không trong Mệnh, Di, Tài, Quan: ba thì tốt, bốn thì thái quá, hai thì bình thường.', 'Chỉ trường hợp Ngộ Không (sát tinh khắc mạng ở Mệnh) mới thật là “phi bần tắc yểu”.', 'Người Mệnh VCD hợp làm người thứ hai, tham mưu.']
}

export default lesson
