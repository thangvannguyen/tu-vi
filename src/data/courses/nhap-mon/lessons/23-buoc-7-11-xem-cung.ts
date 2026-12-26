import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'buoc-7-11-xem-cung',
  title: 'Bước 7 đến 11: Xem 12 cung', sub: 'Chính tinh trước, trung tinh sau, rồi Lục sát và Tứ Hóa', i: 'target', min: 13,
  goals: ['Lướt cả lá số để biết khung tốt xấu.', 'Xem một cung theo đúng thứ tự.', 'Tìm được Lục sát và Tứ Hóa tác động vào cung nào.'],
  blocks: [
    { t: 'lead', x: 'Lỗi hay gặp nhất của người mới là lao vào phụ tinh mà quên chính tinh, hoặc không để ý sao sáng hay tối. Năm bước này giữ cho bạn nhìn **đại cục trước, chi tiết sau**.' },
    { t: 'h', x: 'Bước 7: Lướt chính tinh cả 12 cung', i: 'grid' },
    { t: 'p', x: 'Chỉ nhìn chính tinh, độ sáng, và chỗ Tuần, Triệt đóng (vì Tuần Triệt làm đổi độ sáng).' },
    { t: 'table', head: ['Thấy gì', 'Lá số'], rows: [
      ['Đa số miếu, vượng, không phạm Tuần Triệt', 'Khá tốt'],
      ['Đa số chỉ đắc hay hãm', 'Từ trung bình đến tệ'],
      ['Hãm mà không có Tuần Triệt nâng lên', 'Phải phân biệt hung tinh (xấu) và phúc tinh (chỉ mất tốt)']
    ] },
    { t: 'p', x: 'Sát Phá Liêm Tham hãm vẫn có thể được cứu bởi Tuần, Triệt, các sao chính trực, hoặc phúc đủ mạnh. Không có gì cứu thì từ xấu đến rất xấu.' },
    { t: 'h', x: 'Bước 8: Các cung mạnh', i: 'c_menh' },
    { t: 'p', x: 'Xem lần lượt **Mệnh, Thân, Phúc, Tài, Điền, Quan, Di, Ách, Nô, Phối**. Với mỗi cung:' },
    { t: 'steps', items: [
      { t: 'Liệt kê sao ở 4 cung', x: 'Chính cung 100%, chiếu 80%, tam hợp 60%.' },
      { t: 'Chính tinh', x: 'Có đủ bộ, đủ cách cục không? Sáng hay hãm?' },
      { t: 'Tuần, Triệt', x: 'Bớt tốt, bớt xấu cho đúng hai cung nó đóng, không chiếu hay hợp sang cung khác. Có cả hai thì gộp lại.' },
      { t: 'Trung tinh', x: 'Để ý sao nào đi thành bộ, rồi tra nghĩa ở [Từ điển sao](#/tra-cuu).' },
      { t: 'Phụ tinh nhỏ', x: 'Một hai sao xấu chỉ chiếm vài phần trăm. Đừng vội lo, hãy tìm yếu tố tốt có trọng số lớn hơn.' }
    ] },
    { t: 'note', tone: 'warn', title: 'Hai sao cần soi kỹ', items: ['**Thiên Tướng gặp Triệt**: như tướng bị chặt đầu.', '**Thiên Phủ gặp Triệt** thì kho đóng kín, **gặp Tuần** thì kho rỗng.'] },
    { t: 'h', x: 'Bước 9: Tìm Lục sát tinh', i: 'alert' },
    { t: 'p', x: 'Tìm từng cặp Không Kiếp, Kình Đà, Linh Hỏa xem **đủ cặp** hội vào cung nào, đắc hay hãm, có gì cứu giải. Cặp nào hội về cung nào thì gây họa cho cung ấy:' },
    { t: 'fig', d: 'cungGrid', o: { text: [
      'Bổn mạng nhiều thử thách, trắc trở, gian nan. Ở **Thân** thì khó khăn từ 3x tuổi trở đi.',
      'Cha mẹ gặp trắc trở, khó nhờ. Xem thêm nghĩa từng sao.',
      'Kém phúc, họ hàng xấu.',
      'Nhà đất, cơ nghiệp trắc trở. Xem thêm nghĩa từng sao.',
      'Công danh nhiều trở ngại, thử thách.',
      'Khổ, thiệt vì người. Xem thêm nghĩa từng sao.',
      'Ra ngoài gặp trở ngại. Xem thêm nghĩa từng sao.',
      'Khả năng cao có bệnh nặng, nan y.',
      'Nghèo, hao tổn, mất tiền, không giữ được tiền.',
      'Khó có con hoặc phải bỏ con; con bệnh, khó nuôi, khó dạy, con hư.',
      'Khả năng chia ly rất cao.',
      'Anh em trắc trở, khó nhờ. Xem thêm nghĩa từng sao.'
    ] }, title: 'Lục sát đủ cặp hội về cung nào thì sao?', cap: 'Sách nêu rõ cho Mệnh, Thân, Phúc, Quan, Tật, Tài, Tử, Phối; các cung còn lại suy theo nghĩa của cung.', wide: true },
    { t: 'example', i: 'pen', title: 'Tìm trên lá số mẫu', items: [
      '**Địa Không hãm ở Ngọ, Địa Kiếp hãm ở Thìn.** Cung Tý (Tử Tức) được Ngọ chiếu, Thìn tam hợp. Cung Tuất (Tật Ách) được Thìn chiếu, Ngọ tam hợp. Hai cung này đủ cặp nên có trở ngại lớn: con cái có thể bỏ, mất hay khó nuôi; bệnh có thể nguy hiểm, nan y.',
      '**Kình Dương cũng ở Ngọ, Đà La cũng ở Thìn** (Kình Đà luôn cách nhau một cung, ở giữa là Lộc Tồn), nên cũng đánh vào đúng hai cung ấy.',
      'Đó mới là phần xấu. Còn phải tìm chính tinh tốt và yếu tố cứu giải rồi mới kết luận.'
    ] },
    { t: 'fig', d: 'anSao', o: { year: 2008, month: 7, day: 8, gio: 5, sex: 'nam', fixed: true, sel: 10 }, title: 'Lá số mẫu, đang mở cung Tật Ách', wide: true },
    { t: 'h', x: 'Bước 10: Tứ Hóa', i: 'sparkle' },
    { t: 'table', head: ['Hóa', 'Xem gì'], rows: [
      ['**Hóa Kỵ**', 'Nhìn chung xấu. Chỉ “nên ở” hai chỗ: Sửu hoặc Mùi có Nhật Nguyệt đồng cung và có Tuần; hoặc đi với Thái Âm hãm, làm Thái Âm sáng ra chút.'],
      ['**Hóa Quyền**', 'Quyền lực, cả cứng lẫn mềm.'],
      ['**Hóa Khoa**', 'Học hành, tri thức. Hóa giải tai ách, và hóa giải Thiên Không nếu đồng cung.'],
      ['**Hóa Lộc**', 'Lộc do ta làm ra. Đồng cung Lộc Tồn thì **giảm** lộc. Đẹp nhất là một sao Lộc ở Mệnh, Tài hoặc Quan, sao Lộc kia chiếu hay hợp về.']
    ] },
    { t: 'h', x: 'Bước 11: Tử Tức, Huynh Đệ, Phụ Mẫu', i: 'c_bao' },
    { t: 'p', x: 'Cách xem y như bước 8. Riêng cung Tử Tức có [bài riêng](#/hoc/nhap-mon/con-cai-nghe-nghiep-tien-bac).' },
    { t: 'link', href: '#/hoc/nhap-mon/cham-diem-la-so', i: 'calc', title: 'Quy tất cả ra điểm', x: 'Bài chấm điểm chỉ cách cộng chính tinh, trung tinh thành điểm của một cung.' }
  ],
  remember: ['Chính tinh và độ sáng trước, trung tinh sau, phụ tinh nhỏ cuối cùng.', 'Tuần Triệt chỉ tác động đúng hai cung nó đóng.', 'Lục sát đủ cặp hội về cung nào thì gây họa cho cung đó; luôn tìm cứu giải trước khi kết luận.', 'Hóa Lộc và Lộc Tồn đẹp nhất khi khác cung mà cùng hội về một cung.']
}

export default lesson
