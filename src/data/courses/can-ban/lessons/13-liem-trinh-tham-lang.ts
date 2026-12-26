import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'liem-trinh-tham-lang',
  title: 'Liêm Trinh và Tham Lang: kỷ luật và ham muốn', sub: 'Hai sao đào hoa theo hai kiểu', i: 'star', min: 20,
  goals: ['Phân biệt đào hoa của Liêm và của Tham.', 'Biết Liêm Trinh cần đi với ai.', 'Nhớ các cách phát tài của Tham Lang.'],
  blocks: [
    { t: 'lead', x: 'Cả hai đều có sức hút. Liêm Trinh sáng hút người nhờ sự nghiêm nghị, đứng đắn. Tham Lang hút người vì vui, khéo, nhiều ham thích.' },
    { t: 'h', x: 'Liêm Trinh', i: 'hoa' },
    { t: 'compare', cols: [
      { t: 'Sáng', i: 'sun', tone: 'jade', items: ['Ngay thẳng, thanh liêm, cương quyết, nóng.', 'Kiêm được cả văn lẫn võ; thêm Xương Khúc thì rất giỏi thao lược.'] },
      { t: 'Hãm (Tỵ Hợi Mão Dậu)', i: 'alert', tone: 'red', items: ['Khắc nghiệt, nóng nảy, hay ganh đua; vẫn khéo tay.', 'Là “tù tinh”: dễ vướng kiện tụng, pháp lý khi gặp sát tinh.'] }
    ] },
    { t: 'table', head: ['Liêm đi với', 'Kết quả'], rows: [
      ['Thiên Phủ', 'Khoan dung, vững vàng; tốt cho Quan, Tài, Di.'],
      ['Thiên Tướng', 'Tướng ghìm bớt tính nóng của Liêm; có uy, có danh.'],
      ['Thất Sát', 'Bận rộn, dễ võ đoán; công danh lên xuống.'],
      ['Phá Quân', 'Không chịu yên, hay do dự rồi đổi; được việc nhờ gian khổ.'],
      ['Tham Lang', 'Kết hợp yếu nhất, nhất là ở Tỵ Hợi. Gặp Hóa Kỵ hoặc Tuần Triệt thì giải được.']
    ] },
    { t: 'table', head: ['Liêm Trinh ở', 'Ý nghĩa'], rows: [
      ['Quan Lộc', 'Rất hợp khi ở Dần Thân hoặc cùng Phủ, Tướng.'],
      ['Tài Bạch', 'Với Phủ, Tướng: giàu, giữ được. Dần Thân: chậm mà chắc. Với Tham: khổ vì tiền.'],
      ['Phúc Đức', 'Bận rộn, lo nghĩ; có Phủ, Tướng thì thư thả hơn.'],
      ['Điền Trạch', 'Trước khó sau dễ.'],
      ['Nô Bộc', 'Hay làm ơn mắc oán.'],
      ['Phu Thê', 'Nên muộn; với Phủ thì cả hai cứng cỏi nhưng sung túc.'],
      ['Tử Tức', 'Chậm, ít con, trừ khi có Phủ.']
    ] },

    { t: 'h', x: 'Tham Lang', i: 'star' },
    { t: 'p', x: 'Hai từ khóa: **ham muốn** và **đào hoa**. Ham muốn có thể là động lực làm lớn, cũng có thể là thứ kéo người ta đi quá đà.' },
    { t: 'compare', cols: [
      { t: 'Sáng', i: 'sun', tone: 'jade', items: ['Hoạt động nhiều, có tài tổ chức, óc kinh doanh.', 'Hăng lúc đầu, dễ chán về sau.', 'Càng lớn tuổi càng thịnh.'] },
      { t: 'Hãm', i: 'alert', tone: 'red', items: ['Đa nghi, không bền chí, dễ sa vào ăn chơi.', 'Ở Mão Dậu: hay bi quan, có xu hướng tìm đến đạo.'] }
    ] },
    { t: 'cards', cols: 2, items: [
      { t: 'Tham + Hỏa hoặc Linh (đắc)', x: 'Phú quý, danh tiếng; hợp tuổi Mậu, Kỷ.', i: 'hoa', tone: 'gold' },
      { t: 'Tham Vũ ở Tứ Mộ', x: 'Phát từ sau 30 tuổi, cần thêm nhiều cát tinh.', i: 'kim', tone: 'jade' },
      { t: 'Tham Kỵ ở Tứ Mộ', x: 'Buôn bán xuôi ngược, giàu.', i: 'scale', tone: 'blue' },
      { t: 'Tham Liêm ở Tỵ Hợi', x: 'Dễ vướng rắc rối vì cuộc vui. Cần Hóa Kỵ hoặc Tuần Triệt.', i: 'alert', tone: 'red' }
    ] },
    { t: 'note', tone: 'tip', title: 'Khi Hóa Kỵ là thuốc giải', x: 'Hóa Kỵ thường xấu, nhưng với Liêm Tham ở Tỵ Hợi và với Nhật Nguyệt sáng thì lại có ích. Đây là lý do không được học thuộc “sao tốt, sao xấu” một cách cứng nhắc.' },
    { t: 'table', head: ['Tham Lang ở', 'Ý nghĩa'], rows: [
      ['Tài Bạch', 'Thìn Tuất: phát nhanh. Với Vũ: sau 30 tuổi. Tý Ngọ hoặc với Liêm: túng.'],
      ['Quan Lộc', 'Với Vũ: kinh doanh phát, về sau càng khá. Tý Ngọ: hợp buôn bán hơn làm quan.'],
      ['Thiên Di', 'Tốt ở Thìn Tuất; với Vũ thì phát tài nhờ buôn bán.'],
      ['Phúc Đức', 'Thìn Tuất hoặc với Vũ: hưởng phúc, nhất là về già.'],
      ['Phu Thê', 'Hay ghen; nên muộn. Với Tử Vi: tốt nếu cưới muộn.'],
      ['Tử Tức', 'Ít hợp: con ở xa hoặc khắc tính.'],
      ['Hạn', 'Đến Tứ Mộ dễ phát nhanh, nhất là có Hỏa Linh. Gặp Đào Hồng: có chuyện cưới hỏi.']
    ] },

    { t: 'note', tone: 'info', title: 'Phần tra cứu', x: 'Phần trên là tóm tắt để nhớ. Phần dưới ghi đủ tính chất, bệnh lý, các bộ sao và ý nghĩa ở từng cung như trong sách. Đọc qua một lần, sau này mở lại khi luận lá số. Những câu nặng là **sách ghi cho riêng ngôi sao**, phải xem cả Mệnh, Thân, Phúc và sao cứu giải rồi mới kết luận.' },
    { t: 'h', x: 'Liêm Trinh: tính chất đầy đủ', i: 'hoa' },
    { t: 'saoNm', star: 'Liêm Trinh' },
    { t: 'h', x: 'Tham Lang: tính chất đầy đủ', i: 'star' },
    { t: 'saoNm', star: 'Tham Lang' }
  ],
  remember: ['Liêm Trinh đẹp nhất khi có Phủ hoặc Tướng.', 'Liêm Tham Tỵ Hợi là bộ yếu; Hóa Kỵ, Tuần Triệt giải được.', 'Tham gặp Hỏa/Linh đắc: phát mạnh.', 'Tham Vũ: sau 30 tuổi mới phát.']
}

export default lesson
