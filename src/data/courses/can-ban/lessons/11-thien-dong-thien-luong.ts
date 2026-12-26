import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'thien-dong-thien-luong',
  title: 'Thiên Đồng và Thiên Lương: hai phúc tinh', sub: 'Một người hay đổi, một người hay nhường', i: 'lotus', min: 17,
  goals: ['Phân biệt nét hiền của hai phúc tinh.', 'Biết vị trí nào của Đồng đáng lo nhất.', 'Biết vì sao Thiên Lương ở Tật Ách là tin tốt.'],
  blocks: [
    { t: 'lead', x: 'Cả hai đều nhân hậu và có tác dụng giải ách. Khác nhau ở chỗ Thiên Đồng **thiếu kiên định**, còn Thiên Lương **điềm đạm, khôn khéo**.' },
    { t: 'h', x: 'Thiên Đồng', i: 'thuy' },
    { t: 'p', x: 'Ôn hòa, hay làm phúc, không hại ai nên ít bị hại lại, thường có quý nhân. Nét nổi bật nhất là **hay thay đổi**: ý kiến, công việc, chỗ ở. Hệ quả là dễ do dự và dễ bỏ dở.' },
    { t: 'note', tone: 'info', x: 'Đồng ở Thiên Di, hoặc gặp Thiên Mã, Song Hao, Hóa Kỵ thì tính thay đổi càng mạnh. Hãm thì thêm nông nổi, buông xuôi, nhưng vì là phúc tinh nên vẫn được tiếng thọ.' },
    { t: 'compare', cols: [
      { t: 'Vị trí đẹp', i: 'check', tone: 'jade', items: ['**Đồng Lương ở Dần Thân**: danh giá; có khiếu y, dược, sư phạm.', '**Đồng Âm ở Tý**: phúc hậu, thọ.', '**Ở Mão**: tay trắng dựng nghiệp, ngày càng khá.'] },
      { t: 'Vị trí yếu', i: 'alert', tone: 'red', items: ['**Đồng Cự ở Sửu Mùi**: hay tranh cãi, kiện tụng, khó hòa thuận.', '**Ở Thìn Tuất**: tiền, nhà đất đều khó.', '**Đồng Âm ở Ngọ**: ra ngoài dễ bị ganh ghét.'] }
    ] },
    { t: 'table', head: ['Cung', 'Đồng ở Mão, Tý, hoặc cùng Lương', 'Đồng ở Dậu, Tỵ Hợi', 'Đồng cùng Cự'], rows: [
      ['Tài', 'Giàu dần, càng về sau càng có', 'Khi có khi thiếu; Tỵ Hợi dễ kiếm dễ tan', 'Thất thường, dễ kiện tụng vì tiền'],
      ['Quan', 'Hiển đạt, có tài tham mưu', 'Muộn, hay đổi việc, công việc lưu động', 'Vất vả, bị dèm pha'],
      ['Điền', 'Tự tay dựng, thịnh vượng', 'Lúc được lúc mất', 'Về già mới có'],
      ['Phối', 'Với Lương hoặc với Nguyệt ở Tý: sớm, xứng đôi', 'Dễ xa cách', 'Dễ chia xa']
    ], cap: 'Thiên Đồng sung túc nhưng không nhiều tiền bằng Thái Âm, Vũ Khúc, Thiên Phủ sáng. Ở cung Phối, Đồng tại Mão lại nên cưới muộn mới bền.' },
    { t: 'p', x: 'Về sức khỏe, Thiên Đồng chỉ **bộ máy tiêu hóa**.' },

    { t: 'h', x: 'Thiên Lương', i: 'lotus' },
    { t: 'p', x: 'Dù sáng hay hãm vẫn nhân hậu, khoan hòa, nhẫn nhịn, cư xử khiêm nhường: cốt cách của người thầy, người tu.' },
    { t: 'compare', cols: [
      { t: 'Sáng', i: 'sun', tone: 'jade', items: ['Sắc sảo, trực giác tốt, giỏi phân tích.', 'Hợp dạy học, nghiên cứu, y dược; đi với Xương, Khúc, Hóa Khoa càng hay.', 'Phú quý lâu dài.'] },
      { t: 'Hãm (Dậu, Tỵ, Hợi)', i: 'moon', tone: 'gold', items: ['Nông nổi, hay đổi chí hướng, tiêu nhiều.', 'Lận đận nghề nghiệp, thường phải đi xa.'] }
    ] },
    { t: 'cards', cols: 3, items: [
      { t: 'Lương Nhật sáng', x: 'Đồng cung ở Mão: hanh thông, đẹp nhiều mặt.', i: 'sun', tone: 'gold' },
      { t: 'Lương Đồng Dần Thân', x: 'Nhân hậu, được che chở, ít gặp họa lớn.', i: 'heart', tone: 'jade' },
      { t: 'Lương Lộc', x: 'Hay cho đi, thích làm từ thiện.', i: 'hand', tone: 'blue' }
    ] },
    { t: 'table', head: ['Thiên Lương ở', 'Ý nghĩa'], rows: [
      ['Tật Ách', 'Rất tốt dù sáng hay hãm: bệnh nhẹ, chóng khỏi, có người cứu kịp.'],
      ['Quan Lộc', 'Hợp ngành văn, sư phạm, y khoa. Ở Tỵ Hợi: hay đổi việc, làm lưu động.'],
      ['Tài Bạch', 'Ở Tý Ngọ, với Nhật ở Mão, với Đồng ở Dần Thân: giàu dần. Ở Tỵ Hợi: dễ kiếm dễ tiêu.'],
      ['Phu Thê', 'Ở Tý Ngọ hoặc với Cơ, Đồng, Nhật (Mão): tốt. Ở Tỵ Hợi: dễ gặp dễ xa.'],
      ['Nô Bộc', 'Càng sáng càng nhiều người giúp; hãm cũng không xấu.']
    ] },

    { t: 'note', tone: 'info', title: 'Phần tra cứu', x: 'Phần trên là tóm tắt để nhớ. Phần dưới ghi đủ tính chất, bệnh lý, các bộ sao và ý nghĩa ở từng cung như trong sách. Đọc qua một lần, sau này mở lại khi luận lá số. Những câu nặng là **sách ghi cho riêng ngôi sao**, phải xem cả Mệnh, Thân, Phúc và sao cứu giải rồi mới kết luận.' },
    { t: 'h', x: 'Thiên Đồng: tính chất đầy đủ', i: 'thuy' },
    { t: 'saoNm', star: 'Thiên Đồng' },
    { t: 'h', x: 'Thiên Lương: tính chất đầy đủ', i: 'lotus' },
    { t: 'saoNm', star: 'Thiên Lương' }
  ],
  remember: ['Thiên Đồng: hiền nhưng hay đổi, dễ bỏ dở.', 'Đồng Cự (Sửu Mùi) là kết hợp yếu nhất của Đồng.', 'Thiên Lương: nhân hậu, sư phạm, y dược.', 'Lương ở Tật Ách: tốt dù hãm.']
}

export default lesson
