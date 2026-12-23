import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cu-mon-thai-duong',
  title: 'Cự Môn và Thái Dương: lời nói và ánh sáng', sub: 'Tài hùng biện, danh vọng và thị phi', i: 'mouth', min: 18,
  goals: ['Biết khi nào Cự Môn là tài, khi nào là họa.', 'Đọc Thái Dương theo giờ sinh, tuổi và cung.', 'Nhận ra các vị trí đẹp của Nhật Nguyệt.'],
  blocks: [
    { t: 'lead', x: 'Cự Môn là “cái miệng”, Thái Dương là “mặt trời”. Một sao sống nhờ lời nói, một sao sống nhờ danh dự.' },
    { t: 'h', x: 'Cự Môn', i: 'mouth' },
    { t: 'compare', cols: [
      { t: 'Sáng', i: 'sun', tone: 'jade', items: ['Phán xét tinh, ăn nói giỏi; hợp luật, ngoại giao, chính trị.', 'Đi với Hóa Khoa, Xương Khúc, Thái Tuế, Lưu Hà thì lời nói càng sắc.'] },
      { t: 'Hãm', i: 'alert', tone: 'red', items: ['Vụng lời, đa nghi, hay cãi vã.', 'Dễ vướng thị phi, kiện cáo.', 'Tuổi Tân, Quý thì giảm nhẹ nhiều.'] }
    ] },
    { t: 'note', tone: 'warn', title: 'Kỵ nhất Hóa Kỵ', x: 'Dù Cự Môn sáng, đồng cung Hóa Kỵ vẫn đáng ngại: cẩn thận sông nước, xe cộ, lời nói.' },
    { t: 'cards', cols: 3, items: [
      { t: 'Thạch trung ẩn ngọc', x: 'Cự ở Tý, Ngọ: ngọc trong đá. Muốn gặp thời cần Hóa Lộc, hoặc Tuần/Triệt, hoặc Song Hao.', i: 'star', tone: 'gold' },
      { t: 'Cự Cơ Mão Dậu', x: 'Giàu và có quyền. Mão tốt hơn Dậu; hợp tuổi Ất, Kỷ, Bính, Tân.', i: 'crown', tone: 'jade' },
      { t: 'Cự Nhật ở Dần', x: 'Danh giá nhiều đời. Ở Thân thì kém hơn.', i: 'sun', tone: 'blue' }
    ] },
    { t: 'p', x: 'Một ngoại lệ thú vị: Cự Môn gặp **Lộc Tồn** đồng cung lại là người có học, có tài nhưng khó gặp thời.' },
    { t: 'table', head: ['Cự Môn ở', 'Ý nghĩa'], rows: [
      ['Tài Bạch', 'Hợi Tý Ngọ: tay trắng làm nên. Dần: dễ kiếm tiền. Với Cơ: giàu nhờ buôn bán. Thìn Tuất: vào rồi ra.'],
      ['Quan Lộc', 'Tý Ngọ: nhiều tài, được trọng vì lời nói. Thìn Tuất: về sau mới phát.'],
      ['Phụ Mẫu', 'Cha mẹ hay bất hòa dù sao sáng; ở Dần thì khá giả, thọ.'],
      ['Phu Thê', 'Tý Ngọ Hợi: đẹp đôi nhưng hay cãi. Thìn Tuất Tỵ: dễ chia tay.'],
      ['Nô Bộc, Thiên Di', 'Coi chừng lời ra tiếng vào; sáng thì ra ngoài lại được nể.']
    ] },

    { t: 'h', x: 'Thái Dương (Nhật)', i: 'sun' },
    { t: 'kv', items: [
      ['Hợp cung', 'Ban ngày: từ Dần đến Ngọ.'],
      ['Hợp người', 'Tuổi dương, sinh ban ngày; mạng Hỏa, Thổ, Mộc; hợp nam hơn nữ.'],
      ['Hợp việc', 'Đẹp nhất ở Quan Lộc: quyền hành, uy tín nhờ tài năng.'],
      ['Chỉ', 'Mắt trái, trí óc, thần kinh; cũng chỉ cha và chồng.']
    ] },
    { t: 'compare', cols: [
      { t: 'Sáng', i: 'sun', tone: 'jade', items: ['Thẳng thắn, thông minh, nhân hậu; hơi nóng, thích quyền.', 'Địa vị, học vấn, tiền bạc.', 'Làm người ta đoan chính hơn, bớt nét lả lơi của các sao đào hoa.'] },
      { t: 'Hãm', i: 'moon', tone: 'gold', items: ['Kém bền chí, nhất là ở Mùi, Thân.', 'Học hành, công danh dở dang.', 'Hãm ở cung dương (Thân, Tuất, Tý): vẫn no ấm.'] }
    ] },
    { t: 'h3', x: 'Các vị trí Nhật Nguyệt đáng nhớ' },
    { t: 'table', head: ['Mệnh ở', 'Nhật, Nguyệt ở', 'Mức'], rows: [
      ['Sửu', 'Nhật Tỵ, Nguyệt Dậu', 'Rất đẹp'],
      ['Mùi', 'Nhật Mão, Nguyệt Hợi', 'Rất đẹp'],
      ['Vô chính diệu', 'Nhật Nguyệt sáng chiếu về', 'Rất thông minh; có Tuần Triệt thủ Mệnh càng hay'],
      ['Thìn hoặc Tuất', 'Nhật Thìn, Nguyệt Tuất', 'Quý hiển, bền'],
      ['Sửu, Mùi', 'Đồng cung, có Tuần/Triệt', 'Rạng rỡ'],
      ['Sửu, Mùi', 'Đồng cung, không Tuần Triệt Kỵ', 'Đủ ăn, khó hiển đạt'],
      ['—', 'Nhật Tuất, Nguyệt Thìn', 'Mờ; cần Tuần, Triệt, Thiên Không']
    ] },
    { t: 'note', tone: 'key', title: 'Chính bất như chiếu', x: 'Nhật Nguyệt sáng **chiếu về** một cung thì đẹp hơn đóng ngay tại cung đó. Quy tắc này dùng cho mọi cung, không riêng Mệnh.' },
    { t: 'p', x: 'Nhật Nguyệt cùng ở Sửu hoặc Mùi, bất kể thuộc cung nào, còn hay gợi ý tật về mắt, nhẹ nhất là cận thị.' },

    { t: 'note', tone: 'info', title: 'Phần tra cứu', x: 'Phần trên là tóm tắt để nhớ. Phần dưới ghi đủ tính chất, bệnh lý, các bộ sao và ý nghĩa ở từng cung như trong sách. Đọc qua một lần, sau này mở lại khi luận lá số. Những câu nặng là **sách ghi cho riêng ngôi sao**, phải xem cả Mệnh, Thân, Phúc và sao cứu giải rồi mới kết luận.' },
    { t: 'h', x: 'Cự Môn: tính chất đầy đủ', i: 'mouth' },
    { t: 'saoNm', star: 'Cự Môn' },
    { t: 'h', x: 'Thái Dương: tính chất đầy đủ', i: 'sun' },
    { t: 'saoNm', star: 'Thái Dương' }
  ],
  remember: ['Cự Môn sáng: tài ăn nói; hãm: thị phi. Kỵ Hóa Kỵ.', 'Cự ở Tý Ngọ cần Hóa Lộc, Tuần/Triệt hoặc Song Hao để gặp thời.', 'Thái Dương hợp ban ngày, tuổi dương, cung Quan.', 'Nhật Nguyệt chiếu tốt hơn đóng.']
}

export default lesson
