import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'mau-nguoi-tang-ho',
  title: 'Tang Hổ thủ Mệnh: người đa tài mang nét buồn', sub: 'Tang Môn và Bạch Hổ, hai bại tinh có ích', i: 'shield', min: 4,
  goals: ['Thấy mặt mạnh của Tang Môn, Bạch Hổ khi đắc.', 'Nhớ các cách của Bạch Hổ.', 'Biết đề phòng gì khi hạn gặp Tang Hổ.'],
  blocks: [
    { t: 'lead', x: 'Có người sống đủ đầy mà nét mặt lúc nào cũng tư lự, phảng phất một nỗi buồn kín. Theo Tử Vi, cung Mệnh của họ thường có **Tang Môn hoặc Bạch Hổ**.' },
    { t: 'p', x: 'Tang Môn thuộc Mộc, Bạch Hổ thuộc Kim, đều đắc ở Dần, Thân, Mão, Dậu. Hai sao luôn **xung chiếu nhau**. Tuy là bại tinh trong lục bại, nhưng nhiều người thành danh chính nhờ cặp này.' },
    { t: 'compare', cols: [{ t: 'Đắc địa', i: 'star', tone: 'jade', items: ['Gan dạ, cương quyết, ngay thẳng, có lúc ương ngạnh', 'Quyền biến, biết xoay theo hoàn cảnh', 'Suy luận, phán đoán sắc bén, hùng biện, thuyết phục giỏi', 'Hợp chính trị, ngoại giao, luật pháp'] }, { t: 'Hãm địa', i: 'alert', tone: 'red', items: ['Gặp nhiều nghịch cảnh đau thương, ngang trái', 'Không làm cảnh sát, tòa án, luật sư thì dễ vướng tù tội', 'Tuổi thọ ngắn'] }] },
    { t: 'h', x: 'Nét buồn từ đâu?', i: 'c_phumau' },
    { t: 'p', x: 'Đời họ đầy thử thách ngay từ lúc lọt lòng: mồ côi sớm, hoặc xa cha mẹ, gia đình ly tán, thiếu tình thương. Nét buồn sâu nhất lúc thanh xuân rồi nhạt dần. Bù lại, trời phú cho họ sự gan lì để thi gan cùng nghịch cảnh.' },
    { t: 'h', x: 'Các cách của Bạch Hổ', i: 'crown' },
    { t: 'p', x: 'Trong hai sao, Hổ ảnh hưởng đáng kể hơn Tang.' },
    { t: 'table', head: ['Tên cách', 'Điều kiện', 'Ý nghĩa'], rows: [['**Hổ cư Hổ vị**', 'Mệnh ở Dần có Bạch Hổ', 'Cọp trong rừng sâu. Có tài, địa vị, quyền uy, thường phát về võ'], ['**Hổ xuất sơn lâm**', 'Mệnh ở Mão có Bạch Hổ', 'Cọp ra rừng lúc bình minh. Hay gặp may, thành công dễ'], ['**Hổ khiếu Tây phương**', 'Mệnh ở Dậu có Bạch Hổ', 'Hoàng hôn, cọp no đi ngủ nên không hại. Hiền hậu, nghiêng về tôn giáo, giống người Tử Tham Mão Dậu'], ['**Hổ hàm kiếm**', 'Thiên Hình hoặc Kình Dương đồng cung', 'Hổ ngậm kiếm. Gan, oai dũng, có chí khí. Thêm võ tinh thì binh nghiệp phát nhanh'], ['**Hổ Tấu**', 'Tấu Thư', 'Hổ mang hòm sách. Khoa bảng, học rộng'], ['**Phi Hổ**', 'Phi Liêm', 'Hổ mọc cánh. Hay gặp vận may'], ['**Tứ Linh**', 'Long Trì, Phượng Các, Hoa Cái', 'Ở Mệnh, Quan, Phúc, Di: công danh thuận, có địa vị, giảm được phần nào hung sát tinh']] },
    { t: 'p', x: 'Bạch Hổ ở Mão, Dậu còn gọi là “tứ phương củng phục anh hùng”, chỉ người có khả năng lãnh đạo.' },
    { t: 'h', x: 'Sức khỏe và gia đạo', i: 'c_tat' },
    { t: 'ul', items: ['Cả nam lẫn nữ, dù đắc hay hãm: hay đau ốm, nhất là **xương và máu** (huyết áp cao, mỡ máu).', 'Lúc trẻ không có tay nuôi súc vật, về sau giảm dần.', 'Nữ: nét mặt u sầu, tình duyên lận đận, sách ghi khắc chồng khắc con, gặp Thiên Riêu thì nặng hơn. **Lấy chồng muộn** đỡ được một phần.', 'Nữ: sinh nở khó, khổ vì con, dễ bệnh tử cung, buồng trứng.'] },
    { t: 'h', x: 'Khi hạn gặp Tang Hổ', i: 'calendar' },
    { t: 'table', head: ['Hạn có', 'Ý nghĩa'], rows: [['Phi Hổ', 'Vận may tới: mạnh dạn làm, thi đỗ, tìm việc như ý, thăng chức'], ['Tứ Linh', 'Tốt cho công danh'], ['Tang Hổ gặp **Lưu Tang, Lưu Hổ**', 'Có tang trong hạn'], ['Tang Hổ gặp **Khốc Hư**, cố định hay lưu', 'Cũng ý có tang'], ['Tang Hổ', 'Phòng tai nạn, bệnh máu huyết, xương khớp. Phụ nữ mang thai phòng sinh khó, hư thai']] },
    { t: 'note', tone: 'warn', title: 'Về sức khỏe', x: 'Điều sách ghi chỉ để nhắc mình chú ý. Mang thai thì cứ khám thai đều, bệnh thì theo bác sĩ.' }
  ],
  remember: ['Đắc ở Dần, Thân, Mão, Dậu.', 'Gan lì, suy luận sắc, thuyết phục giỏi.', 'Hổ quan trọng hơn Tang.', 'Hạn gặp thêm Lưu Tang, Lưu Hổ thì đề phòng tang, bệnh.']
}

export default lesson
