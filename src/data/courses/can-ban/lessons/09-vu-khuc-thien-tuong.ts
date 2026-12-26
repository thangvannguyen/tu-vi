import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'vu-khuc-thien-tuong',
  title: 'Vũ Khúc và Thiên Tướng: tiền và khí phách', sub: 'Sao tài cô độc, vị tướng sợ mất đầu', i: 'shield', min: 18,
  goals: ['Hiểu hai mặt của Vũ Khúc: giàu và cô độc.', 'Biết hai điều đại kỵ của Thiên Tướng.', 'Đọc được hai sao ở các cung chính.'],
  blocks: [
    { t: 'lead', x: 'Hai sao này đều mạnh mẽ, quả quyết, nhưng mỗi sao có một điểm yếu rất riêng. Nhớ điểm yếu trước, ý nghĩa còn lại sẽ dễ suy ra.' },
    { t: 'h', x: 'Vũ Khúc', i: 'kim' },
    { t: 'compare', cols: [
      { t: 'Sáng', i: 'sun', tone: 'jade', items: ['Chí lớn, quả quyết, thẳng thắn, hiếu thắng.', 'Có óc kinh doanh, sung túc, có tiếng tăm.', 'Nữ: tài giỏi, đảm đang, gan dạ.'] },
      { t: 'Hãm (Tỵ, Hợi)', i: 'moon', tone: 'red', items: ['Hà tiện, bướng, kém sáng suốt.', 'Tiền khó kiếm, thường phải tự lập xa nhà.'] }
    ] },
    { t: 'note', tone: 'key', title: 'Cái giá của Vũ Khúc', x: 'Dù sáng hay hãm, Vũ Khúc mang tính **cô độc**. Đóng ở cung chỉ người (Nô, Tử, Phối, Bào) thì quan hệ với người đó khó thân thiết. Gặp thêm Cô Thần, Quả Tú, Đẩu Quân, Thái Tuế thì nét này càng rõ.' },
    { t: 'kv', items: [
      ['Hợp về tiền', 'Thiên Phủ, Tử Vi, Thiên Tướng, Nhật Nguyệt sáng; Hóa Lộc, Lộc Tồn, Hóa Quyền, Thiên Mã, Tả Hữu, Long Phượng, Quang Quý, Thai Tọa.'],
      ['Khắc về tiền', 'Phá Quân hãm, Đại Tiểu Hao, Tuần Triệt, Không Kiếp, Kình Đà, Phục Binh, Hóa Kỵ.']
    ] },
    { t: 'p', x: 'Cô Thần, Quả Tú ở cung Tài lại hợp với Vũ Khúc: tính “giữ khư khư” làm khổ tình cảm nhưng có ích cho túi tiền.' },
    { t: 'table', head: ['Vũ Khúc ở', 'Ý nghĩa'], rows: [
      ['Tài Bạch', 'Đúng chỗ nhất. Sáng và gặp cát tinh thì tiền dồi dào.'],
      ['Quan Lộc', 'Sáng: hiển đạt. Với Phủ: chức vụ về kinh tế, tài chính. Với Tham: buôn bán phát, thường sau 30 tuổi. Với Phá: làm quan khó bền, chuyển sang buôn bán thì khá.'],
      ['Điền Trạch', 'Một mình ở Thìn, Tuất: cơ nghiệp lớn, càng về sau càng vượng. Với Phủ: giữ được của cha mẹ để lại.'],
      ['Thiên Di', 'Sáng: ra ngoài buôn bán dễ làm giàu; phải chịu đi xa.'],
      ['Tật Ách', 'Sáng: khỏe. Người mạng Kim, Thủy ít bệnh hơn mạng Mộc, Hỏa.'],
      ['Phúc Đức', 'Họ ít người. Với Phủ hoặc Tướng: phúc thọ khá.']
    ] },

    { t: 'h', x: 'Thiên Tướng', i: 'shield' },
    { t: 'compare', cols: [
      { t: 'Sáng', i: 'sun', tone: 'jade', items: ['Thông minh, ngay thẳng, can đảm, thấy bất công không nhịn được.', 'Thích ăn ngon mặc đẹp, có chút háo danh.', 'Có uy quyền, danh tiếng; rất hợp ở Mệnh, Quan.'] },
      { t: 'Hãm (Mão, Dậu)', i: 'moon', tone: 'red', items: ['Liều lĩnh, bướng, không lo xa.', 'Hay bất đắc chí, chật vật mưu sinh.'] }
    ] },
    { t: 'note', tone: 'warn', title: 'Hai điều đại kỵ', items: ['**Gặp Tuần, nhất là Triệt**: sách ví như tướng mất đầu, công danh trắc trở, dễ gặp tai nạn.', '**Đồng cung Thiên Hình**: dễ tai nạn liên quan dao kéo, vùng đầu mặt.'] },
    { t: 'p', x: 'Sách cổ mô tả hai trường hợp này rất nặng nề. Tác giả nhắc phải xem thêm Phúc, Mệnh, Thân, Ách trước khi kết luận.' },
    { t: 'table', head: ['Thiên Tướng ở', 'Ý nghĩa'], rows: [
      ['Quan Lộc', 'Với Tử Vi, Liêm Trinh, Vũ Khúc: thịnh đạt. Với Tử Vi: có tài nhưng hay lấn quyền. Ở Mão Dậu: kém.'],
      ['Điền Trạch', 'Với Tử Vi ở Thìn Tuất: nhiều nhà đất. Với Liêm ở Tý Ngọ: già mới có.'],
      ['Thiên Di', 'Nên đi xa lập nghiệp; với Tử Vi thì càng xa càng phát triển.'],
      ['Phu Thê', 'Hai người đều cứng, hay lấn át nhau. Nên cưới muộn, nhất là khi Tướng hãm.'],
      ['Tử Tức', 'Với Tử Vi hoặc ở Tỵ Hợi Sửu Mùi: đông con. Với Liêm, Vũ hoặc ở Mão Dậu: ít, muộn con.']
    ] },

    { t: 'note', tone: 'info', title: 'Phần tra cứu', x: 'Phần trên là tóm tắt để nhớ. Phần dưới ghi đủ tính chất, bệnh lý, các bộ sao và ý nghĩa ở từng cung như trong sách. Đọc qua một lần, sau này mở lại khi luận lá số. Những câu nặng là **sách ghi cho riêng ngôi sao**, phải xem cả Mệnh, Thân, Phúc và sao cứu giải rồi mới kết luận.' },
    { t: 'h', x: 'Vũ Khúc: tính chất đầy đủ', i: 'kim' },
    { t: 'saoNm', star: 'Vũ Khúc' },
    { t: 'h3', x: 'Quyển Căn Bản nói thêm: Vũ Khúc ở Phụ Mẫu và Nô Bộc' },
    { t: 'p', x: 'Ở Phụ Mẫu, Vũ Khúc thường mang ý xung khắc với cha mẹ. Miếu và có cát tinh thì cha mẹ phát tài. Làm con nuôi hoặc sống xa nhà thì tránh được phần khắc. Hãm gặp Kình Đà là xấu, sách ghi mất mẹ trước, cha sau. Bốn sát tinh Kình Đà Hỏa Linh hội về thì sinh mổ, sớm mất một người, hoặc cha mẹ chia ly, tái hôn.' },
    { t: 'table', head: ['Ở Phụ Mẫu', 'Bình thường', 'Gặp sát tinh'], rows: [['Vũ Phủ ở Tý, Ngọ', 'Không khắc', 'Khắc'], ['Vũ Tham ở Sửu, Mùi', 'Khắc nhẹ', 'Khắc nặng'], ['Vũ Tướng ở Dần, Thân', 'Khắc nhẹ, nhiều cát tinh thì không khắc', 'Khắc, một người mất sớm'], ['Vũ Sát ở Mão, Dậu', 'Sớm khắc, ít dịp chăm sóc cha mẹ', 'Khắc nặng, một người mất sớm'], ['Vũ Phá ở Tỵ, Hợi', 'Sớm khắc, ít tình cảm, ít dịp chăm sóc cha mẹ', 'Mẹ khó sinh, cha mẹ bất hòa hoặc con đối lập với cha mẹ']] },
    { t: 'p', x: 'Ở Nô Bộc, Vũ Khúc là sao cô độc nên người này giao du không rộng. Tốt xấu còn tùy độ sáng và các sao đi cùng.' },
    { t: 'h', x: 'Thiên Tướng: tính chất đầy đủ', i: 'shield' },
    { t: 'saoNm', star: 'Thiên Tướng' }
  ],
  remember: ['Vũ Khúc: tốt cho tiền, thiệt cho tình thân.', 'Vũ Khúc hãm ở Tỵ, Hợi; Thiên Tướng hãm ở Mão, Dậu.', 'Thiên Tướng kỵ nhất Triệt và Thiên Hình đồng cung.', 'Thiên Tướng ở cung Phối: hai người đều cứng, nên cưới muộn.']
}

export default lesson
