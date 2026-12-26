import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'nguyen-tac-14-buoc',
  title: 'Nguyên tắc và 14 bước luận giải một lá số', sub: 'Quy trình từ kiểm tra lá số đến Tri – Thuận – Chế mệnh', i: 'steps', min: 16,
  goals: ['Biết thế nào là cung đẹp, cung trung bình, cung xấu.', 'Nắm quy trình 14 bước luận giải một lá số.'],
  blocks: [
    { t: 'lead', x: 'Đây là **xương sống** của cả khóa học: một quy trình có thứ tự để đọc bất kỳ lá số nào. Bạn chưa cần nhớ hết ngay — hãy dùng bài này như một **danh sách kiểm tra** mỗi lần xem lá số.' },
    { t: 'h', x: 'Cung đẹp, cung trung bình, cung xấu', i: 'scale' },
    { t: 'ul', items: [
      'Xem một cung là xem **4 cung** (tam phương tứ chính) với trọng số: chính cung 100%, xung chiếu 80%, tam hợp 60%.',
      '**Cung đẹp**: phần lớn chính tinh trong 4 cung đó Miếu, Vượng. Càng nhiều sao sáng càng đẹp.',
      '**Cung xấu**: nhiều chính tinh hãm, nhất là Sát Phá Tham hãm, rồi đến Thiên Tướng hãm (gặp Triệt càng xấu).',
      'Sau chính tinh mới xét đến trung tinh (Lục sát, Tứ Hóa…) để cộng trừ thêm.'
    ] },

    { t: 'h', x: 'Mệnh vô chính diệu (VCD)', i: 'c_menh' },
    { t: 'p', x: '[[Vô chính diệu]] là cung không có chính tinh. Cung Mệnh như vậy không mặc nhiên là xấu: có 8 trường hợp từ rất tốt đến rất xấu, không thuộc trường hợp nào thì mượn chính tinh của cung chiếu.' },
    { t: 'link', href: '#/hoc/nhap-mon/menh-vo-chinh-dieu', i: 'c_menh', title: 'Mệnh vô chính diệu', x: '8 trường hợp và người Mệnh vô chính diệu hợp làm gì. Lá số không rơi vào cảnh này thì đọc sau cũng được.' },

    { t: 'h', x: '14 bước luận giải', i: 'steps' },
    { t: 'steps', items: [
      { t: 'Kiểm tra lá số đúng hay sai', x: 'Đừng vội luận. Đối chiếu tính cách (ví dụ Sát Phá Tham không thể yếu đuối; Cự Môn ở Mệnh thì phải hay nói), Thân cư, các cung Phụ, Phối, Tử, Bào, bệnh ở Tật Ách, các đại vận đã qua. **Đúng từ 6/10 trở lên** mới luận tương lai; dưới đó thì thử canh giờ liền kề hoặc từ chối xem. Xem kỹ: [bài #](#/hoc/nhap-mon/kiem-tra-la-so).' },
      { t: 'Âm Dương thuận nghịch lý, ngũ hành năm – tháng – ngày – giờ', x: 'Âm dương của giờ, ngày, tháng, năm, cung Mệnh giống nhau là tốt; hành năm sinh tháng, tháng sinh ngày, ngày sinh giờ là tốt. Người không chuyên **có thể bỏ qua** bước này. Bước 2 đến 6 có ở [bài #](#/hoc/nhap-mon/buoc-2-6-ban-menh).' },
      { t: 'Cục và Mệnh', x: 'Cục là thiên hạ, Mệnh là ta. Cục sinh Mệnh tốt nhất, Cục khắc Mệnh xấu nhất ([bài #](#/hoc/nhap-mon/doc-hieu-la-so)). Số Cục cũng cho biết mốc tiền vận / hậu vận (3x tuổi).' },
      { t: 'Mệnh thuộc Tứ địa nào', x: 'Tứ Sinh (Dần Thân Tỵ Hợi): lao nhọc, hay thay đổi, phải động mới phát. Tứ Bại (Tý Ngọ Mão Dậu): đa đoan, thích giao du, tình cảm phức tạp. Tứ Mộ (Thìn Tuất Sửu Mùi): bảo thủ, trung thành, cam phận, dễ tha hương. **Chỉ để tham khảo.**' },
      { t: 'Mệnh và vòng Thái Tuế', x: 'Mệnh có sao nào của vòng Thái Tuế để đoán tính khí ([bài #](#/hoc/nhap-mon/ba-vong-sao)).' },
      { t: 'Mệnh và vòng Trường Sinh', x: 'Mệnh thuộc tam hợp Sinh Vượng Mộ, Dục Suy Tuyệt, Đới Bệnh Thai hay Quan Tử Dưỡng ([bài #](#/hoc/nhap-mon/ba-vong-sao)).' },
      { t: 'Tổng quan chính tinh 12 cung', x: 'Lướt cả lá số, chỉ nhìn chính tinh và độ sáng, kèm vị trí Tuần Triệt. Đa số Miếu Vượng → lá số khá tốt; đa số Đắc, Hãm → từ trung bình đến kém. Nhớ phân biệt phúc tinh hãm (chỉ mất tốt) với hung tinh hãm (xấu). Bước 7 đến 11 có ở [bài #](#/hoc/nhap-mon/buoc-7-11-xem-cung).' },
      { t: 'Các cung quan trọng', x: 'Lần lượt Mệnh, Thân, Phúc, Tài, Điền, Quan, Di, Ách, Nô, Phối: xem chính tinh có đủ bộ không, độ sáng, Tuần Triệt; rồi đến trung tinh. Thiên Tướng kỵ Triệt; Thiên Phủ kỵ cả Tuần lẫn Triệt.' },
      { t: 'Lục sát tinh', x: 'Tìm xem các cặp Không Kiếp, Kình Đà, Hỏa Linh hội đủ cặp vào cung nào, đắc hay hãm, có cứu giải không.' },
      { t: 'Tứ Hóa', x: 'Hóa Kỵ có ở chỗ “nên ở” không (Sửu/Mùi có Nhật Nguyệt đồng cung kèm Tuần; hoặc đi với Thái Âm hãm). Hóa Lộc đồng cung Lộc Tồn lại giảm lộc; đẹp nhất là hai sao Lộc ở hai cung khác nhau cùng hội về Mệnh, Tài, Quan.' },
      { t: 'Các cung còn lại', x: 'Tử Tức, Huynh Đệ, Phụ Mẫu — cách xem như bước 8.' },
      { t: 'Đại hạn 10 năm', x: 'Chấm Thiên Thời – Địa Lợi – Nhân Hòa ([bài #](#/hoc/nhap-mon/dai-van-10-nam)).' },
      { t: 'Tiểu hạn 1 năm', x: 'Cung tiểu hạn, lưu niên đại hạn, sao lưu ([bài #](#/hoc/nhap-mon/tieu-van-sao-luu)).' },
      { t: 'Tri mệnh – Thuận mệnh – Chế mệnh', x: 'Biết để không quá kỳ vọng mà cũng không tuyệt vọng; thuận theo vận để làm đúng lúc; và cải thiện bằng phần Nhân định (khoảng 50%). Cốt lõi là Nhân – Quả, tức phúc đức. Phần VI sẽ đi sâu.' }
    ] },
    { t: 'fig', d: 'triThuanChe', title: 'Bước 14: đích đến của việc xem Tử Vi' },
    { t: 'example', i: 'shield', title: 'Vì sao không đoán quá chi tiết?', x: 'Ví dụ thấy năm đó, tháng đó dễ có tai ách, tác giả không đoán cụ thể chuyện gì sẽ xảy ra, mà khuyên: để ý cơ thể, thấy lạ thì đi khám, chủ động giữ sức khỏe, tích phúc, đeo thạch anh tím cho bình an. Làm vậy thì luôn có lợi. Phúc dày thì tai ách có đến cũng trước xấu sau tốt, nhẹ đi rất nhiều.' },
    { t: 'note', tone: 'tip', title: 'Học theo kiểu “làm tới đâu hiểu tới đó”', x: 'Lần đầu đọc, bạn sẽ thấy nhiều thứ chưa rõ. Điều đó bình thường. Hãy thử áp 14 bước vào lá số của chính mình, ghi lại điều đúng – sai, và quay lại bài này sau khi học hết Phần III.' }
  ],
  remember: ['Xem một cung = 4 cung: 100% – 80% – 60% – 60%.', 'Bước 1 luôn là kiểm tra lá số: đúng từ 6/10 trở lên mới luận tương lai.', 'Thứ tự: nền tảng (Cục, Mệnh, vòng sao) → chính tinh → cung quan trọng → Lục sát → Tứ Hóa → hạn → Tri Thuận Chế.']
}

export default lesson
