import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cac-loai-han',
  title: 'Các loại hạn: tin vui, sinh con, tang chế', sub: 'Dấu hiệu trong đại hạn, tiểu hạn và sao lưu', i: 'calendar', min: 11,
  goals: ['Nhận ra dấu hiệu của hỷ sự, sinh con, tang.', 'Hiểu vì sao có dấu hiệu mà việc không xảy ra.', 'Biết ý nghĩa sao biến đổi khi tuổi già.'],
  blocks: [
    { t: 'lead', x: 'Một hạn báo điều gì đó là báo **khả năng**, không phải chắc chắn. Nhớ câu này trước khi đọc tiếp.' },
    { t: 'h', x: 'Hỷ sự', i: 'heart' },
    { t: 'steps', items: [
      { t: 'Cung nhập hạn có sao vui', x: 'Tả Hữu, Long Phượng, Đào Hồng Hỷ, Riêu cùng nhiều sao sáng.' }, { t: 'Hạn rơi vào đúng cung', x: 'Lưu niên đại hạn hay tiểu hạn ở Tử Tức thì nghiêng về có thai, có con. Ở Phối thì có tình duyên mới, kết hôn.' },
      { t: 'Có sao lưu gọi tên', x: 'Lưu Thái Tuế hoặc Lưu Thiên Mã ở hay chiếu cung ấy, và tam phương tứ chính không có sao lưu xấu.' }
    ] },
    { t: 'p', x: 'Hỷ sự không chỉ là cưới hỏi, sinh con, mà còn là thi đậu, có việc làm, đi xa vui vẻ.' },
    { t: 'example', i: 'door', title: 'Có hỷ sự mà không cưới được', x: 'Hạn đẹp nhưng cung Phối bị Triệt, người ấy lại chưa đến ba mươi mấy tuổi. Triệt đang đóng cửa, cơ hội tới mà không vào được. Hạn xấu cũng lý luận như vậy.' },
    { t: 'h', x: 'Sinh con', i: 'c_tu' },
    { t: 'p', x: 'Cung nhập hạn có Tả Hữu, Long Phượng, Hồng Hỷ, Tràng Sinh, Đế Vượng, Thai cùng nhiều sao sáng. Hạn ở cung Tử Tức, hoặc có Lưu Thái Tuế, Lưu Thiên Mã ở hay chiếu Tử Tức thì khả năng tăng. Sao lưu **gặp đúng sao cố định cùng tên** thì càng cao, cùng cung mạnh hơn xung chiếu. Ngược lại, Tử Tức nhiều sao lưu xấu (Khốc Hư Tang Hổ Kình Đà) thì là chuyện phiền lòng về con.' },
    { t: 'table', head: ['Sao ở cung tiểu hạn', 'Sinh', 'Có Tuần Triệt'], rows: [['Nam đẩu tinh', 'Con trai', 'Ngược lại'], ['Bắc đẩu tinh', 'Con gái', 'Ngược lại'], ['Cả hai, cung dương', 'Con trai', 'Ngược lại'], ['Cả hai, cung âm', 'Con gái', 'Ngược lại'], ['Vô chính diệu', 'Lấy chính tinh cung xung chiếu', '–']] },
    { t: 'p', x: 'Nếu cung Tử Tức báo con đầu là trai mà hạn lại báo gái, sách đoán là sinh gái, khó nuôi. Trường hợp kia cũng vậy.' },
    { t: 'note', tone: 'info', x: 'Đây là phép đoán của sách để bạn biết. Muốn biết chắc thì chỉ có siêu âm, và con nào cũng là con.' },
    { t: 'h', x: 'Hạn tang', i: 'moon' },
    { t: 'p', x: 'Cung **Phụ Mẫu** có sao lưu và sao cố định Tang, Hổ, Khốc, Hư hội tụ. Càng nhiều thì khả năng tang cha mẹ, cha mẹ vợ chồng càng lớn. Ít thì có thể là cô dì chú bác, ông bà. Có Lưu Thái Tuế, Lưu Thiên Mã ở hay chiếu Phụ Mẫu thì khả năng tăng.' },
    { t: 'h', x: 'Hạn nguy đến tính mạng', i: 'hourglass' },
    { t: 'ul', items: [
      'Từ 60 tuổi, đại hạn hay tiểu hạn gặp **Đào Hồng Hỷ, Thiên Không, Hóa Kỵ** cùng hội thì rất kỵ.', 'Tìm đại hạn xấu nhất. Nếu Phúc, Mệnh, Thân bị khắc hãm mà không có nhiều sao cứu giải, thì đáng lo nhất trong 10 năm ấy, rồi tìm tiểu hạn xấu nhất.',
      '**Đau yếu đã lâu**: hạn xấu thì chưa đi được, đến hạn đẹp mới ra đi, coi như giải thoát.', '**Mới đau vài ngày, vài tuần**: hạn xấu thì đáng lo, hạn tốt thì qua khỏi.', '**Trẻ nhỏ** lá số quá đẹp mà cha mẹ quá khó khăn: có thể không ở với cha mẹ ấy, làm con nuôi, lưu lạc hay mất sớm.'
    ] },
    { t: 'note', tone: 'warn', title: 'Biết để giữ gìn, không để báo tin', x: 'Không ai tính chắc được ngày mất, và nói ra chỉ làm người nghe khổ. Dùng phần này để nhắc nhau đi khám, sống tốt và thương nhau hơn.' },
    { t: 'h', x: 'Khi tuổi già, sao đổi nghĩa', i: 'seed' },
    { t: 'p', x: 'Người đã lớn tuổi, tiểu hạn đến cung có các sao này thì sách đọc theo hình ảnh của một đám tang.' },
    { t: 'table', head: ['Sao', 'Thành'], rows: [
      ['Hóa Kỵ', 'Chén thuốc đắng'], ['Đào Hoa, Hồng Loan', 'Cái chết'], ['Thiên Cơ', 'Áo quan'], ['Linh Hỏa', 'Bó đuốc'], ['Cự Môn', 'Nhà táng'], ['Long Phượng', 'Vàng mã'], ['Khốc Hư', 'Phường kèn'], ['Thái Tuế, Quan Phù, Bạch Hổ', 'Phách lạc hồn tan'],
      ['Lộc Tồn', 'Cô đơn'], ['Kình Đà Hình', 'Mai, thuổng'], ['Tả Hữu', 'Hai quạt ốp mộ'], ['Không Kiếp', 'Thân xác tan rã'], ['Thiên Không', 'Sắc sắc không không'], ['Giải Thần', 'Người đến giải thoát khỏi nợ đời']
    ] }
  ],
  remember: ['Hạn báo khả năng, không báo chắc.', 'Sao lưu gặp sao cùng tên thì rõ hơn.', 'Tang: xem Tang Hổ Khốc Hư ở Phụ Mẫu.', 'Tuổi già kỵ Đào Hồng, Thiên Không, Hóa Kỵ.']
}

export default lesson
