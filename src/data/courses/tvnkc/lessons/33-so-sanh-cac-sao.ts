import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'so-sanh-cac-sao',
  title: 'So sánh các sao cùng nhóm', sub: 'Tài lộc, sắc đẹp, văn tinh, sao giải, sát tinh', i: 'scale', min: 8,
  goals: ['Phân biệt các sao dễ lẫn vì nghĩa gần nhau.', 'Biết sao nào quản được sát tinh nào.'],
  blocks: [
    { t: 'lead', x: 'Nhiều sao cùng chủ một chuyện nhưng mỗi sao một kiểu. Phần này ngắn, dễ nhớ và rất hay dùng khi luận.' },
    { t: 'h', x: 'Sao tài lộc', i: 'c_tai' },
    { t: 'table', head: ['Sao', 'Chỉ', 'Cần nhớ'], rows: [
      ['**Thái Âm**', 'Năng khiếu, “máu” kiếm tiền', 'Càng sáng càng giỏi kiếm tiền.'],
      ['**Vũ Khúc**', 'Tiền của', 'Càng sáng càng nhiều, sau khi đã xét Tuần Triệt.'],
      ['**Thiên Phủ**', 'Cái kho', 'Có thể không giỏi kiếm mà được thừa hưởng. Gặp Triệt: kho đóng cửa. Gặp Tuần: kho trống, thất thoát.'],
      ['**Hóa Lộc**', 'Lộc do mình làm ra', 'Hành Mộc.'],
      ['**Lộc Tồn**', 'Lộc trời cho', 'Hành Thổ.'],
      ['**Khôi Việt**', 'Trợ tài', 'Ở hoặc hội về Tài: giỏi kiếm tiền, kiếm được nhiều.']
    ], cap: 'Thái Âm, Vũ Khúc, Thiên Phủ nên ở Tài, Điền, Mệnh hoặc Thân.' },
    { t: 'note', tone: 'key', x: 'Hai sao Lộc **không nên đồng cung** vì giảm lộc: thái quá thì không tốt, lại thêm Mộc khắc Thổ. Đẹp nhất là một Lộc ở Tài hoặc Mệnh, Lộc kia chiếu hay hợp về.' },
    { t: 'h', x: 'Sao sắc đẹp: Đào Hoa và Hồng Loan', i: 'heart' },
    { t: 'compare', cols: [
      { t: 'Đào Hoa', i: 'sparkle', tone: 'red', items: ['Xinh đẹp, có nhan sắc.', 'Không thật thà, hay nói dối dù chẳng có lý do.', 'Đa tình, lãng mạn; gặp nhiều sao dâm thì cũng đa dâm.', 'Nhiều sao đứng đắn thì kiềm được hành động, bên trong vẫn đa tình.'] },
      { t: 'Hồng Loan', i: 'heart', tone: 'gold', items: ['Có thể không đẹp nhưng dễ nhìn.', 'Có duyên, đoan chính, phúc hậu hơn, nếu không gặp quá nhiều sao dâm.'] }
    ] },
    { t: 'note', tone: 'warn', x: 'Phải xem đủ các sao mới nói được một người đoan chính hay không. Phán từ một sao là oan cho người ta.' },
    { t: 'h', x: 'Văn tinh', i: 'course' },
    { t: 'kv', items: [
      ['Thiên Khôi, Thiên Việt', 'Thực hành, làm được việc. Ở Tài: kiếm tiền giỏi. Ở Quan: làm việc giỏi. Ở Mệnh, Thân: người giỏi giang.'],
      ['Văn Xương, Văn Khúc', 'Lý thuyết, văn chương, nghệ thuật; người có tâm hồn.'],
      ['Hóa Khoa', 'Học cao, đỗ đạt, bằng cấp. Đồng cung Thiên Không thì hóa giải chữ Không, hết sợ mất sạch.'],
      ['Lưu Niên Văn Tinh', 'Giống Hóa Khoa nhưng yếu hơn, không thấy sách nói có giải tai ách.'],
      ['Quốc Ấn', 'Làm quan, có công danh địa vị. Sao nhỏ, chỉ góp thêm chút ít.']
    ] },
    { t: 'h', x: 'Ba sao Giải', i: 'shield' },
    { t: 'kv', items: [['Thiên Giải, Địa Giải', 'Được các Đấng linh thiêng che chở, cứu giải.'], ['Giải Thần', 'Được “quới nhơn”, tức người đời, giúp đỡ.']] },
    { t: 'h', x: 'Lục sát tinh và người quản chúng', i: 'alert' },
    { t: 'p', x: 'Lục sát đi thành ba cặp, **đủ cặp mới phá mạnh**, đi lẻ thì nhẹ hơn nhiều. Sức phá giảm dần theo thứ tự Không Kiếp, Kình Đà, Hỏa Linh. Sáng thì phá ít, có khi còn giúp “phát” trong thời loạn, lúc sóng gió, nhưng phát rồi lụn bại, lên càng cao té càng đau. Hãm thì rất đáng sợ.' },
    { t: 'table', head: ['Thủ Mệnh', 'Quản được', 'Không sợ'], rows: [
      ['**Phá Quân**', 'Không Kiếp, và cả Kình Đà', 'Hai cặp mạnh nhất'],
      ['**Thất Sát**', 'Kình Đà', 'Chỉ cặp này'],
      ['**Tham Lang**', 'Hỏa Linh', 'Chỉ cặp này']
    ], cap: 'Ngoài ra Tuần, Triệt cũng làm Lục sát bớt phá.' }
  ],
  remember: ['Thái Âm là tài kiếm tiền, Vũ Khúc là tiền, Thiên Phủ là kho.', 'Hóa Lộc tự làm ra, Lộc Tồn trời cho; đừng đồng cung.', 'Đào Hoa thiên về sắc, Hồng Loan thiên về duyên.', 'Khôi Việt làm giỏi, Xương Khúc văn giỏi.', 'Phá Quân quản Không Kiếp, Thất Sát quản Kình Đà, Tham Lang quản Hỏa Linh.']
}

export default lesson
