import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'muoi-hai-cung-mo-rong',
  title: '12 cung: Can, tháng, mùa và năm cái cửa', sub: 'Phần nền của lá số trước khi có sao', i: 'grid', min: 11,
  goals: ['Biết mỗi cung ứng với Can, tháng, mùa nào.', 'Nhớ năm cửa: Thiên, Địa, Nhân, Quỷ, Lôi.', 'Nói được nét chung của người Tứ Sinh, Tứ Chính, Tứ Mộ.'],
  blocks: [
    { t: 'lead', x: 'Mỗi ô trên lá số có địa chỉ cố định: Chi, âm dương, ngũ hành, tháng, mùa, bát quái. Tối thiểu hãy thuộc ba thứ đầu: **Chi, âm dương, ngũ hành**.' },
    { t: 'fig', d: 'boardChi', title: '12 cung và ngũ hành' },
    { t: 'note', tone: 'info', title: 'Thiên bàn hay địa bàn?', x: 'Các sách gọi không thống nhất, có sách tự mâu thuẫn. Tác giả tạm gọi ô giữa là **thiên bàn**, 12 cung xung quanh là **địa bàn**.' },
    { t: 'table', head: ['Cung', 'Âm dương, hành', 'Can', 'Tháng', 'Mùa, hướng', 'Quái'], rows: [
      ['Dần', '+ Mộc', 'Giáp', '1', 'Lập xuân', 'Cấn'],
      ['Mão', '– Mộc', 'Ất', '2', 'Xuân, Đông', 'Chấn'],
      ['Thìn', '+ Thổ', 'không', '3', '', 'Tốn'],
      ['Tỵ', '– Hỏa', 'Bính, Mậu', '4', 'Lập hạ', 'Tốn'],
      ['Ngọ', '+ Hỏa', 'Đinh, Kỷ', '5', 'Hạ, Nam', 'Ly'],
      ['Mùi', '– Thổ', 'không', '6', '', 'Khôn'],
      ['Thân', '+ Kim', 'Canh', '7', 'Lập thu', 'Khôn'],
      ['Dậu', '– Kim', 'Tân', '8', 'Thu, Tây', 'Đoài'],
      ['Tuất', '+ Thổ', 'không', '9', '', 'Càn'],
      ['Hợi', '– Thủy', 'Nhâm', '10', 'Lập đông', 'Càn'],
      ['Tý', '+ Thủy', 'Quý', '11', 'Đông, Bắc', 'Khảm'],
      ['Sửu', '– Thổ', 'không', '12', '', 'Cấn']
    ], cap: 'Bốn cung Thổ là Thìn, Tuất, Sửu, Mùi không có Can. Bốn cung góc nằm giữa hai quái, xem bài Bát quái.' },
    { t: 'example', i: 'steps', title: 'Mẹo nhớ Can của cung', x: 'Bắt đầu từ Dần là Giáp, đi theo chiều kim đồng hồ: Mão Ất, **bỏ qua Thìn**, Tỵ Bính, Ngọ Đinh. Quay lại Tỵ Mậu, Ngọ Kỷ. Bỏ Mùi, Thân Canh, Dậu Tân, bỏ Tuất, Hợi Nhâm, Tý Quý.' },
    { t: 'h', x: 'Ngũ môn: năm cái cửa', i: 'door' },
    { t: 'cards', cols: 5, items: [
      { t: 'Thiên Môn', i: 'sun', x: 'Hợi. Cửa trời, góc dưới bên phải.' },
      { t: 'Địa Môn', i: 'grid', x: 'Tỵ. Cửa đất, đối diện cửa trời.' },
      { t: 'Nhân Môn', i: 'user', x: 'Dần. Cửa người, góc dưới bên trái.' },
      { t: 'Quỷ Môn', i: 'moon', x: 'Thân. Đối diện cửa người.' },
      { t: 'Lôi Môn', i: 'hoa', x: 'Mão. Cửa sấm, vì Mão thuộc quái Chấn là sấm sét.' }
    ] },
    { t: 'p', x: 'Biết năm cửa thì đọc được các câu như “Nguyệt lãng **Thiên Môn**” (trăng sáng ở Hợi) hay “Nhật xuất **Lôi Môn**” (mặt trời mọc ở Mão).' },
    { t: 'h', x: 'Tứ địa: ba nhóm bốn cung', i: 'compass' },
    { t: 'fig', d: 'chiWheel', o: { mode: 'tudia' }, title: 'Bấm để xem từng nhóm' },
    { t: 'table', head: ['Nhóm', 'Bốn cung', 'Tên khác', 'Người có Mệnh ở đây'], rows: [
      ['Tứ Sinh', 'Dần, Thân, Tỵ, Hợi', 'Tứ Mã, vì Thiên Mã chỉ an ở đây', 'Như người lo hậu cần cho Tứ Chính. Có công nên hay tự kiêu, phô trương. Gặp xung khắc thì thấy như bị phản bội.'],
      ['Tứ Chính', 'Tý, Ngọ, Mão, Dậu', 'Tứ Bại, vì Đào Hoa gặp Mộc Dục ở đây', 'Khẳng khái, bất khuất, tự làm tự chịu, thẳng tiến. Gặp xung khắc thì thấy bị người ngăn bước.'],
      ['Tứ Mộ', 'Thìn, Tuất, Sửu, Mùi', '', 'Như cuộc đời đã về chiều, sức khỏe kém. Gặp xung khắc thì hay đau ốm.']
    ] },
    { t: 'note', tone: 'info', title: 'Chữ “bại” trong Tứ Bại', x: 'Đào Hoa và Mộc Dục đều nặng tính dâm, quá đà thì thất bại. “Bại” là thất bại, không phải bại liệt. Tác giả cho rằng chỉ khi **Đào Hoa thật sự đồng cung Mộc Dục** mới đáng nói, và nét tốt của người Tứ Chính cần có sao kìm lại tính ấy.' }
  ],
  remember: ['Dần tháng Giêng, đi thuận mỗi cung một tháng.', 'Thìn Tuất Sửu Mùi không có Can.', 'Hợi trời, Tỵ đất, Dần người, Thân quỷ, Mão sấm.', 'Tứ Sinh lo hậu cần, Tứ Chính thẳng tiến, Tứ Mộ giữ sức khỏe.']
}

export default lesson
