import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'mot-nam-can-chi',
  title: 'Xem một năm: bắt đầu từ Can Chi', sub: 'Tiểu hạn, lưu niên đại hạn, và những tuổi nên giữ', i: 'calendar', min: 18,
  goals: ['So năm hạn với năm sinh trong một phút.', 'Tìm hai cung của năm và biết mỗi cung nói gì.', 'Biết sao nào hại tuổi mình, tuổi nào nên thận trọng.'],
  blocks: [
    { t: 'lead', x: 'Một năm nằm trong mười năm. Tác giả cho đại hạn quyết khoảng **90%**, tiểu hạn chỉ thêm bớt chừng 10%.' },
    { t: 'example', i: 'calc', title: 'Ước lượng điểm của một năm', x: ['Đại hạn 8 điểm, năm 3 điểm: năm ấy vẫn khoảng 7,3.', 'Đại hạn 5 điểm, năm 8 điểm: cũng chỉ khoảng 5,8.', 'Đây là phép tính đại khái cho dễ hình dung.'] },
    { t: 'h', x: 'Bước 1: so Can, Chi, nạp âm', i: 'scale' },
    { t: 'p', x: 'Lấy năm sinh làm “ta”. Quan trọng nhất là **Can năm với Can tuổi**, rồi đến Chi và nạp âm. Tuổi Ất gặp năm Tân: Kim khắc Mộc, xấu nhất.' },
    { t: 'fig', d: 'relation', o: { labelA: 'Can của năm', labelB: 'Can của tuổi' }, title: 'So nhanh hai hành' },
    { t: 'h', x: 'Bước 2: tìm hai cung của năm', i: 'target' },
    { t: 'compare', cols: [
      { t: 'Tiểu hạn: diễn biến', i: 'play', tone: 'blue', items: ['Chuyện trong năm trôi chảy hay trắc trở.', 'Tính theo Chi năm sinh, nam thuận, nữ nghịch.'] },
      { t: 'Lưu niên đại hạn: kết quả', i: 'checkc', tone: 'gold', items: ['Cuối năm được hay mất.', 'Từ cung đại hạn sang cung chiếu, lùi một, rồi tiến đều.'] }
    ] },
    { t: 'fig', d: 'tieuHan', title: 'Tìm cung tiểu hạn' },
    { t: 'fig', d: 'lnDaiHan', o: { dh: 2, start: 35, dir: 1, age: 40 }, title: 'Tìm cung lưu niên đại hạn', cap: 'Ví dụ của sách: đại hạn 35–44 ở Dần, đi thuận. 35 ở Dần, 36 sang Thân, 37 lùi về Mùi, 38 Thân, 39 Dậu, 40 ở Tuất.' },
    { t: 'p', x: 'Lùi về phía nào? Nhìn số đại hạn ở hai bên cung chiếu, phía có **số nhỏ hơn liền kề** là phía lùi. Hai cung ấy trùng cung nào thì chuyện của cung đó nổi lên trong năm. Nếu phải có một cung xấu, thà tiểu hạn xấu: đường đi mệt mà tới nơi.' },
    { t: 'h', x: 'Bước 3: cung ấy tốt hay xấu', i: 'eye' },
    { t: 'steps', items: [
      { t: 'Xem tam phương tứ chính', x: 'Hơn 50% sao tốt thì coi là hạn tốt, quá nửa sao xấu là hạn xấu. Để ý sát bại tinh và các sao thành bộ với Mệnh, Thân.' },
      { t: 'Xem ngũ hành', x: 'Đẹp nhất là cung sinh chính tinh, chính tinh sinh bản mệnh. Muốn nhanh thì bỏ qua.' },
      { t: 'So nhóm với Mệnh', x: 'Nhóm âm: Cơ Nguyệt Đồng Lương, Cự Nhật. Nhóm dương: Tử Phủ Vũ Tướng, Sát Phá Liêm Tham. Cùng nhóm thì tốt, khác nhóm khó tránh trở ngại.' },
      { t: 'Nhìn lại Mệnh, Thân, Phúc', x: 'Ba cung này tốt thì hạn xấu cũng không đáng lo.' }
    ] },
    { t: 'table', head: ['Gặp trong hạn', 'Gợi ý'], rows: [
      ['Xương Khúc', 'Công danh, thi đậu'], ['Quan Phúc', 'Gặp quý nhân'], ['Lộc Tồn', 'Phát tài hoặc được giải nạn'], ['Song Hao', 'Tán tài'], ['Bạch Hổ', 'Tang, mất của, đau ốm'], ['Đẩu Quân', 'Có biến cố lớn, theo hướng tốt']
    ] },
    { t: 'note', tone: 'tip', title: 'Nửa đầu hay nửa cuối năm?', x: 'Nam đẩu tinh hợp dương nam âm nữ, mạnh ở **nửa cuối** hạn. Bắc đẩu tinh ngược lại. Gặp Tuần Triệt thì đảo lại.' },
    { t: 'h', x: 'Bản mệnh sợ hạn ở cung nào?', i: 'alert' },
    { t: 'table', head: ['Mạng', 'Cung hạn', 'Vì sao', 'Sách ghi'], rows: [
      ['Kim', 'Tý', 'Kim sinh Thủy, mình hao', 'Hay có tai ương'], ['Thủy', 'Dần', 'Thủy sinh Mộc, mình hao', 'Bế tắc, trắc trở'], ['Mộc', 'Ngọ', 'Mộc sinh Hỏa, sáng mà không bền', 'Khó tránh tai họa'], ['Hỏa', 'Dậu', 'Hỏa khắc Kim, mình mệt', 'Nguy khốn'], ['Thổ', 'Mão', 'Mộc khắc Thổ, Chấn là sấm sét', 'Bệnh tinh thần, khí huyết']
    ], cap: 'Có Tuần Triệt hay nhiều sao tốt thì giải được một phần. Sách in Dần là quẻ “Can”, tức quẻ Cấn.' },
    { t: 'table', head: ['Tuổi', 'Sao hại nặng khi gặp trong hạn', 'Lý'], rows: [
      ['Giáp, Ất (Mộc)', 'Thiên Hình (Kim)', 'Kim khắc Mộc'], ['Bính, Đinh (Hỏa)', 'Hóa Kỵ (Thủy)', 'Thủy khắc Hỏa'], ['Mậu, Kỷ (Thổ)', 'Kình hại Mậu, Đà hại Kỷ', '–'], ['Canh, Tân (Kim)', 'Hỏa Tinh, Linh Tinh', 'Hỏa khắc Kim'], ['Nhâm, Quý (Thủy)', 'Cô Thần hại Nhâm, Quả Tú hại Quý', 'Thổ khắc Thủy']
    ] },
    { t: 'p', x: 'Đáng ngại khi Mệnh, Thân, Phúc cũng xấu mà không có sao cứu giải.' },
    { t: 'h', x: 'Những tuổi nên thận trọng', i: 'hourglass' },
    { t: 'table', head: ['Tuổi có đuôi', 'Can năm với Can mình', 'Nghĩa'], rows: [
      ['3', 'Sinh xuất', 'Chịu đựng, làm mười hưởng bảy'], ['5', 'Khắc xuất', 'Phấn đấu nhiều, việc không mấy thuận'], ['7', 'Bị khắc nhập', 'Thua thiệt, nên nhịn và cầu bình an'], ['9', 'Được sinh nhập', 'Hưng vượng, **trừ tuổi 49** vì trùng năm tuổi']
    ], cap: 'Tính theo tuổi ta.' },
    { t: 'p', x: '**Vì sao sợ năm tuổi?** Bản in giải thích rằng năm tuổi hay rơi vào thế tam hợp không đắc ý (Tuế Phá, Tang Môn, Điếu Khách). Đang lên bỗng gặp bất mãn, như cây úng nước, nên người xưa không mở rộng việc trong năm ấy.' },
    { t: 'p', x: '**49 và 53** là hai con dốc trước sơ thọ và trung thọ. **67** là con dốc nặng trước thượng thọ, gọi là **thiên khắc địa xung**: 67 tuổi thì Can nào cũng bị khắc nhập, Chi nào cũng gặp năm xung (tuổi Tý gặp năm Ngọ). Gốc bị cắt, ngọn bị dập.' },
    { t: 'note', tone: 'heart', x: 'Đi qua dốc thì tay lái phải vững (đứng đắn như Thái Tuế) và xe đừng chở nặng (bớt ham Quyền, Lộc). Khám sức khỏe định kỳ cũng là một cách giữ tay lái.' }
  ],
  remember: ['Đại hạn 90%, tiểu hạn 10%.', 'Tiểu hạn: diễn biến. Lưu niên đại hạn: kết quả.', 'Đuôi 9 được sinh, đuôi 7 bị khắc.', '67 tuổi: thiên khắc địa xung.']
}

export default lesson
