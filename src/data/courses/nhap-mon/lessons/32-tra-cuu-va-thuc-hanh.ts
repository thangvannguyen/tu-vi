import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tra-cuu-va-thuc-hanh',
  title: 'Tra cứu sao và tự thực hành', sub: 'Cách dùng Từ điển sao và mẫu luận giải một cung', i: 'dict', min: 7,
  goals: ['Biết dùng Từ điển sao của trang để tra ý nghĩa.', 'Có một mẫu cố định để tự luận một cung.', 'Biết cách ghi chép để rút kinh nghiệm.'],
  blocks: [
    { t: 'lead', x: 'Không ai nhớ hết ý nghĩa hơn một trăm sao — kể cả người xem lâu năm. Bí quyết là **biết tra đúng chỗ** và **có quy trình cố định**. Bài cuối của Phần III gom mọi thứ lại thành một “mẫu” để bạn tự luyện.' },
    { t: 'h', x: 'Từ điển sao', i: 'dict' },
    { t: 'p', x: 'Phần IV của sách là danh mục tính chất các sao. Trên trang này, phần đó nằm trọn trong **Từ điển sao**: mở một sao là có tính tình, công danh, bệnh lý, các bộ đi cùng, nghĩa ở từng cung và ở hạn. Có thể lọc theo nhóm (chính tinh, trung tinh, vòng sao…), theo tính chất (tốt / xấu / trung tính), theo ngũ hành, và tìm kiếm không cần gõ dấu.' },
    { t: 'link', href: '#/tra-cuu', i: 'dict', title: 'Mở Từ điển sao', x: '14 chính tinh kèm bảng độ sáng 12 cung, và gần 100 phụ tinh.' },
    { t: 'h', x: 'Mẫu luận một cung', i: 'pen' },
    { t: 'steps', items: [
      { t: 'Xác định 4 cung', x: 'Chính cung, cung xung chiếu, hai cung tam hợp (công cụ Tam phương tứ chính).' },
      { t: 'Liệt kê chính tinh và độ sáng', x: 'Ghi rõ sao nào ở cung nào; có Tuần/Triệt thì ghi chú giai đoạn tác dụng.' },
      { t: 'Chấm điểm chính tinh', x: 'Dùng bảng điểm và trọng số 100/80/60 → ra điểm cung.' },
      { t: 'Xem bộ sao và cách cục', x: 'Có đủ bộ nào không (Tử Phủ Vũ Tướng, Sát Phá Tham…)?' },
      { t: 'Xét trung tinh', x: 'Lục sát (đủ cặp?), Tứ Hóa, Lộc Mã, Khôi Việt, Tả Hữu… Có yếu tố cứu giải không?' },
      { t: 'Tra ý nghĩa và kết luận', x: 'Tra từng sao quan trọng trong Từ điển; viết kết luận 2–3 câu, kèm điểm.' }
    ] },
    { t: 'example', i: 'bulb', title: 'Ghi chép để tiến bộ', items: [
      'Bắt đầu với lá số của chính mình và người thân — những người bạn biết rõ.',
      'Ghi lại dự đoán, rồi đối chiếu với thực tế: đúng thì vì sao, sai thì vì sao.',
      'Đừng kết luận chỉ từ một sao; luôn nhìn chính tinh trước, phụ tinh sau.'
    ] },
    { t: 'note', tone: 'info', title: 'Xem làm mẫu trước', x: 'Phần V luận trọn một lá số thật, từ bước 1 đến bước 14: [bài #](#/hoc/nhap-mon/luan-mau-12-cung).' }
  ],
  remember: ['Không cần thuộc hết sao — cần biết tra đúng chỗ.', 'Mẫu 6 bước: 4 cung → chính tinh → điểm → cách cục → trung tinh → tra và kết luận.', 'Luyện với lá số người quen và ghi chép đúng/sai.']
}

export default lesson
