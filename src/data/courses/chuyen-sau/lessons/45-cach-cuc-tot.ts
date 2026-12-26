import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cach-cuc-tot',
  title: 'Cách cục của từng bộ sao', sub: 'Khi nào Tử Phủ, Sát Phá Tham, Đồng Lương, Nhật Nguyệt thật sự đẹp', i: 'crown', min: 16,
  goals: ['Biết mạng nào hợp bộ sao nào.', 'Hiểu cách Liêm Tham Tỵ Hợi và cách giải.', 'Phân biệt các cách của Cự Nhật, Nhật Nguyệt.'],
  blocks: [
    { t: 'lead', x: 'Một bộ sao đẹp cần ba điều: **sao sáng, hợp hành bản mệnh, có bạn tốt mà không bị phá**.' },
    { t: 'table', head: ['Bộ sao', 'Mạng được hưởng nhất', 'Cách đẹp nhất'], rows: [
      ['Tử Phủ Vũ Tướng', 'Thổ, rồi đến Kim, rồi Thủy', 'Tử Phủ thủ Mệnh cho mạng Thổ'], ['Sát Phá Tham', 'Kim, Thủy, Mộc', 'Kim: Thất Sát ở Thân. Thủy: Phá Quân ở Tý. Mộc: Tham Lang ở Mùi'],
      ['Cơ Nguyệt Đồng Lương', 'Mộc, Thủy', 'Mộc: Thiên Lương ở Dần. Thủy: Thiên Đồng ở Thân'], ['Nhật Nguyệt', 'Hỏa, Thủy', 'Hỏa: Nhật ở Ngọ. Thủy: Nguyệt ở Tý']
    ] },
    { t: 'h', x: 'Tử Phủ Vũ Tướng: quyền quý', i: 'crown' },
    { t: 'ul', items: [
      'Có hai đế tinh. Rất cần **Tả Hữu**, thiếu thì như vua không có bầy tôi. Thêm Khôi Việt thì làm nên việc.', 'Mạng Thổ hưởng trọn vì Tử Phủ hành Thổ. Mạng Kim có Vũ Khúc cũng đẹp nhưng kém hơn, mạng Thủy có Thiên Tướng kém nữa.',
      '**Đôi kim tích ngọc** (vàng chôn, ngọc giấu): mạng Kim, Vũ Khúc và Lộc Tồn cùng ở Mệnh.', '**Xuất tướng nhập tướng**: Mệnh có Thiên Tướng, Tướng Quân chiếu hay tam hợp. Tướng sáng thì càng uy dũng.',
      'Tối kỵ **Không Kiếp**, không sợ Tuần Triệt lắm. Thiên Phủ ở cung Tài mới sợ Tuần, vì kho gặp Tuần là kho rỗng. Ở Mệnh thì chỉ bớt đẹp.',
      'Tuổi thọ còn xem cung có hợp mạng không. Mạng Kim mà Mệnh ở Ngọ (Hỏa) thì dù sao sáng vẫn giảm thọ.'
    ] },
    { t: 'h', x: 'Sát Phá (Liêm) Tham: quả cảm', i: 'shield' },
    { t: 'p', x: 'Ứng với ngành võ. Lập nghiệp gian nan nhưng thành công lừng lẫy. Phát tột đỉnh thường là mạng Kim, Mộc. Mạng Thổ thì khó vinh hiển ở bộ này. Thai Tọa, Thai Cáo, Binh Hình Tướng Ấn là những sao phò tá đắc lực. Hãm thì đời nhiều gian truân, rất cần Hóa Khoa hoặc Tuần Triệt.' },
    { t: 'p', x: '**Phá Quân ở Thìn Tuất** hợp Kình Dương. Câu “trai bất nhân Phá Quân Thìn Tuất” không áp dụng cho mạng Kim hay Thủy: hai sao hợp mạng nên là người tay trắng làm nên, rất mưu trí.' },
    { t: 'h3', x: 'Liêm Tham ở Tỵ Hợi' },
    { t: 'p', x: 'Câu “hình ngục nan đào” nghĩa là khó tránh tù ngục. Người này ưa mạo hiểm, gan, nhận việc khó và bí mật, giải quyết nhanh, có khiếu máy móc điện khí, dễ vướng pháp luật nhưng cũng có thể giỏi ngành tư pháp.' },
    { t: 'compare', cols: [
      { t: 'Giải được', i: 'check', tone: 'jade', items: ['**Tuần, Triệt**: thành kỳ cách, đứng đắn, có văn tài.', '**Khoa Quyền Lộc**: có cơ mưu, nhưng cần thêm Tuần. Triệt lại làm giảm Khoa Quyền Lộc.', '**Thiên Không, Hóa Kỵ** cùng cung: hết tai ách tù tội.', '**Tả Hữu, Lộc Tồn**: nổi bật vì tài năng hơn vì bằng cấp.'] },
      { t: 'Phải tránh', i: 'alert', tone: 'red', items: ['Cô Quả, Không Kiếp, Kình Đà, Tuế Phá, Phục Binh.', 'Gặp khoảng 70% các sao này thì đúng là khó tránh.'] }
    ] },
    { t: 'note', tone: 'heart', title: 'Thuyền nhỏ, sóng nhỏ', x: 'Có Liêm Tham mà không có sao tốt hội về thì nên sống bình dân, làm nghề tay chân hay tiểu công nghệ, giữ đạo đức. Như vậy thì không có chuyện tù tội.' },
    { t: 'h', x: 'Cơ Nguyệt Đồng Lương: trung hậu', i: 'lotus' },
    { t: 'ul', items: [
      'An phận, ôn hòa, mực thước, phần đông là công chức. Sáng đẹp, nhiều cát tinh thì thành danh nhân văn chương.', '**Thiên Lương ở Dần** cho mạng Mộc tốt hơn hẳn ở Thân, vì Thân hành Kim khắc Mộc.',
      '**Thiên Đồng ở Thân cùng Tràng Sinh** cho mạng Thủy: thông kim bác cổ, sáng suốt, thọ. Đồng Lương gặp Tràng Sinh ở Thân cũng rất tốt.', 'Hạn **Cơ Lương gặp Tuần Triệt** thì xấu nặng, vì Mộc bị chặt gãy, đốt cháy. **Thiên Đồng** không sợ Tuần Triệt, chém nước thì nước vẫn nguyên.',
      'Cần Tam Hóa, Quang Quý, Long Phượng. Tối kỵ Hỏa Linh, Không Kiếp.', 'Thiên Cơ hãm gặp nhiều ác sát tinh: gian trá, trộm cướp.', 'Đồng Nguyệt ở Tý, nữ: quốc sắc thiên hương. Gặp Tang Hổ Khốc Riêu thì sách ghi là khắc chồng.'
    ] },
    { t: 'h', x: 'Cự Nhật: danh trước, lộc sau', i: 'mouth' },
    { t: 'table', head: ['Vị trí', 'Đánh giá'], rows: [
      ['Cự Nhật cùng ở **Dần**', '**Thượng cách** nếu không phạm lục sát tinh. Mặt trời đang mạnh.'], ['Cự Nhật cùng ở **Thân**', 'Thứ cách. Mặt trời đã về chiều. Câu “quan phong hầu bá” vì vậy không hẳn đúng.'],
      ['Mệnh ở Thân, Cự Nhật ở Dần chiếu, hoặc ngược lại', 'Có danh rồi mới có lộc. Tiền đến từ chức vị, khó giàu nhờ kinh doanh.'], ['Nhật ở Tỵ, Cự ở Hợi chiếu', 'Tốt. Có tiền rồi có danh, có thể kinh thương.'],
      ['Nhật ở Hợi, Cự ở Tỵ chiếu', 'Xấu, vì cả hai sao đều hãm.'], ['Mệnh ở Dần, Cự ở Tuất, Nhật ở Ngọ', 'Công danh tài lộc dễ dàng, miễn không bị Tuần Triệt chặn.']
    ], cap: 'Cự Nhật còn có duyên với người nước ngoài: làm cùng hoặc kết hôn.' },
    { t: 'h', x: 'Nhật Nguyệt: chiếu hay hơn thủ', i: 'yinyang' },
    { t: 'p', x: 'Hay tranh đấu, thành bại tùy độ sáng. Thái Dương hợp cung dương, người tuổi dương, sinh ngày. Thái Âm ngược lại. Quy tắc “**chính bất như chiếu**”: hai sao này chiếu về thì tốt hơn đóng tại chỗ.' },
    { t: 'cards', cols: 2, items: [
      { t: 'Nhật Ngọ, Nguyệt Tý', i: 'sun', tone: 'gold', x: 'Đệ nhất cách. Nhật ở Ngọ cho mạng Hỏa, Nguyệt ở Tý cho mạng Thủy.' }, { t: 'Nhật Mão, Nguyệt Hợi', i: 'moon', tone: 'blue', x: 'Nhật xuất lôi môn, nguyệt lãng thiên môn. Đẹp nhì. Mệnh trống ở Mùi có Thiên Hư, hai sao này chiếu về: thông minh tuyệt đỉnh.' },
      { t: 'Nhật Nguyệt ở Sửu, Mệnh ở Mùi', i: 'yinyang', tone: 'jade', x: 'Nhật Nguyệt chiếu bích. Có Hóa Kỵ ở Mùi thì thành “tường vân ấp Nhật Nguyệt”, mây lành ôm mặt trời mặt trăng. Thêm Tuần là toàn mỹ.' }, { t: 'Mệnh cùng cung Nhật Nguyệt', i: 'alert', tone: 'red', x: 'Ở Sửu hay Mùi: hai nguồn sáng tranh nhau, công danh không hiển. Cần Hóa Kỵ hoặc Tuần mới sáng ra.' }
    ] }
  ],
  remember: ['Hợp mạng thì hưởng trọn.', 'Tử Phủ kỵ Không Kiếp, Đồng Lương kỵ Hỏa Linh.', 'Liêm Tham Tỵ Hợi cần Tuần, Triệt.', 'Nhật Nguyệt chiếu hay hơn thủ.']
}

export default lesson
