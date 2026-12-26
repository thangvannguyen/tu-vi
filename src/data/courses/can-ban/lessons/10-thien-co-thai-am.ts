import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'thien-co-thai-am',
  title: 'Thiên Cơ và Thái Âm: trí óc và ánh trăng', sub: 'Người tính toán, người giàu cảm xúc', i: 'moon', min: 19,
  goals: ['Nhận ra tài khéo của Thiên Cơ.', 'Biết khi nào Thái Âm là đại phú tinh.', 'Hiểu ngoại lệ ở Sửu, Mùi.'],
  blocks: [
    { t: 'lead', x: 'Thiên Cơ làm việc bằng đầu và bằng tay. Thái Âm làm việc bằng cảm nhận, và là một trong những sao mạnh nhất về tiền bạc, nhà đất.' },
    { t: 'h', x: 'Thiên Cơ', i: 'brain' },
    { t: 'compare', cols: [
      { t: 'Sáng', i: 'sun', tone: 'jade', items: ['Nhân hậu, nhiều mưu trí, biết tùy thời, vừa có tài vừa có đức.', 'Khéo tay: vẽ, may, phẫu thuật.', 'Ở Thìn, Tuất: khả năng nghiên cứu, chiến lược rất cao.'] },
      { t: 'Hãm (Dần, Hợi)', i: 'moon', tone: 'red', items: ['Lận đận, bôn ba; vẫn khéo tay và có óc kinh doanh.', 'Gặp thêm sát tinh, Hóa Kỵ, Thiên Hình: chú ý sức khỏe, tai nạn.'] }
    ] },
    { t: 'cards', cols: 3, items: [
      { t: 'Cự Cơ Mão Dậu', x: 'Tài tham mưu, giàu và có danh. Gặp Song Hao thì thành cách cự phú.', i: 'crown', tone: 'gold' },
      { t: 'Cơ Lương đồng cung', x: 'Nghiên cứu, dạy học, chiến lược.', i: 'bulb', tone: 'jade' },
      { t: 'Cơ Nguyệt ở Dần Thân', x: 'Có duyên với nghề y, dược.', i: 'heart', tone: 'blue' }
    ] },
    { t: 'table', head: ['Thiên Cơ ở', 'Ý nghĩa'], rows: [
      ['Quan Lộc', 'Rất có lợi: khéo léo, tháo vát, học rộng. Đi với Cự hoặc Lương thì văn võ đều được.'],
      ['Tài Bạch', 'Với Cự, với Lương, hoặc ở Ngọ Mùi: dễ kiếm tiền. Với Cự thì phải cạnh tranh nhiều hơn.'],
      ['Thiên Di', 'Ở Tỵ Ngọ Mùi hoặc với Lương: buôn bán xa thuận. Với Cự: có tiền nhưng dễ tai tiếng.'],
      ['Tử Tức', 'Với Lương, Nguyệt: đông con. Một mình: ít con.'],
      ['Phu Thê', 'Ở Tỵ Ngọ Mùi: cưới sớm. Ở Hợi Tý Sửu: hay khắc tính, nên muộn. Với Lương: hòa hợp. Với Cự: cùng giỏi nhưng hay bất hòa.'],
      ['Tật Ách', 'Chủ gan, tay chân; hay nghĩ ngợi nên cần giữ thần kinh.']
    ] },

    { t: 'h', x: 'Thái Âm (Nguyệt)', i: 'moon' },
    { t: 'p', x: 'Hợp cung ban đêm từ Thân đến Tý; hợp người tuổi âm, sinh khoảng mùng 10 đến 20 âm lịch; hợp mạng Thủy, Mộc, Kim.' },
    { t: 'compare', cols: [
      { t: 'Sáng', i: 'sun', tone: 'jade', items: ['Thông minh, dịu dàng, có khiếu văn chương, mỹ thuật; dễ xúc động.', 'Tiền bạc, nhà đất dồi dào, có danh.', 'Gặp Thiên Đồng: hay đổi ý; gặp Xương Khúc: tài hoa, lãng mạn.'] },
      { t: 'Hãm', i: 'moon', tone: 'red', items: ['Mơ mộng, chóng chán, không ham danh lợi.', 'Lập nghiệp xa, tiền bạc vất vả.', 'Hãm ở **cung âm** thì đỡ hơn: đủ ăn, ít phiền muộn.'] }
    ] },
    { t: 'note', tone: 'key', title: 'Ngoại lệ Sửu – Mùi', x: 'Bình thường Thái Âm sáng gặp Tuần Triệt là mất sáng. Riêng ở **Sửu, Mùi** (luôn cùng ô với Thái Dương) thì ngược lại: phải có Tuần hoặc Triệt, thêm Hóa Kỵ, mới rực rỡ. Tuần tốt hơn Triệt.' },
    { t: 'table', head: ['Bộ sao', 'Kết quả'], rows: [
      ['Nguyệt sáng + Lộc Tồn', 'Rất mạnh về tiền, ngang Vũ Khúc sáng.'],
      ['Nguyệt sáng + Khoa Quyền Lộc', 'Giàu, có danh, học cao.'],
      ['Nguyệt sáng + Đào Hồng', 'Đẹp, được mến mộ; tình duyên lại dễ rắc rối.'],
      ['Nguyệt hãm + Riêu Đà Kỵ (Tam ám)', 'Công danh mờ, hao tài, chú ý mắt.'],
      ['Nguyệt hãm + ba sao Không', 'Có phú quý cũng khó bền.']
    ], cap: 'Bốn sao Không: Tuần, Triệt, Thiên Không, Địa Không.' },
    { t: 'table', head: ['Thái Âm ở', 'Ý nghĩa'], rows: [
      ['Tài Bạch', 'Sáng, không bị phá: giàu. Nguyệt ở Tuất, Nhật ở Thìn: rất giàu.'],
      ['Điền Trạch', 'Sáng: nhiều nhà đất. Hãm: ít.'],
      ['Quan Lộc', 'Nhật Nguyệt cùng ở Sửu Mùi mà không có Tuần Triệt: khó hiển đạt; có Tuần (hoặc Triệt) và Hóa Kỵ: từ xấu đổi thành tốt.'],
      ['Phúc Đức', 'Sáng: thọ, hưởng phúc bên mẹ, bên vợ.'],
      ['Tật Ách', 'Hãm gặp sát tinh: mắt, thần kinh, khí huyết.']
    ] },

    { t: 'note', tone: 'info', title: 'Phần tra cứu', x: 'Phần trên là tóm tắt để nhớ. Phần dưới ghi đủ tính chất, bệnh lý, các bộ sao và ý nghĩa ở từng cung như trong sách. Đọc qua một lần, sau này mở lại khi luận lá số. Những câu nặng là **sách ghi cho riêng ngôi sao**, phải xem cả Mệnh, Thân, Phúc và sao cứu giải rồi mới kết luận.' },
    { t: 'h', x: 'Thiên Cơ: tính chất đầy đủ', i: 'brain' },
    { t: 'saoNm', star: 'Thiên Cơ' },
    { t: 'h', x: 'Thái Âm: tính chất đầy đủ', i: 'moon' },
    { t: 'saoNm', star: 'Thái Âm' }
  ],
  remember: ['Thiên Cơ: trí và tay nghề; hãm vẫn khéo.', 'Cự Cơ Mão Dậu gặp Song Hao: cách giàu lớn.', 'Thái Âm hợp nhất ở Tài, Điền.', 'Ở Sửu Mùi, Nhật Nguyệt cần Tuần/Triệt và Hóa Kỵ.']
}

export default lesson
