import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'so-sanh-sao',
  title: 'So sánh các sao gần nghĩa', sub: 'Cùng là tiền, cùng là văn, khác nhau chỗ nào?', i: 'scale', min: 9,
  goals: ['Phân biệt các sao về tiền, về học, về sức hút.', 'Biết chính tinh nào quản được cặp sát tinh nào.', 'Biết dùng câu phú cho cẩn thận.'],
  blocks: [
    { t: 'lead', x: 'Nhiều sao cùng một nghĩa chung nhưng khác sắc thái. Phân biệt được thì lời luận mới cụ thể.' },
    { t: 'h', x: 'Sao về tiền', i: 'c_tai' },
    { t: 'table', head: ['Sao', 'Là tiền kiểu gì'], rows: [
      ['Thái Âm', 'Khiếu kiếm tiền, có “máu” làm ăn. Càng sáng càng giỏi kiếm'],
      ['Vũ Khúc', 'Tiền của. Càng sáng càng nhiều, tính sau khi xét Tuần Triệt'],
      ['Thiên Phủ', 'Cái kho. Có thể không giỏi kiếm mà được thừa hưởng. Gặp Triệt như kho khóa cửa, gặp Tuần như kho trống hoặc thất thoát'],
      ['Hóa Lộc', 'Tự tay làm ra'],
      ['Lộc Tồn', 'Trời cho, thừa hưởng, để dành'],
      ['Khôi Việt', 'Trợ lực cho cung Tài: rất giỏi kiếm tiền và kiếm được nhiều']
    ] },
    { t: 'p', x: 'Thái Âm, Vũ Khúc, Thiên Phủ nên đóng ở **Tài, Điền, Mệnh hoặc Thân**. Hai Lộc thì lý tưởng nhất là một ở Tài hoặc Mệnh, một chiếu hay tam hợp về. Chung một cung thì giảm lộc.' },
    { t: 'h', x: 'Sao về sắc đẹp', i: 'heart' },
    { t: 'compare', cols: [
      { t: 'Đào Hoa', i: 'star', tone: 'red', items: ['Xinh đẹp, lãng mạn, đa tình.', 'Người xưa không thích vì kém phúc hậu. Sách ghi hay nói dối dù không có lý do.', 'Gặp nhiều dâm tinh thì buông thả. Gặp sao đứng đắn thì hành động được giữ lại, bên trong vẫn đa tình.'] },
      { t: 'Hồng Loan', i: 'heart', tone: 'jade', items: ['Có thể không đẹp nhưng dễ nhìn, rất có duyên.', 'Đoan chính, nếu không gặp quá nhiều dâm tinh.'] }
    ] },
    { t: 'h', x: 'Sao về học và danh', i: 'lesson' },
    { t: 'table', head: ['Sao', 'Thiên về'], rows: [
      ['Khôi Việt', 'Thực hành, làm được việc, đứng đầu'],
      ['Xương Khúc', 'Lý thuyết, chữ nghĩa, văn nghệ'],
      ['Hóa Khoa', 'Học cao, bằng cấp. Đồng cung Thiên Không thì giải được cái “mất sạch”'],
      ['Lưu Niên Văn Tinh', 'Như Hóa Khoa nhưng nhẹ hơn, không thấy sách nói giải được nạn'],
      ['Quốc Ấn', 'Công danh địa vị, nhưng là sao nhỏ nên chỉ góp thêm']
    ] },
    { t: 'h', x: 'Sao che chở', i: 'shield' },
    { t: 'kv', items: [
      ['Thiên Giải, Địa Giải', 'Sự che chở linh thiêng, may mắn khó giải thích.'],
      ['Giải Thần', 'Có người cụ thể đến giúp.']
    ] },
    { t: 'h', x: 'Ai quản được sát tinh?', i: 'crown' },
    { t: 'fig', d: 'bars', o: { rows: [['Không Kiếp', 3, 'red', 'Phá Quân'], ['Kình Đà', 2, 'gold', 'Thất Sát, Phá Quân'], ['Hỏa Linh', 1, 'blue', 'Tham Lang']], max: 3 }, title: 'Sức nặng và sao quản được', cap: 'Chính tinh phải sáng mới quản được. Tuần, Triệt cũng làm giảm sát tinh.' },

    { t: 'ul', items: ['Đủ cặp mới phá mạnh, lẻ thì nhẹ hơn nhiều.', '**Sáng** thì ít phá, có khi còn giúp phát trong lúc sóng gió, thời loạn. Nhưng lên càng cao thì ngã càng đau.', '**Hãm** thì đáng sợ. Tuần, Triệt làm bớt phá.', 'Phá Quân quản được cả Không Kiếp lẫn Kình Đà. Thất Sát chỉ quản Kình Đà, Tham Lang chỉ quản Hỏa Linh.'] },
    { t: 'h', x: 'Dùng câu phú thế nào?', i: 'quote' },
    { t: 'p', x: '[[Câu phú]] là kinh nghiệm cổ nén vào vài chữ, thường **thiếu điều kiện**. Qua ngàn năm, lời chú đi kèm cũng thất lạc. Sau hơn 10 năm thực hành, tác giả thấy **không phải câu nào cũng đúng**, nên quyển Căn Bản không dùng câu phú. Người mới hãy dựa vào nguyên tắc chung và bản chất của sao.' },
    { t: 'link', href: '#/hoc/chuyen-sau/doc-cau-phu', title: 'Khi đã vững, đọc câu phú ở quyển Chuyên Sâu', x: 'Cách đọc và khoảng 250 câu xếp theo sao.', i: 'quote' },
    { t: 'example', title: 'Một câu ngắn, ba điều phải hỏi thêm', items: ['Sao trong câu đang sáng hay hãm?', 'Có đủ các sao còn lại của bộ không?', 'Có Tuần, Triệt, Không Kiếp hay sao giải nào làm đổi kết quả không?'] },
    { t: 'note', tone: 'warn', x: 'Nếu câu phú trái với phần chính tinh bạn vừa xem kỹ, hãy tin phần chính tinh.' }
  ],
  remember: ['Thái Âm kiếm, Thiên Phủ giữ, Vũ Khúc kinh doanh.', 'Khôi Việt là làm, Xương Khúc là học.', 'Phá quản Không Kiếp, Sát quản Kình Đà, Tham quản Hỏa Linh.', 'Câu phú chỉ để tham khảo sau cùng.']
}

export default lesson
