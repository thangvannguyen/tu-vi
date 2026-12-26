import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'quan-he-14-sao',
  title: 'Các cặp sao luôn gặp nhau', sub: 'Nhị hợp, tam hợp, lục hại và năm trục', i: 'grid', min: 12,
  goals: ['Thấy một sao thì đoán được sao ở cung liên quan.', 'Biết cách nào của Cự Môn tốt, cách nào xấu.', 'Dùng các trục để kiểm lá số an sai.'],
  blocks: [
    { t: 'lead', x: '14 chính tinh xếp theo khuôn cố định. Biết chỗ một sao là biết phần lớn những sao quanh nó.' },
    { t: 'fig', d: 'relation', title: 'Các quan hệ giữa cung với cung' },
    { t: 'h', x: 'Nhị hợp: hai sao bù cho nhau', i: 'users' },
    { t: 'p', x: 'Hai cung [[nhị hợp]] luôn **tương sinh** theo hành của tam hợp mỗi bên. Ví dụ Tý thuộc tam hợp Thủy, Sửu thuộc tam hợp Kim, Kim sinh Thủy, vậy cung Sửu sinh cho cung Tý. Các chính tinh nhị hợp nhau cũng tương sinh, và tính cách thì bù trừ.' },
    { t: 'table', head: ['Cặp', 'Hành', 'Bù cho nhau thế nào'], rows: [
      ['Phá Quân – Thiên Cơ', 'Thủy sinh Mộc', 'Một bên làm nhiều nghĩ ít, cứng. Một bên nghĩ nhiều, mềm, linh động.'],
      ['Liêm Trinh – Thiên Lương', 'Hỏa sinh Thổ', 'Liêm cứng, dễ sa ngã vì lợi dục, cần phúc tinh Lương để cân lại.'],
      ['Tham Lang – Thiên Đồng', 'Thủy sinh Mộc', 'Một bên là chữ Tham, một bên là chữ Phúc. Tham quá thì mất phúc.'],
      ['Thái Âm – Vũ Khúc', 'Kim sinh Thủy', 'Vũ cứng, cô độc. Nguyệt mềm mỏng, chan hòa.'],
      ['Thái Dương – Thiên Phủ', 'Hỏa sinh Thổ', 'Nhật cứng, thẳng quá. Phủ mềm hơn.']
    ] },
    { t: 'h', x: 'Tam hợp: những bộ đi cùng nhau', i: 'cycle' },
    { t: 'cards', cols: 2, items: [
      { t: 'Sát → Phá → Tham', i: 'refresh', tone: 'red', x: 'Đi **thuận** chiều. Kim sinh Thủy, Thủy sinh Mộc.' },
      { t: 'Liêm → Tử → Vũ', i: 'refresh', tone: 'gold', x: 'Đi **nghịch** chiều. Hỏa sinh Thổ, Thổ sinh Kim.' },
      { t: 'Nguyệt, Nhật, Lương', i: 'sun', tone: 'blue', x: 'Luôn tam hợp. Hai trường hợp đồng cung: Nhật Lương ở Mão Dậu, Nhật Nguyệt ở Sửu Mùi.' },
      { t: 'Cự, Đồng, Cơ', i: 'moon', tone: 'jade', x: 'Luôn tam hợp. Hai trường hợp đồng cung: Đồng Cự ở Sửu Mùi, Cự Cơ ở Mão Dậu.' }
    ] },
    { t: 'h', x: 'Lục hại: những người không ưa nhau', i: 'alert' },
    { t: 'p', x: 'Hai cung lục hại đối xứng nhau qua đường nằm ngang đi giữa lá số.' },
    { t: 'kv', items: [
      ['Cự Môn – Tử Vi', 'Kẻ bất mãn với trung ương thì về địa phương tìm đường tiến. Cự không bao giờ gặp Thái Âm, nên rất cần Thái Dương giúp.'],
      ['Thất Sát – Thái Dương', 'Sát bất mãn với Thái Dương nên sang đầu quân cho Phá Quân.'],
      ['Thiên Cơ – Thiên Tướng', 'Cơ có tư tưởng lạ, đồng lý với Phá Quân, bị Tướng chặn không vào được trung ương nên về địa phương. Vì vậy Cơ cần người đồng tài dẫn dắt (cách **Cơ Lương**) hoặc người cùng cảnh (cách **Cự Cơ**) mới có chỗ phát huy.']
    ] },
    { t: 'h', x: 'Cự Môn ở từng vị trí', i: 'mouth' },
    { t: 'table', head: ['Vị trí', 'Đánh giá', 'Vì sao'], rows: [
      ['Cự Nhật ở Dần Thân', '**Tốt**, không ám', 'Có Thái Dương cùng cung soi sáng.'],
      ['Cự Cơ ở Mão Dậu', '**Tốt**, không ám', 'Lúc ấy Nhật Nguyệt đồng cung, chính quyền địa phương yếu, là cơ hội cho Cự.'],
      ['Tý Ngọ', 'Ngọc trong đá', 'Lúc ấy Tử Phá ở Sửu Mùi, trung ương đang tranh tối tranh sáng. Muốn ngọc lộ ra phải có yếu tố đột phá như Tuần Triệt, Đại Tiểu Hao.'],
      ['Hợi', 'Khá', 'Thái Dương ở Tỵ, miếu, chiếu sang.'],
      ['Tỵ', 'Hơi xấu', 'Thái Dương ở Hợi bị hãm. Vẫn đỡ hơn ở Tứ Mộ.'],
      ['Đồng Cự ở Sửu Mùi', '**Xấu**', 'Lúc ấy Nhật Lương đắc cách, địa phương vững, kẻ chống đối không có cơ hội.'],
      ['Thìn Tuất', '**Xấu**', 'Cung Mộ cản mọi khuynh hướng đột phá.']
    ] },
    { t: 'h', x: 'Năm trục an sao', i: 'compass' },
    { t: 'p', x: 'Các cặp dưới đây đối xứng nhau qua trục, và khi nằm ngay trên trục thì **đồng cung**.' },
    { t: 'table', head: ['Trục', 'Các cặp'], rows: [
      ['Tý – Ngọ', 'Liêm Tướng, Đồng Nguyệt, Vũ Phủ'],
      ['Sửu – Mùi', 'Nhật Nguyệt, Vũ Tham, Tử Phá, Đồng Cự, Liêm Sát'],
      ['Dần – Thân', 'Tử Phủ, Vũ Tướng, Cự Nhật, Đồng Lương'],
      ['Mão – Dậu', 'Cơ Cự, Nhật Lương, Liêm Phá, Vũ Sát, Tử Tham'],
      ['Thìn – Tuất', 'Cơ Lương, Liêm Phủ, Tử Tướng']
    ], cap: 'Sách nêu năm trục này. Theo cách an sao còn có Cơ Nguyệt ở Dần Thân, và Tử Sát, Liêm Tham, Vũ Phá ở Tỵ Hợi.' },
    { t: 'note', tone: 'tip', title: 'Dùng để soát lỗi', x: 'Thấy một cặp đồng cung sai trục, ví dụ Tử Phủ ở Mão, là lá số an sai.' }
  ],
  remember: ['Nhị hợp thì tương sinh và bù trừ.', 'Sát Phá Tham thuận, Liêm Tử Vũ nghịch.', 'Cự Nhật Dần Thân, Cự Cơ Mão Dậu là tốt.', 'Đồng cung sai trục là an sai.']
}

export default lesson
