import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'xem-cho-tre-nho',
  title: 'Xem Tử Vi cho trẻ nhỏ', sub: 'Số ấu nhi, phạm giờ sinh, sinh mổ và chọn giờ', i: 'c_tu', min: 11,
  goals: ['Biết cách xem từng tuổi cho trẻ từ 1 đến 12 tuổi.', 'Biết 5 giờ sinh kỵ theo truyền thống và mức độ đáng lưu tâm.', 'Có cái nhìn tỉnh táo về chuyện chọn giờ sinh mổ.'],
  blocks: [
    { t: 'lead', x: 'Cha mẹ nào cũng lo cho con. Tác giả vốn **không xem lá số cho trẻ con** và không tin nhiều vào việc kỵ ngày kỵ giờ — vì “vạn sự tùy duyên” và “đức năng thắng số”. Nhưng hiểu nhu cầu của phụ huynh, sách vẫn giới thiệu để bạn biết và **không bị hù dọa**.' },
    { t: 'note', tone: 'heart', title: 'Trước hết', x: 'Thấy con khó nuôi, thay vì lo lắng hay tốn tiền “đi thầy đi bà”, hãy **đưa con đi khám, chăm sóc kỹ hơn**, làm nhiều việc thiện hồi hướng cho con và thành tâm cầu mong con bình an. Cúng bái thì thành tâm, lễ vật thanh đạm là đủ.' },
    { t: 'h', x: 'Số ấu nhi: mỗi tuổi xem một cung', i: 'c_tu' },
    { t: 'p', x: 'Từ 1 đến 12 tuổi, mỗi tuổi xem một cung (vẫn phải xét tam phương tứ chính của cung đó). Ở tuổi này chỉ dùng để luận **sức khỏe, tai ách** — chưa nói chuyện công danh, tiền bạc.' },
    { t: 'table', head: ['Tuổi', 'Cung', 'Tuổi', 'Cung', 'Tuổi', 'Cung'], rows: [
      ['1', 'Mệnh', '5', 'Phúc Đức', '9', 'Tử Tức'],
      ['2', 'Tài Bạch', '6', 'Quan Lộc', '10', 'Huynh Đệ'],
      ['3', 'Tật Ách', '7', 'Nô Bộc', '11', 'Phụ Mẫu'],
      ['4', 'Phu Thê', '8', 'Thiên Di', '12', 'Điền Trạch']
    ] },
    { t: 'fig', d: 'auNhi', o: { menh: 2 }, title: 'Tuổi nào xem cung nào trên lá số', cap: 'Chọn vị trí cung Mệnh của bé. Tuổi nào rơi vào cung quá xấu, mà Mệnh và Phúc cũng xấu, thì cần chăm sóc kỹ hơn ở tuổi đó.' },
    { t: 'h', x: 'Năm giờ sinh kỵ (phạm giờ)', i: 'clock' },
    { t: 'table', head: ['Giờ kỵ', 'Theo truyền thống', 'Cách tính tóm tắt'], rows: [
      ['**Kim sà thiết tỏa**', 'Khó nuôi, đau yếu luôn, dễ yểu trước 13 tuổi. Bản mệnh bị cha hoặc mẹ khắc thì càng khó sống (mẹ khắc nặng hơn cha khắc).', 'Từ Tuất kể là năm Tý, đếm thuận đến năm sinh → kể tháng Giêng, đếm nghịch đến tháng sinh → kể mùng 1, đếm thuận đến ngày sinh → kể giờ Tý, đếm nghịch đến giờ sinh. Bé trai rơi vào Thìn/Tuất (bé gái: Sửu/Mùi) là phạm; rơi vào cặp còn lại là “bàng giờ” — nhẹ hơn.'],
      ['**Quan sát**', 'Hay ốm, hoặc tai nạn bất ngờ đe dọa tính mạng, lúc sinh hay trước 13 tuổi.', 'Theo tháng sinh: tháng 8 kỵ giờ Tý, tháng 9 kỵ Sửu… mỗi tháng tiến một Chi (tháng 1 kỵ Tỵ).'],
      ['**Tướng quân**', 'Hay bệnh, thần kinh không ổn, khóc dai không nín; tính mạng đỡ lo hơn hai giờ trên.', 'Theo mùa: Xuân Thìn Tuất Dậu · Hạ Tý Mão Mùi · Thu Dần Ngọ Sửu · Đông Thân Tỵ Hợi.'],
      ['**Diêm vương**', 'Có triệu chứng lạ: giật mình, hốt hoảng, trợn mắt, lè lưỡi như bị “ma nhát”.', 'Xuân Sửu Mùi · Hạ Thìn Tuất · Thu Tý Ngọ · Đông Mão Dậu.'],
      ['**Dạ đề**', 'Hay khóc đêm — nhẹ nhất.', 'Xuân Ngọ · Hạ Dậu · Thu Tý · Đông Mão.']
    ], cap: 'Mùa theo tháng âm lịch: Xuân tháng 1–3, Hạ 4–6, Thu 7–9, Đông 10–12.' },
    { t: 'fig', d: 'phamGio', title: 'Công cụ: kiểm tra phạm giờ', cap: 'Mặc định là ví dụ trong sách (bé trai năm Tý, tháng 7, ngày 8, giờ Tỵ): đếm Kim sà ra cung Ngọ → không phạm.' },
    { t: 'note', tone: 'key', title: 'Đặt đúng mức độ', items: [
      'Chỉ **Kim sà** và **Quan sát** là tương đối đáng lưu tâm; ba giờ còn lại ngày nay với y học hiện đại đã không còn quan trọng.',
      'Phạm giờ nặng cũng **chưa phải kết luận**: còn phải xem Mệnh, Phúc tốt xấu, có hung tinh hãm và nhiều sát tinh hãm hội về không; hành bản mệnh của con có bị mẹ, bị cha khắc không, bị cả hai thì càng xấu.',
      'Nếu nhiều yếu tố xấu: tích phúc, cầu nguyện, chăm con kỹ hơn — “tận nhân lực, tri thiên mệnh”.'
    ] },
    { t: 'h3', x: 'Đá phong thủy cho ba giờ nhẹ' },
    { t: 'p', x: 'Tác giả bán đá phong thủy từ 2015 và chia sẻ kinh nghiệm của mình cho trẻ phạm giờ Tướng quân, Diêm vương, Dạ đề:' },
    { t: 'kv', items: [
      ['Thạch anh hồng', 'Cho giờ Dạ đề: để ở phía đỉnh đầu khi bé ngủ, khoảng một vòng tay hạt 12 ly trở lên. Theo tác giả, gần như luôn hiệu quả với bé dưới 1 tuổi.'],
      ['Thạch anh tím', 'Năng lượng cao hơn, để gần bé khi ngủ, khi chơi để tránh năng lượng xấu.'],
      ['Hematite', 'Cho các chứng về máu. Tác giả kể hai bé thiếu máu, thiếu tiểu cầu nặng đeo vòng cổ rồi khá lên.']
    ] },
    { t: 'note', tone: 'warn', x: 'Đây là lời kể trong sách, chưa có kiểm chứng y khoa. Bệnh về máu phải để **bác sĩ** theo dõi. Đá nhỏ, dây đeo cổ dễ làm trẻ hóc, nghẹt thở, nên đừng để trong nôi khi bé ngủ.' },
    { t: 'h', x: 'Có nên chọn giờ sinh mổ?', i: 'scale' },
    { t: 'p', x: 'Nhiều gia đình bỏ tiền (có khi rất nhiều) để chọn giờ mổ cho lá số đẹp. Nhưng lá số chọn giờ đăng trên các diễn đàn không phải lá nào cũng đẹp, có lá còn xấu — vì không phải lúc nào cũng gặp người giỏi. Hơn nữa, em bé có chào đời đúng canh giờ đã chọn hay không cũng còn tùy bác sĩ, tùy tình huống.' },
    { t: 'p', x: 'Tác giả thỉnh thoảng có chọn giờ hộ khách: duyệt đủ 12 lá số của mỗi ngày trong 2–3 ngày dự sinh, loại lá xấu, phân tích các lá còn lại để phụ huynh tự chọn lá nhất, nhì, ba. Phần còn lại là Trời định. Dù vậy, quan điểm vẫn là **không khuyến khích**. Ai muốn thì cứ làm, nhưng nên hiểu đó cũng là “tùy duyên”.' },
    { t: 'compare', cols: [
      { t: 'Sinh mổ vì hoàn cảnh bắt buộc', i: 'check', tone: 'jade', items: ['Thuận theo tự nhiên.', 'Phần lớn lá số vẫn đúng.'] },
      { t: 'Sinh mổ theo giờ chọn trước', i: 'alert', tone: 'gold', items: ['Có sự can thiệp của con người.', 'Lá số **có thể** không đúng.', 'Cách làm: cứ an sao và luận, rồi kiểm chứng dần bằng tính cách, sự kiện. Thường phải đến khoảng 30 tuổi mới đủ dữ kiện.'] }
    ] }
  ],
  remember: ['1–12 tuổi: mỗi tuổi một cung (Mệnh, Tài, Tật, Phối, Phúc, Quan, Nô, Di, Tử, Bào, Phụ, Điền), chỉ xét sức khỏe, tai ách.', '5 giờ kỵ: Kim sà, Quan sát (đáng lưu tâm), Tướng quân, Diêm vương, Dạ đề (nhẹ).', 'Phạm giờ chưa phải kết luận — còn xem Mệnh, Phúc và quan hệ ngũ hành với cha mẹ.', 'Sức khỏe của trẻ là việc của bác sĩ; Tử Vi chỉ để tham khảo.', 'Sinh mổ chọn giờ: lá số có thể không đúng; phải kiểm chứng dần.']
}

export default lesson
