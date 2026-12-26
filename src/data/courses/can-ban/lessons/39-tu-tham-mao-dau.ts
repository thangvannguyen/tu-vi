import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tu-tham-mao-dau',
  title: 'Tử Tham Mão Dậu: nửa đời nửa đạo', sub: 'Vị vua chán ngôi và lòng ham muốn níu lại', i: 'lotus', min: 4,
  goals: ['Hiểu vì sao Tử Vi yếu ở Mão, Dậu.', 'Phân biệt hai mẫu người Tử Tham.', 'Biết sao nào giúp hay cản đường tu.'],
  blocks: [
    { t: 'lead', x: 'Tử Vi là vua. Vua có thể là minh quân, hôn quân hay vua bù nhìn. Ở Mão, Dậu, đó là vị vua sa cơ: **không thành xấu, chỉ chán đời và muốn tìm đạo**.' },
    { t: 'table', head: ['Tử Vi ở', 'Quanh vua là', 'Thành'], rows: [['Miếu, vượng', 'Cát tinh phò trợ', 'Minh quân'], ['Đắc, bình hòa', 'Ám tinh, hung tinh vây quanh', 'Hôn quân'], ['Mão, Dậu', 'Tham Lang hãm', 'Người nửa đời nửa đạo']] },
    { t: 'h', x: 'Vì sao lại là Mão, Dậu?', i: 'sun' },
    { t: 'steps', items: [{ t: 'Vua ở chỗ bất lợi', x: 'Tử Vi ở đây chỉ bình hòa, mất uy lực, nên dễ chán đời, tìm bình yên nơi tâm linh.' }, { t: 'Mặt trời mọc rồi lặn', x: 'Mão là phương Đông, ban mai. Dậu là phương Tây, hoàng hôn. Hai cung là đầu và cuối một ngày, gợi cảnh sớm nở tối tàn, càng làm lòng bi quan.' }, { t: 'Tham kéo về', x: 'Tham Lang ham vui, ham náo nhiệt. Khi hãm thì càng ham danh lợi, tham sân si đều đủ, kéo Tử Vi vào vòng thế tục.' }] },
    { t: 'h', x: 'Hai mẫu người', i: 'users' },
    { t: 'compare', cols: [{ t: 'Có đạo từ nhỏ', i: 'lotus', tone: 'jade', items: ['Bản tính trời sinh, lớn lên bị giằng co nên ít khi thấy đời màu hồng', 'Làm việc xã hội, từ thiện, tu tại gia, hoặc đi tu từ bé, nhờ tính trung hậu và Phúc của Tử Vi', 'Dù đã tu, nợ trần vẫn chưa dứt'] }, { t: 'Vấp ngã rồi tìm đến đạo', i: 'door', tone: 'gold', items: ['Lúc đầu chưa nghĩ gì về tôn giáo', 'Đau đớn ở đời dẫn họ đến với đạo', 'Vào được hay không tùy các sao đi cùng'] }] },
    { t: 'table', head: ['Gặp thêm', 'Đường tu'], rows: [['**Không Kiếp**', 'Khả năng tu hành rất cao'], ['**Xương Khúc**', 'Lòng còn vướng chuyện đời, khó tu thành']] },
    { t: 'h', x: 'Nếu không nói chuyện tâm linh', i: 'hourglass' },
    { t: 'p', x: 'Đời người Tử Tham Mão Dậu ba chìm bảy nổi, từ vật chất đến tình cảm đều thất thường, luôn phải phấn đấu. Buồn nhiều hơn vui, ít khi được toại lòng.' },
    { t: 'note', tone: 'info', title: 'Khác người Thiên Không ở đâu?', x: 'Tử Tham Mão Dậu có lòng tín ngưỡng mạnh từ nhỏ, bi quan sẵn. Người [Thiên Không thủ Mệnh](#/hoc/can-ban/thien-khong-thu-menh) không yếm thế như vậy, thường chỉ hướng về tôn giáo khi vấp ngã, gãy cánh giữa trời.' }
  ],
  remember: ['Tử Vi bình hòa đi với Tham Lang hãm.', 'Giằng co giữa đời và đạo.', 'Gặp Không Kiếp dễ tu, gặp Xương Khúc khó tu.', 'Khác Thiên Không: hướng đạo từ nhỏ.']
}

export default lesson
