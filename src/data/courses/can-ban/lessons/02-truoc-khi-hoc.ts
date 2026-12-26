import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'truoc-khi-hoc',
  title: 'Trước khi học: xem đến đâu là “đủ cần”', sub: 'Quan điểm của tác giả và những lưu ý khi thực hành', i: 'compass', min: 10,
  goals: ['Biết Tử Vi nói được gì và không nói được gì.', 'Phân biệt phần nên xem kỹ và phần không cần đoán.', 'Nhớ 6 lưu ý để không tự làm mình (và người khác) sợ.'],
  blocks: [
    { t: 'lead', x: 'Khóa này đi từ kiến thức nền đến luận giải trọn một lá số. Trước khi học thuộc bảng nào, hãy thống nhất một điều: lá số chỉ cho thấy **phần Thiên định**, tức hoàn cảnh tác động lên ta. Kết quả thật của cuộc đời còn cần **phần Nhân định**: lựa chọn, nỗ lực và phúc đức của chính mình.' },
    { t: 'fig', d: 'split', title: 'Thiên định và Nhân định', cap: 'Theo tác giả: Thiên định khoảng 40–50%, Nhân định khoảng 50–60%. Đây là ước lượng tương đối, mỗi lĩnh vực một khác.' },
    { t: 'note', tone: 'key', title: 'Số mệnh có, định mệnh không', x: 'Số mệnh là xu hướng có sẵn. Định mệnh, hiểu là số đã đóng đinh không đổi được, thì tác giả cho là không có. Lá số cho biết cái Quả phải nhận, còn Nhân mới gieo hôm nay thì lá số không ghi.' },

    { t: 'h', x: 'Ai xem được bằng Tử Vi?', i: 'user' },
    { t: 'ul', items: [
      'Con người, có **giới tính rõ ràng về cơ thể** (không xét xu hướng tình cảm). Không dùng cho đồ vật hay sự kiện.',
      '“Người đời”. Người tu hành đã buông xả thì phần Nhân định quá mạnh, lá số không còn phản ánh đúng.',
      'Người sinh ở **Bắc bán cầu**. Sinh ở Argentina, Chile, Uruguay, Nam Phi, miền nam nước Úc, New Zealand thì không dùng được các nguyên tắc này.'
    ] },
    { t: 'p', x: 'Tử Vi nói được **mức độ** tốt xấu, không nói được **con số**. Lá số có thể cho thấy một người giàu, nhưng không cho biết họ có bao nhiêu tiền.' },

    { t: 'h', x: 'Thế nào là “đủ cần”?', i: 'scale' },
    { t: 'p', x: 'Xem quá kỹ chưa chắc đúng hơn, vì người có Nhân định mạnh sẽ đi lệch khỏi mức trung bình của lá số. Tác giả chủ trương chỉ xem những gì giúp ta sống tốt hơn.' },
    { t: 'compare', cols: [
      { t: 'Nên xem', i: 'check', tone: 'jade', items: ['**Mức tốt xấu của 12 cung**: để không kỳ vọng quá, cũng không nản.', '**Thời vận**: đại vận 10 năm, rồi tiểu vận 1 năm, để tiến lui đúng lúc.', '**Tính cách**: điểm mạnh, điểm yếu. Người ta tự sửa được mình, nên đừng khẳng định vội.', 'Nên làm chủ hay làm thuê, lúc nào hợp để làm.'] },
      { t: 'Không cần đoán', i: 'ban', tone: 'gold', items: ['Vợ/chồng là người thế nào, nên chọn ai trong vài người.', 'Năm nào cưới, có mấy con, trai hay gái.', 'Phải làm đúng nghề A hay nghề B. Chỉ khi có dấu hiệu rõ (nghề y, nhà đất, tri thức) thì nêu ra.', 'Cha mẹ, anh em: người đã trưởng thành chỉ cần xem ở mức cơ bản.', 'Tướng mạo: tác giả thấy sách nói không khớp thực tế lắm.'] }
    ] },

    { t: 'h', x: 'Sáu lưu ý khi thực hành', i: 'alert' },
    { t: 'steps', items: [
      { t: 'Phân biệt chính và phụ', x: 'Chính tinh chiếm khoảng 70–80% mức quan trọng, toàn bộ phụ tinh chỉ 20–30%. Luôn xét độ sáng của chính tinh và ảnh hưởng của Tuần, Triệt.' },
      { t: 'Xem một cung là xem 4 cung', x: 'Cung đó, cung chiếu và hai cung tam hợp. Chỉ chụp một ô rồi hỏi thì không ai trả lời đúng được.' },
      { t: 'Sao đi cặp phải đủ cặp', x: 'Không – Kiếp, Khôi – Việt, Xương – Khúc, Tả – Hữu… đủ đôi trong 4 cung mới tính.' },
      { t: 'Đừng áp câu phú vào lá số', x: 'Câu phú quá ngắn, chỉ nói vài sao và không ghi hết điều kiện. Rất có thể có sao khác đã hóa giải.' },
      { t: 'Đừng chỉ nhìn cái xấu', x: 'Tìm yếu tố tốt và yếu tố cứu giải trước khi kết luận.' },
      { t: 'Biết đủ', x: 'Lá số “được” quá mức thì khi mất cũng mất nhiều. Cân bằng là tốt.' }
    ] },
    { t: 'example', i: 'heart', title: 'Chuyện thật tác giả kể', x: 'Có người khóc nhiều giờ vì tưởng lá số của con mình rất xấu. Khi tác giả xem lại thì đó là một lá số thuộc loại khá tốt. Biết nửa vời đôi khi hại hơn không biết.' },
    { t: 'quote', x: 'Thành công là có cái mình muốn. Hạnh phúc là muốn cái mình có.', by: 'Dale Carnegie, sách dẫn lại' },
    { t: 'note', tone: 'heart', title: 'Khi xem cho người khác', x: 'Lời nói của người xem có sức nặng. Đừng nói điều xấu mà không kèm hướng cải thiện, và đừng khẳng định chắc nịch từ một hai sao.' },
    { t: 'link', href: '#/hoc/nhap-mon/tri-thuan-che-menh', i: 'door', title: 'Tri mệnh – Thuận mệnh – Chế mệnh', x: 'Bài ở khóa nhập môn, nên đọc nếu bạn chưa học qua.' }
  ],
  remember: ['Lá số = Thiên định. Kết quả đời thật = Thiên định + Nhân định.', 'Xem mức độ, không đoán con số.', 'Ưu tiên: 12 cung → thời vận → tính cách.', 'Chính tinh trước, phụ tinh sau; đủ 4 cung, đủ cặp mới luận.']
}

export default lesson
