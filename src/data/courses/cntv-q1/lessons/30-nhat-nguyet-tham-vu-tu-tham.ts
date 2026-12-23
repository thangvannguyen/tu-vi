import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'nhat-nguyet-tham-vu-tu-tham',
  title: 'Nhật Nguyệt đồng lâm ở Sửu, Mùi', sub: 'Hai vầng sáng chung một ô', i: 'yinyang', min: 4,
  goals: ['Phân biệt đồng cung tại Mệnh với chiếu về Mệnh.', 'Nhớ hai ngoại lệ khiến cách này thành tốt.', 'Biết điểm yếu sức khỏe và khiếu của mẫu người này.'],
  blocks: [
    { t: 'lead', x: 'Mặt trời và mặt trăng chung một ô thì giống **nhật thực, nguyệt thực**: ngày chẳng ra ngày, đêm chẳng ra đêm. Hai sao này chỉ đồng cung ở **Sửu và Mùi**.' },
    { t: 'h', x: 'Nhắc lại hai vầng sáng', i: 'sun' },
    { t: 'table', head: ['Xét', 'Thái Dương (Nhật)', 'Thái Âm (Nguyệt)'], rows: [['Hành, chòm', 'Hỏa, Nam đẩu', 'Thủy, Bắc đẩu'], ['Tính người', 'Năng động, hơi nóng nảy', 'Đa sầu, đa cảm'], ['Miếu', 'Tỵ, Ngọ (giữa trưa)', 'Dậu, Tuất, Hợi (đêm)'], ['Vượng', 'Dần, Mão (bình minh)', 'Thân (trăng mới mọc), Tý (trăng sắp tàn)'], ['Khi sáng', 'Thông minh, nhân đức, tài, uy quyền', 'Nhân từ, lãng mạn, khiếu văn nghệ, giàu nhà đất'], ['Hợp với', 'Dương Nam, Dương Nữ, sinh ban ngày', 'Âm Nam, Âm Nữ, mạng Mộc, Thủy, sinh ban đêm, nhất là đêm 15, 16'], ['Trong nhà', 'Ông, cha, chồng', 'Bà, mẹ, vợ'], ['Trong cơ thể', 'Mắt', 'Mắt']] },
    { t: 'note', tone: 'info', title: 'Hạn có Nhật hoặc Nguyệt', x: 'Việc xảy ra không chỉ ứng vào mình mà còn vào cha mẹ, ông bà, vợ chồng. Người có Nhật ở Mệnh thường chịu ảnh hưởng tính cha nhiều hơn, có thể nối nghiệp cha, hoặc sống gần cha hơn mẹ.' },
    { t: 'h', x: 'Vì sao chiếu tốt hơn đóng?', i: 'bulb' },
    { t: 'example', i: 'bulb', title: 'Chính bất như chiếu', x: 'Đọc sách mà đặt đèn ngay trước mặt thì chói và mỏi mắt. Để đèn hắt qua chao hay lên tường rồi phản chiếu xuống trang sách thì dễ chịu hơn. Nhật Nguyệt cũng vậy: **chiếu về Mệnh tốt hơn đóng tại Mệnh**.' },
    { t: 'compare', cols: [{ t: 'Đóng ngay tại Mệnh', i: 'moon', tone: 'gold', items: ['“Những người bất hiển công danh, cũng vì Nhật Nguyệt đồng tranh Sửu Mùi”', 'Vẫn đủ cơm no áo ấm', 'Có khả năng mà không gặp thời, như nhà thơ Tú Xương'] }, { t: 'Chiếu về Mệnh', i: 'sun', tone: 'jade', items: ['“Nhật Nguyệt đồng Mùi, Mệnh an Sửu, hầu bá chi tài”', 'Công danh trong tầm tay', 'Mệnh có **Tuần** giữ ánh sáng, thêm **Hóa Kỵ** như mây ngũ sắc thì càng rực rỡ và bền'] }] },
    { t: 'h', x: 'Hai ngoại lệ khi đóng tại Mệnh', i: 'star' },
    { t: 'steps', items: [{ t: 'Có Tuần và nhiều văn tinh', x: 'Tuần đóng ngay cung, cùng Xương Khúc, Khôi Việt, Quang Quý, Thai Tọa, Đào Hồng Hỷ hội về. Đây là số của nhà văn, nhà thơ, nhà báo, người làm truyền thông, nghệ sĩ có tiếng và có địa vị.' }, { t: 'Có Hóa Khoa, Hóa Lộc', x: 'Đồng cung, xung chiếu hay hợp chiếu đều được. Sự nghiệp vững, quyền cao chức trọng.' }] },
    { t: 'h', x: 'Con người và sức khỏe', i: 'c_tat' },
    { t: 'ul', items: ['Trí nhớ kém, hay quyết định lầm, xong việc nhìn lại mới hối.', 'Thần kinh dễ suy yếu, đau đầu kinh niên, căng thẳng, dễ xúc động.', 'Hai mắt kém, lúc nhỏ nhiều bệnh.', 'Nữ thường đau bụng dữ hơn người khác khi có kinh, hay mắc bệnh mà đông y gọi là khí huyết.', 'Khiếu nổi bật nhất là **văn chương, nghệ thuật**.'] },
    { t: 'p', x: 'Dù đóng hay chiếu, người có Nhật Nguyệt đồng lâm đều giống nhau ở các điểm sức khỏe này.' },
    { t: 'note', tone: 'warn', title: 'Về sức khỏe', x: 'Đây là điều sách ghi để để ý, không phải chẩn đoán. Đau đầu kéo dài, đau bụng kinh dữ dội thì nên đi khám.' }
  ],
  remember: ['Đóng tại Mệnh: có tài mà khó gặp thời.', 'Chiếu về Mệnh tốt hơn hẳn.', 'Ngoại lệ: có Tuần và văn tinh, hoặc có Hóa Khoa, Hóa Lộc.', 'Mắt yếu, hay đau đầu, có khiếu văn nghệ.']
}

export default lesson
