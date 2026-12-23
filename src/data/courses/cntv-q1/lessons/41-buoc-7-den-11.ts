import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'buoc-7-den-11',
  title: 'Bước 7 đến 11: đọc 12 cung', sub: 'Phần quan trọng nhất của việc luận', i: 'grid', min: 6,
  goals: ['Có một trình tự cố định để đọc bất kỳ cung nào.', 'Biết trọng số của cung chiếu và từng nhóm sao.', 'Biết lục sát dồn vào cung nào thì gây gì.'],
  blocks: [
    { t: 'lead', x: 'Đừng vội đọc từng sao. Nhìn rừng trước rồi mới nhìn cây: **chính tinh cả 12 cung trước, phụ tinh sau**.' },
    { t: 'h', x: 'Bước 7: Nhìn toàn cảnh', i: 'eye' },
    { t: 'p', x: 'Lướt chính tinh trên 12 cung cùng độ sáng, và xem Tuần Triệt đóng ở đâu.' },
    { t: 'table', head: ['Đa số chính tinh', 'Lá số'], rows: [['Miếu vượng, không gặp Tuần Triệt', 'Khá tốt'], ['Chỉ đắc hoặc hãm', 'Từ kém đến trung bình'], ['Hãm, không có Tuần Triệt nâng lên bình hòa', 'Phải phân biệt phúc tinh với hung tinh']] },
    { t: 'h3', x: 'Khi sao bị hãm' },
    { t: 'table', head: ['Nhóm', 'Sao', 'Hãm thì'], rows: [['Phúc tinh', 'Thiên Lương, Thiên Đồng, Thiên Cơ, Thái Âm, Thái Dương', 'Mất tốt, không đến nỗi hung'], ['Hung sát tinh', 'Thất Sát, Phá Quân, Liêm Trinh, Tham Lang', 'Xấu đến rất xấu nếu không có gì cứu giải'], ['Nhóm giữa', 'Vũ Khúc, Thiên Tướng, Cự Môn', 'Đáng ngại, nhất là Cự Môn'], ['Không có hãm', 'Tử Vi, Thiên Phủ', 'Chỉ đắc hay bình hòa thì coi như mất tốt, không hung']] },
    { t: 'p', x: 'Cứu giải gồm Tuần, Triệt, các chính tinh và phụ tinh chính trực, và phúc đủ mạnh.' },
    { t: 'example', i: 'quote', title: '“Tôi Sát Phá Tham hãm mà đâu có xấu tính”', x: 'Một bạn thắc mắc như vậy. Xem lá số thì ra có sao đắc, còn các sao hãm thì gặp Tuần, Triệt. Cách cục thành trung bình, không phải hãm.' },
    { t: 'h', x: 'Bước 8: Đọc kỹ từng cung', i: 'target' },
    { t: 'p', x: 'Theo thứ tự: **Mệnh, Thân, Phúc, Tài, Điền, Quan, Di, Ách, Nô, Phối**. Cung nào cũng phải nhìn đủ [[tam phương tứ chính]].' },
    { t: 'fig', d: 'bars', o: { rows: [['Chính cung', 10, 'gold', '10'], ['Xung chiếu', 8, 'red', '8'], ['Tam hợp', 6, 'jade', '6'], ['Nhị hợp', 4, 'blue', '4']], max: 10 }, title: 'Sức ảnh hưởng của các cung liên quan', cap: 'Hai cung giáp thì mạnh hay yếu tùy sao.' },
    { t: 'fig', d: 'bars', o: { rows: [['14 chính tinh', 70, 'gold', '70%'], ['Phụ tinh lớn', 20, 'jade', '20%'], ['Phụ tinh nhỏ', 10, 'blue', '10%']], max: 70 }, title: 'Trọng số các nhóm sao' },
    { t: 'p', x: '**Phụ tinh lớn** có khoảng 20 sao: Lục sát tinh, Tứ Hóa, Thiên Không, Tả Hữu, Xương Khúc, Khôi Việt, Thiên Mã, Thiên Hình, Tứ Đức. Khoảng 80 sao còn lại là phụ tinh nhỏ.' },
    { t: 'h3', x: 'Khuôn để đọc một cung' },
    { t: 'steps', items: [{ t: 'Chính tinh', x: 'Sao gì, sáng hay hãm, có đủ bộ, đủ cách cục không? Trống thì mượn cung xung chiếu.' }, { t: 'Tuần, Triệt', x: 'Có đóng ngay cung này không? Sao sáng thì giảm tốt, sao hãm thì giảm xấu. Có cả hai thì tính gộp.' }, { t: 'Liệt kê sao ở 4 cung', x: 'Chia chính tinh, phụ tinh lớn, phụ tinh nhỏ. Để ý sao nào kết thành bộ, rồi tra ý nghĩa.' }, { t: 'Tìm sao giải', x: 'Thấy vài phụ tinh xấu thì đừng vội lo, chúng chỉ góp vài phần trăm. Tìm yếu tố tốt có trọng số lớn hơn.' }, { t: 'Cho điểm và nói thành lời', x: 'Một con số trên 10, một câu về phần tốt, một câu về phần cần giữ.' }] },
    { t: 'note', tone: 'info', title: 'Tuần, Triệt', x: 'Chỉ tác dụng lên **hai cung mà nó đóng**, không chiếu hay tam hợp sang cung khác. Thiên Tướng tối kỵ Triệt, như tướng bị chém đầu. Thiên Phủ gặp Triệt là kho đóng cửa, gặp Tuần là kho rỗng.' },
    { t: 'link', href: '#/cong-cu/cham-diem', title: 'Thử chấm điểm một cung', x: 'Nhập chính tinh và độ sáng, công cụ tự nhân trọng số.', i: 'calc' },
    { t: 'h', x: 'Bước 9: Lục sát dồn về đâu?', i: 'alert' },
    { t: 'table', head: ['Cặp', 'Mức phá', 'Cứu giải'], rows: [['**Không Kiếp**', 'Nặng nhất. Đắc thì đưa lên rồi quăng xuống, hãm thì dìm ngay từ đầu', 'Tuần, Triệt, Mệnh có Phá Quân sáng'], ['**Kình Đà**', 'Nặng nhì. Đắc thì không đến nỗi, hãm thì gây họa', 'Tuần, Triệt, Mệnh có Thất Sát sáng'], ['**Hỏa Linh**', 'Nhẹ nhất', 'Tuần, Triệt, Mệnh có Tham Lang sáng']] },
    { t: 'p', x: 'Phải **đủ cặp** mới tác oai mạnh, đi lẻ thì không đáng ngại lắm. Cặp nào hội vào cung nào thì gây họa cho cung đó.' },
    { t: 'table', head: ['Cung', 'Lục sát hội vào thì'], rows: [['Mệnh', 'Đời nhiều thử thách, gian nan'], ['Thân', 'Khó khăn sau 3x tuổi'], ['Tài', 'Nghèo, hao tốn, mất tiền, không giữ được'], ['Quan', 'Công danh trở ngại'], ['Phúc', 'Kém phúc, họ hàng không tốt'], ['Ách', 'Bệnh nặng, nan y'], ['Phối', 'Khả năng chia ly rất cao'], ['Tử', 'Khó có con, phải xa con, con bệnh, khó nuôi, khó dạy']] },
    { t: 'note', tone: 'warn', title: 'Chưa phải kết luận', x: 'Còn phải xét chính tinh và các yếu tố cứu giải của cung đó.' },
    { t: 'h', x: 'Bước 10: Tứ Hóa ở đâu?', i: 'cycle' },
    { t: 'kv', items: [['Hóa Lộc', 'Lộc tự mình làm ra. Đồng cung Lộc Tồn thì giảm so với một ở Mệnh, Tài, Quan và một chiếu, hợp.'], ['Hóa Quyền', 'Quyền lực, cả cứng lẫn mềm.'], ['Hóa Khoa', 'Học hành, tri thức. Đồng cung Thiên Không thì hóa giải Thiên Không.'], ['Hóa Kỵ', 'Xem có ở chỗ nên ở không, đắc hay hãm, gây phiền cho cung nào. Nên ở Sửu, Mùi có Tuần, có Nhật Nguyệt đồng cung.']] },
    { t: 'p', x: 'Ba Hóa tốt hội về Mệnh, Tài, Quan thì mình được dùng.' },
    { t: 'h', x: 'Bước 11: Tử, Bào, Phụ', i: 'c_tu' },
    { t: 'p', x: 'Ba cung còn lại, đọc theo đúng khuôn của bước 8.' }
  ],
  remember: ['Nhìn toàn cảnh chính tinh trước.', 'Chính cung 10, chiếu 8, tam hợp 6, nhị hợp 4.', 'Chính tinh 70%, phụ tinh lớn 20%, nhỏ 10%.', 'Phúc tinh hãm chỉ mất tốt, sát tinh hãm mới xấu.']
}

export default lesson
