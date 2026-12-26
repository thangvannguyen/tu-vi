import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cach-cuc-nen',
  title: 'Bốn cách cục nền', sub: 'Tử Phủ Vũ Tướng, Sát Phá Tham, Cơ Nguyệt Đồng Lương, Cự Nhật', i: 'crown', min: 7,
  goals: ['Xác định đúng một cách cục, kể cả khi phải “mượn”.', 'So sánh được bốn mẫu người nền.', 'Hiểu hạn Trúc La.'],
  blocks: [
    { t: 'lead', x: 'Cách cục là bộ sao có đủ mặt trong 4 cung: cung đang xét, cung chiếu, hai cung tam hợp. Phần này nói về cung Mệnh, trừ khi ghi khác.' },
    { t: 'steps', items: [{ t: 'Đếm cho đủ bộ', x: 'Với Mệnh thì tìm ở Mệnh, Di, Tài, Quan. Thiếu một sao là không thành cách. Cách nào ghi “giáp” thì tìm ở hai cung kề bên.' }, { t: 'Xét độ sáng sau Tuần Triệt', x: 'Sao miếu, vượng gặp Tuần Triệt có thể chỉ còn đắc hoặc bình hòa. Sao hãm có thể lên bình hòa. Sáng hay tối cho kết quả rất khác nhau.' }, { t: 'Mệnh trống thì mượn', x: 'Mệnh vô chính diệu mượn chính tinh cung Di. Cách mượn vẫn dùng được, nhưng chỉ hưởng khoảng 7–8 phần 10.' }] },
    { t: 'fig', d: 'tamPhuong', o: { start: 3, menh: 3 }, title: 'Bốn cung làm nên cách cục của Mệnh', cap: 'Bấm một cung để xem cung chiếu và hai cung tam hợp của nó.' },
    { t: 'example', i: 'target', title: 'Một lá số có hai cách', x: 'Mệnh ở Dậu không có chính tinh, cung Di ở Mão có Cự Cơ. Lá số vừa là Vô chính diệu, vừa được luận như [Cự Cơ Mão Dậu](#/hoc/can-ban/cu-co-mao-dau), nhưng là đồ mượn nên giảm vài phần.' },
    { t: 'h', x: 'So sánh nhanh', i: 'grid' },
    { t: 'table', head: ['Cách', 'Chất người', 'Khi sáng', 'Khi tối'], rows: [['Tử Phủ Vũ Tướng', 'Lãnh đạo', 'Quyền quý, giàu sang', 'Giảm dần theo độ sáng'], ['Sát Phá (Liêm) Tham', 'Chiến đấu', 'Tướng, anh hùng', 'Gian hoặc bi đát nếu không có cứu giải'], ['Cơ Nguyệt Đồng Lương', 'Chuyên môn', 'Danh nhân văn hóa, tri thức', 'Người hiền, làm thuê'], ['Cự Nhật', 'Phản biện', 'Phản đối có lý, hết lòng việc chung', 'Bất mãn, thị phi']] },
    { t: 'h', x: 'Tử Phủ Vũ Tướng', i: 'crown' },
    { t: 'p', x: 'Phải có đủ **Tử Vi, Thiên Phủ, Vũ Khúc, Thiên Tướng** trong 4 cung. Bốn sao đều miếu vượng, không gặp Tuần Triệt và hung sát tinh thì quyền quý giàu sang. Đẹp nhất về tiền là khi **Vũ Khúc, Thiên Phủ sáng cùng ở cung Tài**.' },
    { t: 'p', x: 'Sao nào kém sáng, hãm, hay gặp Tuần Triệt thì độ giàu sang giảm theo. Tác giả đã xem vài lá số có cách này sáng: đều giàu và có chức vụ, địa vị.' },
    { t: 'link', href: '#/hoc/can-ban/la-so-1', title: 'Xem một lá số thật', x: 'Tử Phủ Vũ Tướng sáng, nhưng vẫn có mười năm khóc.', i: 'crown' },
    { t: 'h', x: 'Sát Phá (Liêm) Tham', i: 'kim' },
    { t: 'p', x: 'Thất Sát, Phá Quân, Tham Lang luôn tam hợp nhau, nên Mệnh có một sao là đủ cách. Liêm Trinh thì lúc có lúc không.' },
    { t: 'compare', cols: [{ t: 'Khi sáng', i: 'check', tone: 'jade', items: ['Cách cục “võ”, mang khí chất của tướng', 'Dám nghĩ, dám nói, dám làm, dám chịu trách nhiệm', 'Quyết đoán, thẳng tính, ruột để ngoài da, khẳng khái', 'Không ăn hiếp ai, cũng không để ai lấn mình'] }, { t: 'Khi hãm', i: 'alert', tone: 'red', items: ['Cách cục “gian” hoặc “bi đát”', 'Càng nhiều sao hãm càng xấu, cả tính tình lẫn bổn mạng', 'Cần Tuần, Triệt và các sao phúc đức cứu giải'] }] },
    { t: 'p', x: 'Dù trường hợp nào, cách này cũng mang tính **chiến đấu**: đời nhiều thăng trầm, phát trong thời loạn.' },
    { t: 'note', tone: 'key', title: 'Hạn Trúc La', x: 'Chỉ người có Sát Phá Tham ở Mệnh mới có hạn này, khi đại hạn hay tiểu hạn **cũng gặp Sát Phá Tham**. Sao sáng thì đó là cơ hội, bước ngoặt đẹp của đời. Sao hãm thì rất gian nan, và cũng làm đời đổi hẳn.' },
    { t: 'h', x: 'Cơ Nguyệt Đồng Lương', i: 'brain' },
    { t: 'p', x: 'Sáng, nhiều cát tinh, không phạm hung sát tinh: người **có tiếng về văn hóa, tinh thần, kiến thức**, có thể gọi là danh nhân. Kém sáng: người hiền lành, bình thường, đi làm thuê hoặc theo nghề chuyên môn. Danh tiếng tăng theo độ sáng của bộ sao.' },
    { t: 'p', x: 'Điểm chung là hiền, ăn chắc mặc bền, say mê và giỏi chuyên môn, không ham chức quyền hay buôn bán.' },
    { t: 'h', x: 'Cự Nhật', i: 'sun' },
    { t: 'p', x: 'Mệnh, cung chiếu và hai cung tam hợp có **Cự Môn và Thái Dương**. Nét chính là **phản đối, bất mãn khá công khai**. Cự Môn giỏi lý luận, phân tích nhưng cũng là sao thị phi. Có Thái Dương sáng thì sự phản đối trở nên chính trực, cương nghị, nên Cự Môn rất cần Thái Dương để bớt bị nghi ngờ.' },
    { t: 'table', head: ['Đồng cung ở', 'Đánh giá'], rows: [['**Dần**', 'Tốt nhất, vì cả hai cùng miếu vượng'], ['**Thân**', 'Kém hơn, dù tam phương không có sát tinh cũng không trọn vẹn']] },
    { t: 'compare', cols: [{ t: 'Ưu điểm', i: 'check', tone: 'jade', items: ['Tài vận thịnh, có chí tiến thủ', 'Tài hùng biện', 'Hết lòng với việc công ích', 'Có công mài sắt, có ngày nên kim'] }, { t: 'Khuyết điểm', i: 'alert', tone: 'gold', items: ['Phải cạnh tranh mới có thành công', 'Dễ vướng điều tiếng, thị phi', 'Gặp Hóa Kỵ thì thị phi càng nhiều'] }] },
    { t: 'note', tone: 'info', title: 'Cự Nhật ở Dần thành thượng cách', x: 'Tam phương có Lộc Tồn, Khoa Quyền Lộc, Tả Hữu, Xương Khúc, Khôi Việt: hiển đạt, hợp chính trị, có thể nổi tiếng, được **danh nhiều hơn lợi**. Tuổi Canh, Tân, Quý không bị bốn sát tinh Kình Đà Hỏa Linh thì là thượng cách.' },
    { t: 'link', href: '#/hoc/nhap-mon/nam-cach-cuc', i: 'crown', title: 'Năm cách cục phổ biến', x: 'Bài nhập môn, đọc lại nếu chưa nhớ mỗi cách cần gì, kỵ gì.' },
    { t: 'note', tone: 'tip', title: 'Cách học phần này', x: 'Đây là những cách cục rất cơ bản, cần đọc, hiểu và nhớ. Chưa nhớ ngay thì lâu lâu đọc lại, dần dần sẽ nhớ.' }
  ],
  remember: ['Đủ bộ trong 4 cung mới thành cách.', 'Dùng độ sáng sau khi đã tính Tuần Triệt.', 'Mượn chính tinh cung Di: khoảng 7–8 phần 10.', 'Trúc La: Mệnh Sát Phá Tham gặp hạn Sát Phá Tham.']
}

export default lesson
