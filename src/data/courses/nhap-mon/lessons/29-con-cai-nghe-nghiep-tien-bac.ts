import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'con-cai-nghe-nghiep-tien-bac',
  title: 'Con cái và giàu nghèo', sub: 'Đọc cung Tử Tức, Tài Bạch và Điền Trạch', i: 'c_tu', min: 12,
  goals: ['Đọc các dấu hiệu về con cái ở cung Tử Tức.', 'Đánh giá giàu nghèo qua cung Tài và cung Điền.'],
  blocks: [
    { t: 'lead', x: 'Hai câu hỏi rất hay gặp: **con cái thế nào, có giàu không**. Chuyện làm nghề gì có ở [bài #](#/hoc/nhap-mon/nganh-nghe-phu-hop). Nhớ rằng mọi kết luận vẫn phải đặt trong tổng thể lá số.' },

    { t: 'h', x: 'Cung Tử Tức: con cái', i: 'c_tu' },
    { t: 'h3', x: 'Năm nào có chuyện về con?' },
    { t: 'p', x: 'Khi tiểu hạn hoặc lưu niên đại hạn rơi vào Tử Tức, hoặc Lưu Thái Tuế / Lưu Thiên Mã đóng, chiếu, hợp về Tử Tức → có khả năng có thai, có con, hoặc có việc phải lo cho con. Gặp thêm Thái Tuế, Thiên Mã cố định thì càng chắc; nhiều sao lưu xấu (đủ cặp) thì càng phiền.' },
    { t: 'h3', x: 'Trai hay gái — theo sách xưa' },
    { t: 'table', head: ['Chính tinh ở cung Tử Tức', 'Xu hướng'], rows: [
      ['Nam đẩu tinh: Thiên Phủ, Thiên Tướng, Thiên Lương, Thất Sát, Thiên Đồng, Thái Dương, Thiên Cơ', 'Con trai nhiều hơn'],
      ['Bắc đẩu tinh: Thái Âm, Tham Lang, Cự Môn, Liêm Trinh, Vũ Khúc, Phá Quân', 'Con gái nhiều hơn'],
      ['Một Nam đẩu và một Bắc đẩu đồng cung, hoặc Tử Vi đứng một mình', 'Cung dương: nhiều trai hơn · cung âm: nhiều gái hơn'],
      ['Tử Vi đi cùng Nam đẩu / Bắc đẩu', 'Theo sao đi cùng: Nam đẩu nhiều trai, Bắc đẩu nhiều gái']
    ], cap: 'Xem hạn sinh con thì áp cùng cách cho cung tiểu hạn; gặp Tuần hoặc Triệt thì đảo ngược. Cung vô chính diệu thì mượn chính tinh cung chiếu. Cung Tử Tức cho là trai mà xem hạn lại ra gái (hoặc ngược lại) thì sách đoán là con khó nuôi. Tác giả chưa kiểm chứng nhiều phần này — trai hay gái đều là duyên.' },
    { t: 'h3', x: 'Dấu hiệu hiếm muộn' },
    { t: 'ul', items: [
      'Chính tinh hãm ở Tử Tức, nhất là Sát Phá Liêm Tham, Thiên Tướng, Thiên Đồng, Cự Môn hãm.',
      'Vũ Khúc (sao cô độc) ở Tử Tức: ít con; Vũ Khúc hãm thì khả năng hiếm muộn cao.',
      'Lộc Tồn ở Tử Tức: giảm số con.',
      'Đẩu Quân, Tử, Tuyệt, Suy, Song Hao: hiếm con (Song Hao là “hao con” — thai nhiều nuôi ít).',
      'Nhiều hung sát tinh hãm hội hợp (Không Kiếp, Kình Đà, Hỏa Linh): khó có con, hoặc phải mất vài lần mới nuôi được.'
    ] },
    { t: 'note', tone: 'heart', x: 'Sách xưa nói “sao này 5 con, sao kia 8 con” thì nay đã không còn đúng. Những trường hợp không nằm trong danh sách trên là **bình thường**. Có con hay không, trai hay gái đều là nghiệp duyên; nghĩ thoáng thì nhẹ lòng. Tác giả cũng cố ý không nêu dấu hiệu “con dị bào” — vì đoán sai dễ gieo nghi ngờ, làm tổn hại hạnh phúc gia đình.' },

    { t: 'h', x: 'Cung Tài Bạch và Điền Trạch: giàu nghèo', i: 'c_tai' },
    { t: 'compare', cols: [
      { t: 'Dấu hiệu giàu', i: 'c_tai', tone: 'jade', items: [
        'Tam phương tứ chính cung Tài có **Vũ Khúc, Thiên Phủ sáng** (bộ Tử Phủ Vũ Tướng sáng).',
        'Hoặc **Nhật Nguyệt sáng** hội về Tài, có Khôi Việt: giỏi kiếm tiền.',
        'Chính tinh sáng sủa hội về Tài: sung túc (khoảng 7–8/10).',
        'Hóa Lộc, Lộc Tồn: hay có lộc — chưa chắc đã giàu.',
        '**Giàu nhà đất**: cung Điền có Tử Phủ Vũ Tướng sáng, Thái Âm sáng, Thiên Lương sáng.'
      ] },
      { t: 'Dấu hiệu nghèo', i: 'alert', tone: 'red', items: [
        'Cung Tài có Sát Phá Tham hãm (trong tam phương tứ chính).',
        'Chính tinh hãm nói chung: từ trung bình trở xuống.',
        '**Không Kiếp** hội Tài: khó giữ tiền (bị lừa, mất, phải lo cho người khác). Không Kiếp đắc thì phát lúc đầu, rồi cũng mất — “lên càng cao té càng đau”.',
        'Cung Điền: Sát Phá Tham hãm; Không Kiếp hãm (giấy tờ, tranh chấp); Hỏa Linh (cháy nhà, nhà “có vong” theo quan niệm xưa).'
      ] }
    ] },
    { t: 'note', tone: 'tip', title: 'Tài đẹp mà Điền không đẹp?', x: 'Có nghĩa là có tiền, nhưng **đụng vào nhà đất thì không thuận**: mua không lời, trục trặc giấy tờ, tranh chấp… Ngược lại, Tài xấu mà Điền đẹp thì ít tiền mặt nhưng có nhà đất — không thể gọi là nghèo.' },
    { t: 'p', x: 'Cách làm chuẩn: **chấm điểm cung Tài** ([bài #](#/hoc/nhap-mon/cham-diem-la-so)), nhớ áp Tuần Triệt (Triệt ở tiền vận, Tuần ở hậu vận đưa chính tinh về Đắc). Điểm càng cao càng giàu có.' },
    { t: 'link', href: '#/cong-cu/cham-diem', i: 'calc', title: 'Chấm điểm cung Tài của bạn', x: 'Nhập các chính tinh trong tam phương tứ chính cung Tài.' }
  ],
  remember: ['Tử Tức: Nam đẩu nhiều trai, Bắc đẩu nhiều gái; Vũ Khúc, Lộc Tồn, Song Hao, chính tinh hãm, sát tinh hội → hiếm muộn.', 'Tài xem chung với Điền. Không Kiếp hội Tài = khó giữ tiền.']
}

export default lesson
