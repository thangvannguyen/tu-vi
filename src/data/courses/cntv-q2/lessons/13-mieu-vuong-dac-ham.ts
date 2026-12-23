import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'mieu-vuong-dac-ham',
  title: 'Miếu, vượng, đắc, bình, hãm', sub: 'Bảng độ sáng đầy đủ và tác dụng của Tuần Triệt', i: 'sun', min: 11,
  goals: ['Tra được độ sáng của 14 chính tinh ở 12 cung.', 'Biết phụ tinh nào có phân đắc hãm.', 'Hiểu đúng Tuần Triệt làm gì với độ sáng.'],
  blocks: [
    { t: 'lead', x: '“Mệnh tôi có Thiên Tướng thì tốt hay xấu?” Không trả lời được nếu chưa biết sao ấy **sáng hay tối**, có gặp Tuần Triệt không.' },
    { t: 'fig', d: 'brightScale', title: 'Năm mức sáng' },
    { t: 'h', x: 'Tra nhanh', i: 'search' },
    { t: 'fig', d: 'brightLookup', title: 'Chọn sao để xem 12 cung' },
    { t: 'h', x: 'Bảng 14 chính tinh theo cung', i: 'grid' },
    { t: 'table', head: ['Cung', 'Miếu', 'Vượng', 'Đắc', 'Bình', 'Hãm'], rows: [
      ['**Tý**', 'Phủ, Sát, Phá', 'Vũ, Tướng, Nguyệt, Đồng, Lương, Liêm, Cự', 'Cơ', 'Tử', 'Tham, Nhật'],
      ['**Sửu**', 'Vũ, Tham', 'Phá', 'Tử, Tướng, Cơ, Nguyệt, Lương, Sát, Liêm, Nhật', 'Phủ', 'Đồng, Cự'],
      ['**Dần**', 'Tử, Phủ, Tướng, Đồng, Sát', 'Vũ, Lương, Liêm, Cự, Nhật', 'Tham', '–', 'Cơ, Nguyệt, Phá'],
      ['**Mão**', 'Cơ, Cự', 'Lương, Nhật', 'Vũ, Đồng', 'Tử, Phủ', 'Tướng, Nguyệt, Sát, Phá, Liêm, Tham'],
      ['**Thìn**', 'Vũ, Cơ, Lương, Liêm', 'Tử, Phủ, Tướng, Tham, Nhật', 'Phá', '–', 'Nguyệt, Đồng, Sát, Cự'],
      ['**Tỵ**', 'Tử, Nhật', 'Cơ, Sát', 'Phủ, Tướng, Đồng', '–', 'Vũ, Nguyệt, Lương, Phá, Liêm, Tham, Cự'],
      ['**Ngọ**', 'Tử, Phủ, Lương, Sát, Phá, Nhật', 'Vũ, Tướng, Liêm, Cự', 'Cơ', '–', 'Nguyệt, Đồng, Tham'],
      ['**Mùi**', 'Vũ, Tham', 'Phá', 'Tử, Phủ, Tướng, Cơ, Nguyệt, Lương, Sát, Liêm, Nhật', '–', 'Đồng, Cự'],
      ['**Thân**', 'Tử, Phủ, Tướng, Đồng, Sát', 'Vũ, Cơ, Nguyệt, Lương, Liêm', 'Tham, Cự', '–', 'Phá, Nhật'],
      ['**Dậu**', 'Cơ, Nguyệt, Cự', '–', 'Vũ', 'Tử, Phủ', 'Tướng, Đồng, Lương, Sát, Phá, Liêm, Tham, Nhật'],
      ['**Tuất**', 'Vũ, Cơ, Nguyệt, Lương, Liêm', 'Tử, Phủ, Tướng, Tham', 'Phá', '–', 'Đồng, Sát, Cự, Nhật'],
      ['**Hợi**', 'Nguyệt', 'Sát', 'Phủ, Tướng, Đồng, Cự', 'Tử', 'Vũ, Cơ, Lương, Phá, Liêm, Tham, Nhật']
    ], cap: 'Vũ là Vũ Khúc. Các sách lệch nhau khá nhiều. Tác giả đối chiếu bảng này với 5–7 lá số và thấy khớp, nhưng không dám chắc là không sót.' },
    { t: 'cards', cols: 2, items: [
      { t: 'Mão, Dậu, Tỵ, Hợi', i: 'moon', tone: 'red', x: 'Phần lớn chính tinh **hãm** ở bốn cung này.' },
      { t: 'Sửu, Mùi', i: 'sun', tone: 'jade', x: 'Phần lớn chính tinh **đắc** ở hai cung này.' }
    ] },
    { t: 'h', x: 'Phụ tinh: chỉ có đắc và hãm', i: 'stars' },
    { t: 'p', x: 'Bảng ghi nơi **đắc**. Những sao có tên trong bảng mà nằm chỗ khác là hãm. Những sao không có tên thì không xét đắc hãm.' },
    { t: 'table', head: ['Cung', 'Phụ tinh đắc'], rows: [
      ['Tý', 'Hồng Loan, Thanh Long, Thiếu Âm'],
      ['Sửu', 'Kình Dương, Đà La, Hóa Kỵ, Hóa Quyền, Thanh Long'],
      ['Dần', 'Tang Môn, Bạch Hổ, Hồng Loan, Không, Kiếp, Hỏa, Linh, Thiếu Dương, Thiên Hình, Thiên Không'],
      ['Mão', 'Tang Môn, Bạch Hổ, Đào Hoa, Hồng Loan, Hỏa, Linh, Thiếu Dương, Thiên Hình, Thiên Riêu'],
      ['Thìn', 'Kình, Đà, Hồng Loan, Hóa Kỵ, Hóa Quyền, Hỏa, Linh, Thanh Long, Thiếu Dương'],
      ['Tỵ', 'Đà La, Hồng Loan, Không, Kiếp, Hỏa, Linh, Thiếu Dương, Thiên Không'],
      ['Ngọ', 'Hồng Loan, Hỏa, Linh, Thiếu Dương'],
      ['Mùi', 'Kình, Đà, Hóa Kỵ, Hóa Quyền, Thanh Long'],
      ['Thân', 'Tang Môn, Bạch Hổ, Không, Kiếp, Thiếu Âm, Thiên Hình, Thiên Không'],
      ['Dậu', 'Tang Môn, Bạch Hổ, Thiếu Âm, Thiên Hình, Thiên Riêu'],
      ['Tuất', 'Kình, Đà, Hóa Kỵ, Hóa Quyền, Thanh Long, Thiếu Âm'],
      ['Hợi', 'Đà La, Không, Kiếp, Thanh Long, Thiếu Âm, Thiên Không']
    ] },
    { t: 'h', x: 'Tuần Triệt không đảo sáng thành tối', i: 'door' },
    { t: 'fig', d: 'doors', title: 'Khép hờ và đóng chặt' },
    { t: 'compare', cols: [
      { t: 'Nhiều người tưởng', i: 'ban', tone: 'red', items: ['Miếu vượng gặp Tuần Triệt thành hãm', 'Hãm gặp Tuần Triệt thành miếu vượng'] },
      { t: 'Theo tác giả', i: 'check', tone: 'jade', items: ['Sao sáng bớt sáng: về đắc hoặc bình', 'Sao tối bớt tối: về bình', 'Tức là kéo mọi sao về **mức trung bình**'] }
    ] },
    { t: 'kv', items: [
      ['Triệt', 'Mạnh ở tiền vận, trước tuổi ba mươi mấy. Như cửa đóng chặt: tốt hay xấu đều không vào, không ra.'],
      ['Tuần', 'Mạnh ở hậu vận, sau tuổi ba mươi mấy. Như cửa khép hờ: tốt hay xấu đều vào ra từ từ.']
    ] }
  ],
  remember: ['Không biết đắc hãm thì chưa thể nói tốt xấu.', 'Mão Dậu Tỵ Hợi nhiều hãm, Sửu Mùi nhiều đắc.', 'Tuần Triệt kéo về trung bình.', 'Triệt lo tiền vận, Tuần lo hậu vận.']
}

export default lesson
