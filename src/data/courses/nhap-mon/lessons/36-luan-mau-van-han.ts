import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'luan-mau-van-han',
  title: 'Luận mẫu một lá số: bước 12 đến 14', sub: 'Đại vận, năm 2024 và cách ứng xử', i: 'timeline', min: 14,
  goals: ['Chấm được điểm từng đại vận.', 'Xem trọn một năm: lưu niên đại hạn, tiểu hạn, sao lưu.', 'Biết kết lại bằng lời khuyên.'],
  blocks: [
    { t: 'lead', x: 'Vẫn lá số nữ Ất Sửu ở [bài #](#/hoc/nhap-mon/luan-mau-12-cung): mạng Hải Trung Kim, tam hợp tuổi Tỵ Dậu Sửu cũng hành Kim, đại vận đi thuận từ 3 tuổi.' },
    { t: 'h', x: 'Bước 12: Chấm các đại vận', i: 'timeline' },
    { t: 'p', x: 'Tra bảng Thiên Thời, Địa Lợi ở [bài #](#/hoc/nhap-mon/dai-van-10-nam); Nhân Hòa lấy điểm chính tinh của cung.' },
    { t: 'table', head: ['Tuổi', 'Cung', 'Thiên Thời (60%)', 'Địa Lợi (10%)', 'Nhân Hòa (30%)', 'Tổng'], rows: [
      ['13–22', 'Phụ Mẫu, Mùi', '4', '10', '6,9', '5,5'],
      ['23–32', 'Phúc, Thân', '6', '8', '8,6', '7,0'],
      ['33–42', 'Điền, Dậu', '10', '8', '4,5', '**8,2**'],
      ['43–52', 'Quan, Tuất', '2', '10', '8,9', '4,9'],
      ['53–62', 'Nô, Hợi', '4', '6', '6,8', '5,0'],
      ['63–72', 'Di, Tý', '6', '6', '8,9', '6,9']
    ] },
    { t: 'note', tone: 'warn', title: 'Hai dòng đầu khác bản in', x: 'Sách ghi 5,6 cho vận 13–22 (Địa Lợi 4, Nhân Hòa 9,2) và 5,8 cho vận 23–32. Áp đúng bảng của sách thì cung Mùi hành Thổ sinh mạng Kim được 10, Phụ Mẫu là 6,9, và vận 23–32 cộng ra 7,0. Bảng trên ghi số đã tính lại.' },
    { t: 'p', x: 'Đối chiếu của tác giả: hai vận đầu khá vất vả. Đến vận 33–42 đẹp nhất đời thì được đi nước ngoài, rồi hoàn tục lập gia đình; cung Phối 8,4 điểm cũng là khá đẹp.' },
    { t: 'note', tone: 'info', x: 'Để ý vận 33–42: Nhân Hòa chỉ 4,5 mà vẫn đẹp nhất nhờ Thiên Thời 10. Còn vận 43–52 sao đẹp 8,9 mà tổng chỉ 4,9 vì Thiên Thời 2. **Trời cho hay không nặng ký nhất.**' },
    { t: 'h', x: 'Bước 13: Xem năm 2024 (40 tuổi âm)', i: 'calendar' },
    { t: 'steps', items: [
      { t: 'Đại hạn', x: '40 tuổi thuộc vận 33–42 ở Dậu: **8,2**.' },
      { t: 'Lưu niên đại hạn (kết quả của năm)', x: '33 Dậu, 34 sang chiếu Mão, 35 lùi về Dần, 36 Mão, 37 Thìn, 38 Tỵ, 39 Ngọ, 40 **Mùi**, là cung Phụ Mẫu: **6,9**.' },
      { t: 'Tiểu hạn (diễn biến trong năm)', x: 'Năm Thìn, ô có chữ Thìn là cung Phối: **8,43** (đã gồm phụ tinh).' },
      { t: 'Điểm của năm', x: '8,2 × 0,8 + 6,9 × 0,1 + 8,43 × 0,1 = **8,1**. Khá đẹp.' }
    ] },
    { t: 'fig', d: 'lnDaiHan', o: { dh: 9, start: 33, dir: 1, age: 40 }, title: 'Lưu niên đại hạn năm 40 tuổi' },
    { t: 'note', tone: 'key', x: 'Công thức “đại khái” của tác giả: đại hạn 80%, lưu niên đại hạn 10%, tiểu hạn 10%. Vì vậy một năm chỉ xê dịch 1, 2 điểm quanh đại vận. Dùng điểm chính tinh hay điểm đã gộp phụ tinh đều được.' },
    { t: 'h3', x: 'Lĩnh vực nào “động”?' },
    { t: 'p', x: 'Lưu Thiên Mã ở **Tài** (Dần), Lưu Thái Tuế ở **Phối** (Thìn). Tác giả xét bốn cung bận tâm nhất: Mệnh, Tài, Quan, Phúc. Đếm sao xấu đủ cặp trong tam phương tứ chính của từng cung:' },
    { t: 'table', head: ['Cung', 'Cặp đủ', 'Không tính', 'Kết luận'], rows: [
      ['**Mệnh**', 'Lưu Tang Hổ, Lưu Khốc Hư', '', 'Hơi mệt, buồn phiền liên quan bản thân, tiền, việc. Cũng có khi tự mình lo quá mức.'],
      ['**Tài**', 'Lưu Khốc Hư', 'Lưu Tang (thiếu Hổ)', 'Buồn chút thôi.'],
      ['**Quan**', 'Kình Đà cố định, Lưu Khốc Hư', 'Lưu Tang (thiếu Hổ)', 'Có phiền, không quá nặng.'],
      ['**Phúc**', 'Kình Đà cố định', 'Lưu Hổ (thiếu Tang), Lưu Khốc (thiếu Hư)', 'Không có gì xấu lắm.'],
      ['**Điền, Phụ Mẫu**', 'Lưu Kình Đà', '', 'Chút phiền.'],
      ['**Di**', 'Lưu Tang Hổ', '', 'Bất lợi nhỏ.']
    ], cap: 'Bảng ghi theo cách đếm của sách.' },
    { t: 'ul', items: [
      '**Lưu Lộc Tồn ở Tài**: đúng chỗ. Có phiền chút về tiền nhưng vẫn rủng rỉnh; Mệnh và Quan tam hợp nên hưởng 60%.',
      '**Tháng nào?** Cung Tài ghi tháng 3, tam phương tứ chính ghi 7, 9, 11. Các tháng 3, 7, 9, 11 dễ có chuyện tiền bạc: tốt do Lưu Lộc Tồn, xấu do Lưu Khốc Hư.'
    ] },
    { t: 'p', x: 'Kết luận: năm 2024 được 8,1 điểm, Mệnh, Tài, Quan có chút trở ngại, không có gì đáng ngại.' },
    { t: 'h', x: 'Bước 14: Rồi sao nữa?', i: 'compass' },
    { t: 'p', x: 'Biết cung nào bất lợi, biết không có trở ngại lớn thì chuẩn bị tinh thần, an nhiên đón nhận, và cứ tích đức hành thiện khi có thể để Phúc chở che. Vậy thôi.' },
    { t: 'link', href: '#/cong-cu/an-sao', i: 'pen', title: 'Đến lượt bạn', x: 'Lập lá số của mình rồi làm theo đúng 14 bước.' }
  ],
  remember: ['Thiên Thời chiếm 60% nên quyết định phần lớn điểm đại vận.', 'Điểm một năm = 0,8 đại hạn + 0,1 lưu niên đại hạn + 0,1 tiểu hạn.', 'Tìm cung động trước, rồi mới đếm sao lưu đủ cặp.', 'Kết thúc bằng cách ứng xử, không phải bằng nỗi lo.']
}

export default lesson
