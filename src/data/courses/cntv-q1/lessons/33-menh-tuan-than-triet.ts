import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'menh-tuan-than-triet',
  title: 'Mệnh Tuần Thân Triệt, Mệnh Triệt Thân Tuần', sub: 'Hai ông cai ngục và hai giai đoạn đời', i: 'lock', min: 5,
  goals: ['Biết Tuần, Triệt ở Mệnh hoặc Thân ảnh hưởng giai đoạn nào.', 'Cân được tốt xấu cho hai mẫu người này.', 'Biết sao nào kỵ Triệt nhất.'],
  blocks: [
    { t: 'lead', x: 'Theo Thái Thứ Lang, tác giả Tử Vi Tân Biên, Tuần và Triệt không có đắc hãm, không thuộc hành nào. Chúng **không đảo nghĩa** các sao mà chỉ làm bớt tốt, bớt xấu.' },
    { t: 'fig', d: 'doors', title: 'Tuần và Triệt mạnh ở hai nửa đời' },
    { t: 'h', x: 'Sao nào kỵ Triệt nhất?', i: 'ban' },
    { t: 'p', x: 'Thiên Hình, Thiên Mã, Thiên Tướng, Tướng Quân dù đắc hay hãm đều **tối kỵ Triệt**. Gặp Tuần cũng kỵ nhưng nhẹ hơn. Kiếm gãy, ngựa què, tướng mất đầu thì vô dụng, có khi còn nguy hại.' },
    { t: 'example', i: 'kim', title: 'Anh hùng gãy kiếm', x: 'Thất Sát ở Dần, Thân là anh hùng một mình một kiếm, hô một tiếng trăm người theo. Gặp Triệt thì thành anh hùng gãy kiếm lúc tiền vận.' },
    { t: 'p', x: 'Tuần Triệt tác động lên chính tinh quan trọng hơn lên phụ tinh.' },
    { t: 'h', x: 'Khi nào Tuần Triệt lại có ích?', i: 'check' },
    { t: 'quote', x: 'Tam phương xung sát hạnh nhất Triệt nhi khả bằng. Tứ chính giao phù kỵ nhất Không chi trực phá.', by: 'Câu phú trong sách' },
    { t: 'compare', cols: [{ t: 'Triệt cứu tam phương', i: 'shield', tone: 'jade', items: ['Ba cung tam hợp bị nhiều sát tinh vây', 'Có Triệt đóng thì hung hiểm giảm nhiều'] }, { t: 'Tuần phá tứ chính', i: 'ban', tone: 'red', items: ['Mệnh, Tài, Quan, Di đang đắc cách', 'Gặp Tuần thì coi như bị phá hết'] }] },
    { t: 'h', x: 'Từng trường hợp', i: 'grid' },
    { t: 'table', head: ['Vị trí', 'Tiền vận', 'Trung vận và hậu vận'], rows: [['**Triệt ở Mệnh**', 'Lận đận, dễ mồ côi sớm. Sao tốt bị khóa, sao xấu hãm cũng bị khóa nên tránh được nhiều điều dữ', 'Triệt yếu dần. Sao tốt hồi lại nhưng không trọn 100%. Bên nào mạnh hơn thì chế được bên kia'], ['**Triệt ở Thân**', 'Chưa dùng tới Thân', 'Gần như hết lực, chỉ như áng mây, gây vướng lúc khởi sự việc mới'], ['**Tuần ở Mệnh**', 'Đặt cả tốt lẫn xấu lên bàn cân', 'Tốt xấu đều về mức trung bình, rõ nhất ở hậu vận'], ['**Tuần ở Thân**', 'Không ảnh hưởng', 'Chi phối từ trung vận trở đi'], ['**Cả hai cùng một cung**', 'Bị cản', 'Vẫn bị cản: cả đời bình bình']] },
    { t: 'note', tone: 'info', title: 'Mệnh là gốc cả đời', x: 'Người ta hay nói Mệnh ứng với tiền vận. Thật ra Mệnh ảnh hưởng cả đời, chỉ là sau 3x tuổi (x là số của Cục) thì xét thêm Thân. Vì vậy Tuần ở Mệnh vẫn chi phối cả sau 3x tuổi.' },
    { t: 'example', i: 'lock', title: 'Nhà tù có hai cai ngục', x: 'Cung có cả Tuần lẫn Triệt như nhà tù có hai người gác. Triệt là cai chính, Tuần là cai phụ. Hết tiền vận Triệt về hưu thì vẫn còn Tuần canh, nhà giam không bao giờ bỏ ngỏ.' },
    { t: 'h', x: 'Hai mẫu người', i: 'user' },
    { t: 'compare', cols: [{ t: 'Mệnh Tuần, Thân Triệt', i: 'hourglass', tone: 'blue', items: ['Mệnh tốt thì chỉ giảm nhẹ, Mệnh xấu thì Tuần cứu cũng không được bao nhiêu', 'Thân tốt: Triệt chỉ gây vướng lúc đầu, về già mãn nguyện', 'Thân xấu: Triệt như người nộm dọa chim, không đỡ được gì'] }, { t: 'Mệnh Triệt, Thân Tuần', i: 'hourglass', tone: 'red', items: ['Tốt xấu ở Mệnh giảm nhiều hơn, nhưng chỉ trong tiền vận', 'Thử thách nhất là thời thanh xuân', 'Sau đó tốt xấu của Thân ở mức ôn hòa, Thân đẹp thì đời bình ổn', 'Thái Thứ Lang cho rằng Mệnh phải vô chính diệu thì về già mới thật toại lòng'] }] },
    { t: 'h', x: 'Khi nào gặp Tuần Triệt là tốt?', i: 'star' },
    { t: 'ul', items: ['Mệnh hay Thân **vô chính diệu** mà có Tuần hoặc Triệt. Thêm Thiên Không, Địa Không thì tính theo [Nhị, Tam, Tứ Không](#/hoc/cntv-q1/vo-chinh-dieu-tuan-triet).', 'Mệnh hay Thân vô chính diệu, có Tuần Triệt, lại được **Nhật Nguyệt hợp chiếu**: rất đẹp.', 'Mệnh hay Thân rất xấu: Tuần Triệt làm bớt xấu.'] },
    { t: 'p', x: 'Ngoài ra, Mệnh Thân đang rất đẹp mà gặp cả Tuần lẫn Triệt thì mất hết cái đẹp.' },
    { t: 'note', tone: 'warn', title: 'Lưng trời gãy gánh', x: 'Triệt ở Mệnh, Thân dễ bay thật cao rồi rơi như diều đứt dây, sách ghi có thể mất mạng. Không lên quá cao thì có ngã cũng không đau. Đời bình bình lại là tốt.' }
  ],
  remember: ['Giảm chứ không đảo.', 'Triệt mạnh lúc trẻ, Tuần mạnh lúc già.', 'Triệt ở Thân gần như không đáng ngại.', 'Lên từ tốn thì xuống nhẹ.']
}

export default lesson
