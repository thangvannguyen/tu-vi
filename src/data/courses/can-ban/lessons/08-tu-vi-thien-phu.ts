import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tu-vi-thien-phu',
  title: 'Tử Vi và Thiên Phủ: hai vị vua', sub: 'Vua cần bầy tôi, kho cần được khóa kỹ', i: 'crown', min: 14,
  goals: ['Biết điều kiện để Tử Vi, Thiên Phủ phát huy.', 'Đọc được ý nghĩa khi hai sao ở từng cung.', 'Biết khi nào hai sao này thành “vô dụng”.'],
  blocks: [
    { t: 'lead', x: 'Hai sao này không bao giờ hãm và không tự gây họa. Câu hỏi khi gặp chúng luôn là: **có ai phò tá không, và có bị phá không?**' },
    { t: 'h', x: 'Tử Vi', i: 'crown' },
    { t: 'p', x: 'Sáng thì thông minh, trung hậu, nghiêm cẩn, có tài lãnh đạo và dùng người. Bình hòa thì tầm thường hơn, nhưng vẫn không xấu.' },
    { t: 'cards', cols: 2, items: [
      { t: 'Quần thần văn', i: 'pen', tone: 'gold', x: 'Tả Hữu, Xương Khúc, Khôi Việt, Khoa Quyền Lộc, Long Phượng, Quang Quý.' },
      { t: 'Quần thần võ', i: 'shield', tone: 'red', x: 'Thiên Tướng, Thất Sát, Thiên Phủ, Vũ Khúc, bản thân các sao này phải sáng.' }
    ] },
    { t: 'compare', cols: [
      { t: 'Đi cùng thì hay', i: 'check', tone: 'jade', items: ['**Thất Sát**: như vua có kiếm báu, thêm uy lực.', '**Thiên Phủ**: mạnh thêm về tài lộc.', '**Thiên Tướng**: minh quân gặp hiền thần.'] },
      { t: 'Gặp thì hỏng', i: 'ban', tone: 'red', items: ['**Tuần, Triệt, Kình, Đà, Không, Kiếp**: công danh tài lộc chỉ còn ở mức thường.', 'Đã bình hòa lại thêm sát tinh hãm: coi như không giúp được gì.'] }
    ] },
    { t: 'note', tone: 'info', title: 'Vua thời bình, vua thời loạn', x: 'Tử Phủ Vũ Tướng sáng và sạch sát tinh thì thành công trong yên ổn. Nếu có lục sát **đắc địa** đi kèm thì vẫn thành công, nhưng phải qua cạnh tranh, khó khăn, thời cuộc biến động.' },
    { t: 'p', x: 'Tử Vi còn chế được tính hung của **Hỏa Tinh, Linh Tinh**. Riêng Tử Vi đồng cung Tham Lang ở Mão, Dậu là một cách đặc biệt, học ở bài cách cục.' },

    { t: 'h', x: 'Thiên Phủ', i: 'layers' },
    { t: 'p', x: 'Sao quan trọng thứ hai, tượng trưng cho kho tiền. Khoan hòa, nhân hậu, nhiều phương án để gỡ việc khó. Là một trong các sao giải bệnh, giải họa mạnh.' },
    { t: 'compare', cols: [
      { t: 'Đi cùng thì hay', i: 'check', tone: 'jade', items: ['**Tử Vi**: tốt toàn diện.', '**Vũ Khúc**, Hóa Lộc, Lộc Tồn: rất mạnh về tiền.', '**Thiên Tướng**: giàu có và có danh.'] },
      { t: 'Kỵ', i: 'ban', tone: 'red', items: ['**Tuần, Triệt, Không, Kiếp**: túng thiếu, bất đắc chí; tính cách cũng lệch đi, phóng túng, hay tính chuyện viển vông.', 'Kình, Đà, Hỏa, Linh: Thiên Phủ chế được khi đi lẻ, gặp cả bốn thì không chống nổi.'] }
    ] },

    { t: 'h', x: 'Hai sao ở từng cung', i: 'grid' },
    { t: 'table', head: ['Cung', 'Tử Vi', 'Thiên Phủ'], rows: [
      ['Phụ Mẫu', 'Sáng: cha mẹ khá giả, thọ, giúp được con.', 'Cha mẹ khá giả. Ở Sửu Mùi Mão Dậu: giàu nhưng dễ sớm xa một người.'],
      ['Phúc Đức', 'Sáng: hưởng phúc lâu dài, dòng họ có tiếng.', 'Sáng: họ hàng vinh hiển. Đắc hoặc bình hòa: nên lập nghiệp xa.'],
      ['Điền Trạch', 'Sáng: nhiều nhà đất, tăng dần.', 'Gần như vị trí nào cũng đẹp nếu không phạm Tuần Triệt Không Kiếp.'],
      ['Quan Lộc', 'Sáng: quyền quý. Bình hòa: bình thường.', 'Đi với Tử, Vũ, Liêm sáng: rực rỡ. Ở Sửu Mùi Mão Dậu: hợp buôn bán hơn làm quan.'],
      ['Nô Bộc', 'Sáng: quen nhiều người tài. Bình hòa gặp sát tinh: dễ bị phản.', 'Bạn bè, người giúp việc hiền lành, tận tâm.'],
      ['Thiên Di', 'Sáng: ra ngoài gặp thời, nhiều người giúp.', 'Xa nhà yên và lợi hơn ở nhà.'],
      ['Tật Ách', 'Sao giải mạnh nhất, sáng bao nhiêu giải bấy nhiêu.', 'Sao giải rất mạnh.'],
      ['Tài Bạch', 'Sáng: tiền dồi dào, nhất là có Phủ, Vũ.', 'Sáng và không bị phá: kho đầy.'],
      ['Tử Tức', 'Con đông, khá giả khi sáng.', 'Dễ có con, con hiền; thêm Xương Khúc, Khôi Việt thì học giỏi.'],
      ['Phu Thê', 'Sáng: hạnh phúc. Bình hòa: trung bình.', 'Sáng: hòa thuận, bền lâu.'],
      ['Huynh Đệ', 'Sáng: tốt.', 'Đông anh em, hay giúp nhau.']
    ], cap: 'Bảng nói về riêng ngôi sao. Kết luận cho cả cung phải xét đủ 4 cung.' },

    { t: 'note', tone: 'info', title: 'Phần tra cứu', x: 'Phần trên là tóm tắt để nhớ. Phần dưới ghi đủ tính chất, bệnh lý, các bộ sao và ý nghĩa ở từng cung như trong sách. Đọc qua một lần, sau này mở lại khi luận lá số. Những câu nặng là **sách ghi cho riêng ngôi sao**, phải xem cả Mệnh, Thân, Phúc và sao cứu giải rồi mới kết luận.' },
    { t: 'h', x: 'Tử Vi: tính chất đầy đủ', i: 'crown' },
    { t: 'saoNm', star: 'Tử Vi' },
    { t: 'h', x: 'Thiên Phủ: tính chất đầy đủ', i: 'layers' },
    { t: 'saoNm', star: 'Thiên Phủ' }
  ],
  remember: ['Tử Vi cần bầy tôi, nhất là Tả Hữu.', 'Thiên Phủ kỵ nhất Tuần, Triệt, Không, Kiếp.', 'Hai sao này bị phá thì hết tốt, chứ không thành hung.', 'Ở cung Tật Ách, cả hai đều là sao giải mạnh.']
}

export default lesson
