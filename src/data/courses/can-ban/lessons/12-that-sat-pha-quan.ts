import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'that-sat-pha-quan',
  title: 'Thất Sát và Phá Quân: thanh kiếm và người phá cũ', sub: 'Sao mạnh, cần đúng chỗ và đúng người', i: 'shield', min: 18,
  goals: ['Biết 4 vị trí đẹp của Thất Sát.', 'Hiểu vì sao Phá Quân luôn thăng trầm.', 'Biết sao nào cứu giải khi hai sao này hãm.'],
  blocks: [
    { t: 'lead', x: 'Hai sao này là phần “động” của Tử Vi. Đúng chỗ thì tạo nên người dám làm việc lớn, sai chỗ thì cuộc đời nhiều va đập.' },
    { t: 'h', x: 'Thất Sát', i: 'kim' },
    { t: 'compare', cols: [
      { t: 'Sáng', i: 'sun', tone: 'jade', items: ['Can đảm, uy dũng, cương nghị, quyết đoán; hiếu thắng, nóng.', 'Hiển đạt đường võ, quản lý, kinh doanh.', 'Muốn thật sự nổi bật vẫn cần cát tinh đi kèm.'] },
      { t: 'Hãm (Mão Dậu Thìn Tuất)', i: 'alert', tone: 'red', items: ['Nóng vội, làm liều.', 'Công danh, tiền bạc, sức khỏe đều bấp bênh; dễ tai nạn.'] }
    ] },
    { t: 'cards', cols: 2, items: [
      { t: 'Triều đẩu: Dần, Thân', x: 'Đẹp nhất. Tuổi Giáp, Canh, Đinh, Kỷ càng tốt.', i: 'crown', tone: 'gold' },
      { t: 'Ngưỡng đẩu: Tý, Ngọ', x: 'Rất đẹp nhưng may rủi liền nhau.', i: 'star', tone: 'blue' }
    ] },
    { t: 'table', head: ['Thất Sát ở', 'Ý nghĩa'], rows: [
      ['Quan Lộc', 'Dần Thân Tý Ngọ hoặc với Tử Vi: quyền lớn. Với Liêm, Vũ: thăng trầm; bỏ đường quan sang kinh doanh thì tốt hơn (Liêm).'],
      ['Tài Bạch', 'Dần Thân: dễ kiếm tiền, nhất là từ trung niên. Tý Ngọ: thất thường, có khi trúng lớn. Với Tử Vi: dễ làm giàu. Thìn Tuất: thiếu.'],
      ['Điền Trạch', 'Thường không giữ được của để lại; tự lập mới bền.'],
      ['Phu Thê', 'Ở Dần Thân thì khá, còn lại dễ xung khắc; nên cưới muộn.'],
      ['Tử Tức', 'Thường muộn, ít con, trừ khi ở Dần Thân.'],
      ['Tật Ách', 'Không lợi dù sáng; lúc nhỏ hay ốm.'],
      ['Phụ Mẫu', 'Cha mẹ và con khắc tính nhau.']
    ] },

    { t: 'h', x: 'Phá Quân', i: 'thuy' },
    { t: 'p', x: 'Bản chất là **hao tán và thay cũ đổi mới**. Vì vậy ngay cả khi sáng, cái được của Phá Quân cũng lên xuống, khó bền.' },
    { t: 'compare', cols: [
      { t: 'Sáng', i: 'sun', tone: 'jade', items: ['Quả cảm, đa mưu, ham hoạt động, thích đi xa; tự đắc, ưa khen.', 'Giàu sang nhưng khi được khi mất.', 'Tuổi Đinh, Kỷ, Quý hợp hơn cả.'] },
      { t: 'Hãm', i: 'alert', tone: 'red', items: ['Ngang bướng, hồ đồ; vẫn khéo tay, có óc kinh doanh.', 'Dễ hao tài, tai nạn, bệnh khó chữa.'] }
    ] },
    { t: 'note', tone: 'key', title: 'Bốn sao cứu Phá Quân hãm', x: '**Hóa Khoa, Tuần, Triệt, Nguyệt Đức.** Phá Quân với Khoa, Tuần, Triệt ở Thìn Tuất lại thành người thẳng thắn, lương thiện.' },
    { t: 'table', head: ['Phá hãm ở', 'Đỡ xấu với tuổi'], rows: [['Mão, Dậu', 'Ất, Tân, Quý'], ['Dần, Thân', 'Giáp, Đinh, Kỷ'], ['Tỵ, Hợi', 'Mậu']] },
    { t: 'table', head: ['Phá Quân ở', 'Ý nghĩa'], rows: [
      ['Quan Lộc', 'Tý Ngọ hoặc với Tử Vi: thành công qua nhiều gian nan. Thìn Tuất: có quyền, đa mưu. Dần Thân hoặc với Vũ, Liêm: buôn bán hợp hơn.'],
      ['Tài Bạch', 'Tý Ngọ: giàu nhờ kinh doanh táo bạo. Thìn Tuất: ra vào thất thường. Với Tử, Vũ: trước khó sau sung túc. Dần Thân: thu ít chi nhiều.'],
      ['Nô Bộc', 'Không nên hùn hạp với bạn, trừ khi sao miếu địa.'],
      ['Phu Thê', 'Chủ xa cách, hao tán; nên muộn. Ở Tý Ngọ thì khá giả.'],
      ['Phụ Mẫu, Huynh Đệ', 'Dễ sớm xa cách.'],
      ['Thiên Di', 'Tý Ngọ: được trọng, dễ kiếm tiền nhưng cần cẩn thận đi lại.']
    ] },
    { t: 'note', tone: 'heart', title: 'Đọc sao mạnh cho đúng', x: 'Sách mô tả Sát, Phá hãm bằng lời lẽ rất nặng, nhất là với phụ nữ. Tác giả nhiều lần nhắc: phải kiểm tra Tuần Triệt, các sao chính trực (Tử, Phủ, Tướng, Nhật sáng), Phúc, Mệnh, Thân rồi mới nói.' },

    { t: 'note', tone: 'info', title: 'Phần tra cứu', x: 'Phần trên là tóm tắt để nhớ. Phần dưới ghi đủ tính chất, bệnh lý, các bộ sao và ý nghĩa ở từng cung như trong sách. Đọc qua một lần, sau này mở lại khi luận lá số. Những câu nặng là **sách ghi cho riêng ngôi sao**, phải xem cả Mệnh, Thân, Phúc và sao cứu giải rồi mới kết luận.' },
    { t: 'h', x: 'Thất Sát: tính chất đầy đủ', i: 'kim' },
    { t: 'saoNm', star: 'Thất Sát' },
    { t: 'h', x: 'Phá Quân: tính chất đầy đủ', i: 'thuy' },
    { t: 'saoNm', star: 'Phá Quân' }
  ],
  remember: ['Thất Sát đẹp ở Dần Thân (triều đẩu) và Tý Ngọ (ngưỡng đẩu).', 'Phá Quân dù sáng vẫn thăng trầm.', 'Cứu Phá hãm: Hóa Khoa, Tuần, Triệt, Nguyệt Đức.', 'Hai sao này ở Phối, Tử: chậm mà chắc.']
}

export default lesson
