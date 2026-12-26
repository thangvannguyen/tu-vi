import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'phu-tinh-lon',
  title: 'Những phụ tinh đáng để ý trước', sub: 'Khoảng 25 sao mang phần lớn sức nặng', i: 'star', min: 12,
  goals: ['Biết phụ tinh nặng nhẹ thế nào so với chính tinh.', 'Nhớ Lục sát, Tứ Hóa, Lộc Tồn và các cặp sao tốt chính.', 'Biết vị trí đắc của sát tinh.'],
  blocks: [
    { t: 'lead', x: 'Lá số có hơn 90 phụ tinh, nhưng không phải sao nào cũng đáng công như nhau. Học trước nhóm ở bài này là đủ để đọc phần lớn một cung.' },
    { t: 'fig', d: 'bars', o: { rows: [['Chính tinh', 70, 'gold', '70–80%'], ['Tất cả phụ tinh', 25, 'blue', '20–30%']], max: 100 }, title: 'Mức ảnh hưởng trong một cung', cap: 'Một cặp phụ tinh nhỏ thường chỉ đổi vài phần trăm.' },
    { t: 'note', tone: 'key', x: ['Chính tinh kém mà phụ tinh tốt: cung **bớt kém**, không thành tốt.', 'Chính tinh sáng đẹp mà phụ tinh xấu: trong cái tốt có thêm chút trắc trở, **không đổi thành xấu**.'] },

    { t: 'h', x: 'Lục sát: ba cặp sao dữ', i: 'alert' },
    { t: 'p', x: 'Lục sát thường phải **đủ cặp** mới phát mạnh. Xếp theo sức nặng: Không Kiếp, rồi Kình Đà, rồi Hỏa Linh.' },
    { t: 'table', head: ['Cặp', 'Đắc địa', 'Khi đắc', 'Khi hãm'], rows: [
      ['Địa Không, Địa Kiếp', 'Dần Thân Tỵ Hợi, nhất là Tỵ', 'Phát rất nhanh, nhưng khó bền', 'Mất mát, dễ bị lừa, việc hay đổ vỡ'],
      ['Kình Dương', 'Thìn Tuất Sửu Mùi', 'Quả quyết, dám mạo hiểm, nhiều mưu', 'Nóng, liều, dễ va chạm, thương tích'],
      ['Đà La', 'Tứ Mộ (có sách kể thêm nơi khác)', 'Thâm trầm, có cơ mưu, can đảm', 'Trì trệ, vướng thị phi, bệnh dai dẳng'],
      ['Hỏa Tinh, Linh Tinh', 'Dần Mão Thìn Tỵ Ngọ', 'Nhiều sức, gan, có chí', 'Nóng nảy, đa sầu, dễ gặp việc bất ngờ']
    ] },

    { t: 'h', x: 'Tứ Hóa', i: 'cycle' },
    { t: 'cards', cols: 2, items: [
      { t: 'Hóa Lộc', i: 'sparkle', tone: 'gold', x: 'Của tự làm ra. Hợp Thiên Mã, Khoa, Quyền. Rất sợ Tuần, Triệt, Không Kiếp.' },
      { t: 'Hóa Quyền', i: 'crown', tone: 'red', x: 'Uy lực, khả năng đứng đầu. Làm mạnh thêm sao đi cùng, cả tốt lẫn xấu.' },
      { t: 'Hóa Khoa', i: 'lesson', tone: 'jade', x: 'Học hành, danh thơm. Là sao giải mạnh, chế được Thiên Không.' },
      { t: 'Hóa Kỵ', i: 'eye', tone: 'blue', x: 'Thị phi, ngăn trở, hao. Đi với Nhật hoặc Nguyệt thì chú ý mắt.' }
    ] },
    { t: 'note', tone: 'info', title: 'Hóa Kỵ không phải lúc nào cũng xấu', x: 'Tại Sửu, Mùi có Nhật Nguyệt đồng cung, Hóa Kỵ thêm Tuần (hoặc Triệt) lại thành cách rất sáng. Tại Tỵ, Hợi, Hóa Kỵ còn làm dịu bớt Liêm Trinh, Tham Lang hãm.' },

    { t: 'h', x: 'Các cặp sao trợ giúp', i: 'stars' },
    { t: 'kv', items: [
      ['Lộc Tồn', 'Của trời cho, của để dành, lộc ăn. Ở cung Tử, Phối thì mang ý **chậm, ít**. Cũng giúp tính nết đoan chính.'],
      ['Tả Phù, Hữu Bật', 'Người trợ lực. Trung tính: đi với tốt thì tốt thêm, đi với xấu thì tiếp sức cho xấu.'],
      ['Thiên Khôi, Thiên Việt', 'Đứng đầu, được giao việc lớn, thực hành giỏi. Mạnh hơn Xương Khúc.'],
      ['Văn Xương, Văn Khúc', 'Văn chương, lý thuyết, nghệ thuật; cũng khá lãng mạn.'],
      ['Thiên Mã', 'Di chuyển, thay đổi, nghị lực. Có Lộc thì đi mà ra tiền.'],
      ['Thiên Hình', 'Ngay thẳng, kỷ luật; nghề luật, quân đội, phẫu thuật. Đắc ở Dần Thân Mão Dậu.'],
      ['Thiên Không', 'Được rồi mất. Đắc ở Dần Thân Tỵ Hợi. Hóa Khoa giải được.'],
      ['Đào Hoa, Hồng Loan', 'Sức hút: Đào thiên về vẻ ngoài, Hồng thiên về duyên và đức.']
    ] },
    { t: 'h', x: 'Các sao “cứu giải”', i: 'heart' },
    { t: 'p', x: 'Chính tinh có Tử Vi, Thiên Phủ, Thiên Lương, Thiên Đồng. Phụ tinh có Hóa Khoa, Quang Quý, Quan Phúc, Tam Giải, Tứ Đức. Riêng Tuần Triệt giảm cả xấu lẫn tốt.' },
    { t: 'note', tone: 'warn', x: '“Giải” nghĩa là việc đến **nhẹ hơn**, không có nghĩa là việc sẽ không xảy ra.' },
    { t: 'note', tone: 'info', title: 'Mười bài tra cứu theo sau', x: 'Bài này để học. Mười bài kế tiếp ghi đủ tính chất của cả 97 phụ tinh theo nhóm, đọc lướt rồi mở lại khi luận lá số.' },
    { t: 'link', href: '#/tra-cuu', title: 'Tra từng sao trong từ điển', x: 'Đủ 14 chính tinh và 97 phụ tinh.', i: 'dict' }
  ],
  remember: ['Phụ tinh chỉ góp 20–30% mức tốt xấu của cung.', 'Lục sát phải đủ cặp mới mạnh; Không Kiếp nặng nhất.', 'Hai Lộc nên một ở, một chiếu, không nên chung cung.', 'Hóa Khoa vừa là danh vừa là sao giải.']
}

export default lesson
