import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'dai-han-gap-menh',
  title: 'Đại hạn gặp Mệnh', sub: 'Bộ sao của vận có hợp với bộ sao của mình?', i: 'timeline', min: 13,
  goals: ['Tra được Mệnh gặp vận theo nhóm sao.', 'Hiểu hạn Trúc La.', 'Kể mười năm thành một câu chuyện.'],
  blocks: [
    { t: 'lead', x: 'Quyển Căn Bản cho bạn cách chấm [[Thiên Thời]], [[Địa Lợi]], [[Nhân Hòa]]. Bài này đào sâu phần **Nhân hòa**: cùng một đại hạn, người này lên mà người kia mệt.' },
    { t: 'link', href: '#/hoc/can-ban/dai-han', title: 'Ôn cách chấm đại hạn', x: 'Trọng số 60 – 30 – 10.', i: 'calc' },
    { t: 'h', x: 'Bảng Mệnh gặp hạn', i: 'grid' },
    { t: 'p', x: 'Gọi **nhóm hiền** là Tử Phủ, Cự Nhật, Cơ Nguyệt Đồng Lương. **Nhóm mạnh** là Sát Phá Tham và sát tinh.' },
    { t: 'table', head: ['Mệnh', 'Vận gặp', 'Thường là'], rows: [
      ['**Hiền, sáng**', 'Hiền, sáng', 'Hiển hách, toại lòng'], ['', 'Mạnh, sáng', 'Trong may có rủi, khá giả nhưng phòng họa bất ngờ. Trừ tuổi Kỷ'], ['', 'Mạnh, hãm', 'Khó tránh tai họa, lo buồn'],
      ['**Mạnh, sáng**', 'Mạnh, sáng', 'Hanh thông, danh tài hưng vượng'], ['', 'Mạnh, hãm', 'Không đáng lo'], ['', 'Hiền, sáng', 'Khá giả mà chưa toại nguyện'], ['', 'Hiền, hãm', 'Bế tắc, thành ít bại nhiều'],
      ['**Vũ Tướng sáng**', 'Nhóm nào sáng cũng được', 'Phát đạt, tiền và việc cùng tốt'], ['', 'Nhóm nào hãm', 'Không đáng lo'],
      ['**Hiền hoặc mạnh, sáng**', 'Vũ Tướng sáng', 'May mắn, phát nhanh'], ['', 'Vũ Tướng hãm', 'Giảm đôi chút, không đáng lo'],
      ['**Vô chính diệu**', 'Mạnh, sáng', 'Trước khó sau dễ, rồi phát nhanh'], ['', 'Hiền, sáng', 'Trước khó sau dễ, về sau khá giả'], ['', 'Mạnh, hãm', 'Có khá cũng may ít rủi nhiều'],
      ['', 'Vô chính diệu', 'Dở dang, bế tắc'], ['', 'Vô chính diệu có Tuần Triệt, hoặc Nhật Nguyệt sáng hội về', 'Hanh thông, hưng vượng']
    ], cap: 'Dòng “Hiền, sáng” với Mệnh vô chính diệu bị khuyết ô trong bản in, đọc theo mạch bảng.' },
    { t: 'table', head: ['Nhóm sao', 'Tính dương', 'Tính âm'], rows: [['Sát Phá Liêm Tham', '100%', '0%'], ['Tử Phủ Vũ Tướng', '60%', '40%'], ['Cự Nhật', '40%', '60%'], ['Cơ Nguyệt Đồng Lương', '0%', '100%']], cap: 'Dương là hành động, mạnh, dứt khoát, võ. Âm là lý thuyết, mềm, chậm rãi, văn. Cùng phía thì hợp.' },
    { t: 'note', tone: 'key', title: 'Lý lẽ rất dễ nhớ', x: 'Người quen đánh trận gặp trận thì khỏe. Người quen cầm bút gặp trận thì sợ. Vận khác nhóm **không phải vận xấu**, chỉ là phải học cách sống khác.' },
    { t: 'h', x: 'Hạn Trúc La', i: 'refresh' },
    { t: 'p', x: 'Người Mệnh có Sát Phá Tham, đại hạn hoặc tiểu hạn lại đi vào cung Sát Phá Tham, gọi là **Trúc La tam hạn**. Đây là lúc đời rẽ ngang: đổi nghề, đổi chỗ, đổi vai.' },
    { t: 'compare', cols: [
      { t: 'Sao từ đắc trở lên', i: 'check', tone: 'jade', items: ['Bước ngoặt đi lên.', 'Nên dám nhận việc mới.'] },
      { t: 'Sao hãm', i: 'alert', tone: 'red', items: ['Thay đổi trong thế bị động.', 'Giữ tiền mặt, giữ quan hệ, đổi từng phần.'] }
    ] },
    { t: 'h', x: 'Một vận kể ba điều', i: 'mouth' },
    { t: 'steps', items: [
      { t: 'Chuyện gì nổi lên?', x: 'Cung đại hạn trùng cung nào thì lĩnh vực ấy được để tâm: đi vào Tử Tức là chuyện con, vào Điền là chuyện nhà.' },
      { t: 'Thuận hay khó?', x: 'Điểm tổng của ba yếu tố.' },
      { t: 'Làm gì cho hợp?', x: 'Vận sáng thì mở rộng. Vận tối thì học, trả nợ, chăm sức khỏe.' }
    ] },
    { t: 'h', x: 'Chấm sáu vận của lá số giả định', i: 'calc' },
    { t: 'p', x: 'Nam, Nhâm Thân, mạng Kim, tam hợp tuổi là Thủy. Mệnh ở Mùi, Thủy Nhị Cục, đại hạn đi thuận.' },
    { t: 'table', head: ['Tuổi', 'Cung', 'Thiên thời', 'Địa lợi', 'Nhân hòa', 'Tổng'], rows: [
      ['2–11', 'Mùi', '6', '10', '6', '6,4'],
      ['12–21', 'Thân', '10', '8', '3', '7,7'],
      ['22–31', 'Dậu', '8', '8', '5', '7,1'],
      ['32–41', 'Tuất', '4', '10', '7', '5,5'],
      ['42–51', 'Hợi', '6', '6', '8', '6,6'],
      ['52–61', 'Tý', '10', '6', '4', '7,8']
    ] },
    { t: 'example', i: 'eye', title: 'Đọc chỗ các cột lệch nhau', x: ['12–21: thời rất thuận nhưng sao hãm. Được nâng đỡ mà hay va vấp, dễ thử sai.', '32–41: sao trong cung đẹp (Liêm Phủ, tam hợp có Tử Vi) mà thời không thuận. Năng lực có, kết quả phải chờ.', '42–51: đi vào cung Quan có Thái Âm miếu, Lộc Tồn, Hóa Khoa. Tuần ở đó nên lên đều, không bùng.'] },
    { t: 'note', tone: 'tip', x: 'Đừng chỉ báo điểm tổng. Một vận 5,5 vì “thời chưa tới” cần lời khuyên khác với một vận 5,5 vì “sao xấu”.' }
  ],
  remember: ['Cùng nhóm thì thuận tay, khác nhóm thì phải học.', 'Trúc La là khúc rẽ, sáng thì tốt.', 'Cung hạn trùng cung nào, chuyện ấy nổi lên.', 'Đọc cả ba cột, không chỉ đọc tổng.']
}

export default lesson
