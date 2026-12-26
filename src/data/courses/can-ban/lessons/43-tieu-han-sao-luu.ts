import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tieu-han-sao-luu',
  title: 'Bước 13 và 14: xem một năm', sub: 'Tiểu hạn, lưu niên đại hạn, sao lưu, rồi đến lời khuyên', i: 'calendar', min: 6,
  goals: ['Hiểu tiểu hạn chỉ là phần nhỏ của đại hạn.', 'Tìm được cung lưu niên đại hạn.', 'Đọc các sao lưu chính mà không hoang mang.'],
  blocks: [
    { t: 'lead', x: 'Một năm không tách khỏi mười năm chứa nó. Đại hạn 5 điểm thì năm đẹp rực rỡ cũng chừng 6, năm quá xấu cũng chừng 4.' },
    { t: 'fig', d: 'vanLayers', title: 'Vận lớn chứa vận nhỏ' },
    { t: 'h', x: 'Hai cung của một năm', i: 'grid' },
    { t: 'compare', cols: [{ t: 'Tiểu hạn', i: 'calendar', tone: 'blue', items: ['Nói về **diễn biến** trong năm', 'Tìm theo Chi của năm, ghi ở góc các cung. Năm Tý thì tìm chữ Tý của tiểu hạn, không phải cung Tý cố định'] }, { t: 'Lưu niên đại hạn', i: 'steps', tone: 'gold', items: ['Nói về **kết quả** của năm', 'Đếm từ cung đại hạn'] }] },
    { t: 'p', x: 'Hai cung này rơi vào đâu thì **lĩnh vực đó trở nên quan trọng** trong năm.' },
    { t: 'fig', d: 'lnDaiHan', title: 'Lưu niên đại hạn đi thế nào?', cap: 'Năm đầu ở cung đại hạn, năm hai sang cung xung chiếu, năm ba lùi một cung, rồi tiến đều.' },
    { t: 'example', i: 'calc', title: '42 tuổi, đại hạn 35–44', x: 'Cung đại hạn là 35. Sang cung xung chiếu là 36. Lùi một cung (về phía số đại hạn nhỏ hơn) là 37. Rồi tiến theo chiều các đại hạn 35, 45, 55: 38, 39, 40, 41, **42**.' },
    { t: 'h', x: 'Trình tự xem một năm', i: 'steps' },
    { t: 'steps', items: [{ t: 'Chấm đại hạn', x: 'Đủ Thiên thời, Địa lợi, Nhân hòa để biết mức chung.' }, { t: 'Xem lưu niên đại hạn', x: 'Kết quả năm nghiêng tốt hay xấu.' }, { t: 'Xem tiểu hạn', x: 'Trong năm sự việc diễn ra thuận hay trắc trở.' }, { t: 'Xem sao lưu', x: 'Biết lĩnh vực nào động, có lộc hay có phiền.' }] },
    { t: 'h', x: 'Sao lưu nên xem', i: 'stars' },
    { t: 'p', x: 'Trên lá số, sao lưu có chữ “L.” phía trước và đổi chỗ mỗi năm.' },
    { t: 'table', head: ['Sao lưu', 'Nói lên', 'Khi nào chắc hơn'], rows: [['**Lưu Thái Tuế**', 'Mối bận tâm lớn trong năm. Ở Điền thì bận chuyện nhà đất', 'Có Thái Tuế cố định đồng cung, chiếu, tam hợp'], ['**Lưu Thiên Mã**', 'Nơi có thay đổi', 'Có Thiên Mã cố định đồng cung hay chiếu'], ['**Lưu Lộc Tồn**', 'Ở Tài thì tiền rủng rỉnh, nhiều ít tùy đại vận và cung Tài. Ở Mệnh, Thân, Quan, cung tiểu hạn, lưu niên đại hạn cũng tốt', 'Cung vốn đẹp'], ['**Lưu Tang Hổ, Khốc Hư, Kình Đà**', 'Nơi có buồn, va chạm', 'Gặp sao cố định cùng tên']] },
    { t: 'note', tone: 'tip', title: 'Bận mà không phiền', x: 'Từ cung có Lưu Thái Tuế hay Lưu Thiên Mã, xem Tang, Hổ, Khốc, Hư, Kình, Đà (cả lưu lẫn cố định) có hội về không. Có thì bận tâm hay thay đổi ấy mang phiền muộn. Không có thì chưa hẳn là xấu.' },
    { t: 'p', x: 'Ba cặp sao xấu, mỗi cặp có bộ cố định và bộ lưu, nên nhiều nhất một cung hội đủ **6 cặp**. Đủ cả sáu thì lĩnh vực đó “te tua” trong năm. Có gỡ được không còn tùy Mệnh, Thân, Phúc, chính cung ấy và đại vận.' },
    { t: 'fig', d: 'saoLuu', title: 'Đếm số cặp', wide: true },
    { t: 'link', href: '#/cong-cu/tieu-han', title: 'Tìm cung tiểu hạn của bạn', x: 'Nhập tuổi và năm cần xem.', i: 'calendar' },
    { t: 'h', x: 'Bước 14: Tri, thuận, chế', i: 'lotus' },
    { t: 'p', x: 'Xem xong phải trả lời được: **biết vậy rồi thì làm gì?**' },
    { t: 'kv', items: [['Tri mệnh', 'Biết để không cao vọng rồi thất vọng, và thấy ánh sáng cuối đường hầm.'], ['Thuận mệnh', 'Nương theo hoàn cảnh để được kết quả tốt nhất.'], ['Chế mệnh', 'Cải thiện, cốt lõi là nhân quả và phúc đức. Đây là điều quan trọng nhất.']] },
    { t: 'example', i: 'shield', title: 'Năm có dấu hiệu tai ách', x: 'Tác giả không đoán tháng nào, chuyện gì. Chỉ nhắc: năm đó để ý cơ thể, thấy không ổn thì đi khám, giữ sức khỏe và tích phúc. Làm vậy thì lúc nào cũng có lợi. Phúc dày thì chuyện có đến cũng nhẹ đi, trước dữ sau lành.' },
    { t: 'link', href: '#/hoc/can-ban/tri-thuan-che', title: 'Cách cải thiện từng cung', x: 'Mười hai cung, mỗi cung một việc nên làm.', i: 'heart' },
    { t: 'h', x: 'Biểu mẫu 14 bước', i: 'check' },
    { t: 'p', x: 'Chép ra giấy và điền dần khi luận một lá số.' },
    { t: 'table', head: ['Bước', 'Ghi gì'], rows: [['1', 'Các điểm đã đối chiếu, khớp mấy phần 10'], ['2', 'Âm dương thuận hay nghịch, năm tháng ngày giờ sinh khắc'], ['3', 'Cục so với Mệnh'], ['4', 'Sinh, Vượng, Bại, Tuyệt địa. Tứ Sinh, Tứ Bại hay Tứ Mộ'], ['5, 6', 'Sao vòng Thái Tuế và Tràng Sinh ở Mệnh'], ['7', 'Chính tinh 12 cung, chỗ có Tuần, Triệt'], ['8', 'Điểm và nhận xét 10 cung'], ['9, 10', 'Lục sát hội về đâu, Tứ Hóa ở đâu'], ['11', 'Tử, Bào, Phụ'], ['12', 'Điểm từng đại hạn'], ['13', 'Năm đang xem: hai cung hạn và sao lưu'], ['14', 'Lời khuyên']] }
  ],
  remember: ['Tiểu hạn chỉ làm lệch đại hạn khoảng một điểm.', 'Tiểu hạn là diễn biến, lưu niên đại hạn là kết quả.', 'Sao lưu xấu nhiều nhất 6 cặp.', 'Bước cuối luôn là cách cải thiện.']
}

export default lesson
