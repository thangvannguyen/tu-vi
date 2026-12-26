import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'luan-mau-12-cung',
  title: 'Luận mẫu một lá số: bước 1 đến 11', sub: 'Từ kiểm tra lá số đến chấm điểm 12 cung', i: 'pen', min: 18,
  goals: ['Đi trọn các bước trên một lá số thật.', 'Tự chấm được điểm chính tinh cả 12 cung.', 'Biết trộn điểm chính tinh và phụ tinh.'],
  blocks: [
    { t: 'lead', x: 'Đây là lá số sách dùng làm mẫu: nữ, tuổi Ất Sửu, mùng 4 tháng 7 âm lịch, giờ Dần. Bạn nên mở lá số bên dưới, bấm vào từng cung và làm theo.' },
    { t: 'fig', d: 'anSao', o: { year: 1985, month: 7, day: 4, gio: 2, sex: 'nu', fixed: true, sel: 6 }, title: 'Lá số luận mẫu', wide: true },
    { t: 'h', x: 'Bước 1: Lá số có đúng không?', i: 'checkc' },
    { t: 'table', head: ['Thấy trên lá số', 'Đoán', 'Thực tế'], rows: [
      ['Âm Dương sáng hội về Mệnh', 'Rất thông minh', 'Đúng'],
      ['Đào Hoa ở Mệnh, Hồng Loan hội về', 'Đẹp', 'Đúng'],
      ['Đào Hoa', 'Hay nói dối dù không có lý do', 'Đúng'],
      ['Cự Môn, Lưu Hà hội về Mệnh', 'Ăn nói giỏi', 'Đúng'],
      ['Mệnh và Phụ Mẫu bị Triệt, Thiên Không ở Tài tam hợp Mệnh', 'Có duyên tu hành', 'Đi tu từ nhỏ'],
      ['Thân cư Quan', 'Hay lam hay làm', 'Đúng']
    ] },
    { t: 'p', x: 'Khớp nhiều, nên được luận tiếp.' },
    { t: 'h', x: 'Bước 2 đến 6: Bổn mạng', i: 'user' },
    { t: 'steps', items: [
      { t: 'Bước 2: Âm Dương nghịch lý', x: 'Hơi bất thuận: sao đẹp thường không rơi vào cung quan trọng. Ngũ hành bốn trụ thì bỏ qua.' },
      { t: 'Bước 3: Mệnh khắc Cục', x: 'Mạng Kim, Mộc Tam Cục. Không thấy hòa hợp với xã hội, hơi bất thuận cho tài, danh. Thực tế: tu từ nhỏ, đến ba mươi mấy tuổi mới hoàn tục, lập gia đình, có con.' },
      { t: 'Bước 4: Mệnh ở Ngọ, thuộc Tứ Bại', x: 'Vị trí Đào Hoa: đa đoan, thích giao du, tình duyên phức tạp.' },
      { t: 'Bước 5: Mệnh có Tử Phù', x: 'Tam hợp Thiếu Dương, Tử Phù, Phúc Đức: đứng ở ngã ba đường. Hơn người nhưng hay bị trở ngại. Thực tế: tài hoa nên bị đố kỵ.' },
      { t: 'Bước 6: Mệnh có sao Tử', x: 'Tam hợp Quan, Tử, Dưỡng: lên xuống vẫn giữ uy tín, giấy rách giữ lấy lề. Đi đường chính thì ổn.' }
    ] },
    { t: 'h', x: 'Bước 7: Chấm chính tinh 12 cung', i: 'calc' },
    { t: 'p', x: 'Lấy điểm độ sáng nhân trọng số (chính cung 1, chiếu 0,8, tam hợp 0,6), cộng lại rồi **chia cho tổng trọng số của những sao có mặt**. Cung nào không có chính tinh thì bỏ ra khỏi phép chia.' },
    { t: 'example', i: 'pen', title: 'Tính cung Mệnh (Ngọ)', items: [
      'Chính cung: vô chính diệu, bỏ qua.',
      'Cung chiếu (Tý): Thiên Đồng vượng 8, Thái Âm vượng 9.',
      'Tam hợp (Dần, Tuất): Thái Dương vượng 9, Cự Môn vượng 7; Tuất không có chính tinh.',
      '[(8 + 9) × 0,8 + (9 + 7) × 0,6] ÷ (0,8 + 0,8 + 0,6 + 0,6) = 23,2 ÷ 2,8 = **8,3**.'
    ] },
    { t: 'table', head: ['Cung', 'Chính cung', 'Cung chiếu', 'Tam hợp', 'Điểm'], rows: [
      ['**Mệnh** (Ngọ)', 'Không có', 'Đồng 8, Nguyệt 9', 'Nhật 9, Cự 7', '**8,3**'],
      ['**Phụ Mẫu** (Mùi)', 'Không có', 'Vũ 9, Tham 9', 'Phủ 6, Tướng 2', '6,9'],
      ['**Phúc** (Thân)', 'Không có', 'Nhật 9, Cự 7', 'Cơ 9, Lương 10, Đồng 8, Nguyệt 9', '**8,6**'],
      ['**Điền** (Dậu)', 'Liêm 0, Phá 0', 'Tướng 2', 'Vũ 9, Tham 9, Tử 10, Sát 8', '4,5'],
      ['**Quan** (Tuất)', 'Không có', 'Cơ 9, Lương 10', 'Nhật 9, Cự 7', '**8,9**'],
      ['**Nô** (Hợi)', 'Phủ 6', 'Tử 10, Sát 8', 'Tướng 2', '6,8'],
      ['**Di** (Tý)', 'Đồng 8, Nguyệt 9', 'Không có', 'Cơ 9, Lương 10', '**8,9**'],
      ['**Tật Ách** (Sửu)', 'Vũ 9, Tham 9', 'Không có', 'Tử 10, Sát 8, Liêm 0, Phá 0', '6,5'],
      ['**Tài** (Dần)', 'Nhật 9, Cự 7', 'Không có', 'Không có', '**8**'],
      ['**Tử Tức** (Mão)', 'Tướng 2', 'Liêm 0, Phá 0', 'Phủ 6', '1,8'],
      ['**Phối** (Thìn)', 'Cơ 9, Lương 10', 'Không có', 'Đồng 8, Nguyệt 9', '**9,1**'],
      ['**Bào** (Tỵ)', 'Tử 10, Sát 8', 'Phủ 6', 'Vũ 9, Tham 9, Liêm 0, Phá 0', '6,5']
    ], cap: 'Trong sách, dòng tính của Quan ghi 9,8 và của Phụ Mẫu ghi 9,2, nhưng bảng tổng kết ghi 8,9 và 6,9. Tính lại thì bảng tổng kết đúng.' },
    { t: 'fig', d: 'bars', o: { rows: [['Phối', 9.1, 'jade'], ['Quan', 8.9, 'jade'], ['Di', 8.9, 'jade'], ['Phúc', 8.6, 'jade'], ['Mệnh', 8.3, 'jade'], ['Tài', 8, 'jade'], ['Phụ Mẫu', 6.9, 'gold'], ['Nô', 6.8, 'gold'], ['Tật Ách', 6.5, 'gold'], ['Bào', 6.5, 'gold'], ['Điền', 4.5, 'red'], ['Tử Tức', 1.8, 'red']], max: 10 }, title: 'Nhìn một lượt: cung mạnh, cung yếu' },
    { t: 'h', x: 'Bước 8 và 11: Thêm phụ tinh', i: 'layers' },
    { t: 'p', x: 'Tác giả chỉ chú trọng chính tinh vì nó chiếm 70%, còn phụ tinh không tính điểm cũng được. Muốn làm kỹ thì theo ba bước:' },
    { t: 'steps', items: [
      { t: 'Chấm điểm phụ tinh từng cung', x: 'Trung tinh quan trọng nặng 0,3; trung tinh ít quan trọng nặng 0,15. Cung Mệnh có Văn Khúc hãm (5), Đào Hoa (8), Nguyệt Đức (8), Tiểu Hao hãm (3): (0,3×5 + 0,15×8 + 0,15×8 + 0,15×3) ÷ 0,75 = 5,8.' },
      { t: 'Gộp bốn cung', x: 'Chính cung 5,8; chiếu 5; hai cung tam hợp trung bình 5,1: (5,8×1 + 5×0,8 + 2×5,1×0,6) ÷ 3 = 5,3.' },
      { t: 'Trộn 70% và 30%', x: '8,3 × 0,7 + 5,3 × 0,3 = **7,4**.' }
    ] },
    { t: 'table', head: ['Cung', 'Chính tinh', 'Phụ tinh', 'Tổng (70/30)'], rows: [
      ['Mệnh', '8,3', '5,3', '**7,4**'], ['Tài', '8', '6,6', '**7,6**'], ['Quan', '8,9', '6,7', '**8,3**'],
      ['Phúc', '8,6', '6,4', '**7,9**'], ['Di', '8,9', '6,1', '**8**'], ['Phối', '9,1', '6,9', '**8,4**']
    ], cap: 'Sách để trống sáu cung còn lại cho người học tự làm.' },
    { t: 'note', tone: 'heart', x: 'Không cần chính xác quá. Càng gần 10 càng đẹp, dưới 5 là kém. Phần còn lại nằm ở Nhân định: cách ta sống và lựa chọn.' },
    { t: 'h', x: 'Bước 8 tiếp: Nói thành lời', i: 'mouth' },
    { t: 'p', x: 'Có điểm rồi thì tra từng sao, ghi nghĩa, rồi đối chiếu. Làm mẫu các sao nằm ngay cung Mệnh:' },
    { t: 'table', head: ['Sao ở Mệnh', 'Nghĩa chính', 'Đối chiếu'], rows: [
      ['Văn Khúc (hãm)', 'Thanh tú, thông minh, có khiếu nghệ thuật, khéo tay; đa cảm, đa sầu, lãng mạn. Hãm thì vất vả, lập nghiệp xa.', 'Rất đúng về tài hoa và tính tình'],
      ['Đào Hoa', 'Vui vẻ, thích giao thiệp, chưng diện, thích chuyện yêu đương. Mức độ tùy các sao chính trực ở Mệnh, Thân, Phúc.', 'Đúng'],
      ['Lưu Niên Văn Tinh', 'Thông minh, hiếu học, hợp ở Mệnh, Thân, Quan.', 'Học giỏi, ham học'],
      ['Thiên Trù', 'Sành ăn, khéo nấu; “tốn tiền vì ăn”.', 'Nấu ngon, bày đẹp, ăn qua là biết nấu'],
      ['Nguyệt Đức', 'Ôn hòa, nhân hậu, đoan chính; chế bớt Đào Hồng; giải bệnh, họa nhỏ.', 'Đúng'],
      ['Tiểu Hao', 'Khôn mà thiếu quả quyết, tiêu xài rộng, hay đổi nghề, thích đi xa; tiêu hóa kém.', 'Đúng'],
      ['Tử Phù', 'Hung tinh nhẹ: buồn, trắc trở.', 'Hay trắc trở nhưng kết cục tốt vì nhiều cung điểm cao']
    ] },
    { t: 'p', x: 'Rồi làm tương tự cho cung Di (ảnh hưởng 80%), Tài và Quan (mỗi cung 60%).' },
    { t: 'h', x: 'Bước 9: Lục sát tinh', i: 'alert' },
    { t: 'kv', items: [
      ['Không Kiếp hãm', 'Hội đủ cặp về Điền, Bào, Tật Ách. Điền: dễ mất mát, tai họa về nhà đất. Bào: anh em ly tán, không nhờ được. Tật Ách: dễ tai nạn, bệnh khó chữa.'],
      ['Kình đắc, Đà hãm', 'Hội về Quan và Phúc.'],
      ['Hỏa Linh', 'Không đủ cặp ở cung nào, chỉ tra nghĩa từng sao tại cung nó đóng.']
    ] },
    { t: 'h', x: 'Bước 10: Tứ Hóa', i: 'sparkle' },
    { t: 'table', head: ['Hóa', 'Ở', 'Nghĩa', 'Đối chiếu'], rows: [
      ['Hóa Khoa đắc', 'Huynh Đệ', 'Anh em hòa thuận, có người nên danh phận', 'Có anh trai trụ trì một ngôi chùa'],
      ['Hóa Quyền, Hóa Lộc', 'Phu Thê', 'Người hôn phối có của, có tài, có quyền; bên này lấn át bên kia', 'Có vẻ đúng'],
      ['Hóa Kỵ hãm', 'Thiên Di', 'Ra ngoài bị đố kỵ, bôi nhọ, mang tiếng', 'Rất đúng']
    ] },
    { t: 'link', href: '#/hoc/nhap-mon/luan-mau-van-han', i: 'timeline', title: 'Tiếp theo: bước 12 đến 14', x: 'Chấm đại vận, xem trọn một năm trên chính lá số này.' }
  ],
  remember: ['Khớp quá khứ rồi mới luận tiếp.', 'Chia cho tổng trọng số của những chính tinh có mặt, bỏ cung trống.', 'Chính tinh 70%, phụ tinh 30%; chỉ tính chính tinh cũng đủ dùng.', 'Có điểm rồi phải tra nghĩa từng sao và đối chiếu.']
}

export default lesson
