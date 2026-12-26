import { starLink } from '@/data/stars'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'trung-tinh-tuan-triet',
  title: 'Trung tinh, Lục sát tinh và Tuần – Triệt', sub: 'Những phụ tinh đáng để ý và hai “cánh cửa” của lá số', i: 'door', min: 14,
  goals: ['Biết phân biệt [[trung tinh]] (đáng xét) với phụ tinh nhỏ (có thể bỏ qua).', 'Nắm ý nghĩa của các trung tinh hay gặp.', 'Hiểu [[Lục sát]]: đắc, hãm, luật “đủ cặp” và cách cứu giải.', 'Hiểu tác dụng của [[Tuần]] và [[Triệt]].'],
  blocks: [
    { t: 'lead', x: 'Ngoài 14 chính tinh, lá số còn khoảng một trăm phụ tinh. Người mới thường hoảng vì thấy “sao xấu” khắp nơi. Bài này giúp bạn biết **sao nào đáng quan tâm, sao nào có thể bỏ qua**.' },
    { t: 'h', x: 'Không phải sao nào cũng quan trọng như nhau', i: 'layers' },
    { t: 'fig', d: 'bars', o: { rows: [['14 chính tinh', 75, 'gold', '70–80%'], ['Trung tinh (~50 sao)', 25, 'jade', '20–30%'], ['Phụ tinh nhỏ (còn lại)', 5, 'muted', 'vài %']], max: 80 }, title: 'Mức ảnh hưởng ước lượng lên độ tốt xấu của lá số' },
    { t: 'cards', cols: 2, items: [
      { i: 'star', t: 'Trung tinh quan trọng — 18 sao', x: '**Tứ Hóa** (Lộc, Quyền, Khoa, Kỵ) · **Lục cát** (Khôi, Việt, Xương, Khúc, Tả, Hữu) · **Lộc Tồn, Thiên Mã** · **Lục sát** (Không, Kiếp, Kình, Đà, Hỏa, Linh).', tone: 'gold' },
      { i: 'stars', t: 'Trung tinh ít quan trọng — khoảng 34 sao', x: 'Đào, Hồng, Hỷ, Hỷ Thần, Thai Tọa, Thai Cáo, Long Phượng, Thiếu Âm Dương, Tam Giải, Quang Quý, Thiên Quan, Thiên Phúc, Tứ Đức · và 11 sao kém tốt: Hình, Riêu, Thiên Không, Khốc Hư, Tang Hổ, Song Hao, Cô Quả.', tone: 'jade' }
    ] },
    { t: 'note', tone: 'heart', title: 'Đừng lo vì một vài sao nhỏ', x: 'Mỗi phụ tinh nhỏ chỉ chiếm khoảng 1–2% độ tốt xấu. Đời không thể toàn tốt; vài trở ngại nhỏ là bài học rèn bản lĩnh. Điều quan trọng hơn là sống thiện và tích phúc — Phần VI sẽ bàn kỹ.' },
    { t: 'note', tone: 'info', x: 'Một số sao “xấu” lại **tốt khi đứng đúng chỗ**: Đại Tiểu Hao ở Tật Ách (hao bệnh — mau hết bệnh), Thiên Không ở Tật Ách (không bệnh), Cô Quả ở Tài hay Điền (giữ được tiền, nhà đất).' },

    { t: 'h', x: 'Các trung tinh tốt hay gặp', i: 'sparkle' },
    { t: 'table', head: ['Sao / bộ sao', 'Ý nghĩa chính'], rows: [
      [`${starLink('thien-khoi', 'Khôi')} – ${starLink('thien-viet', 'Việt')}`, 'Quý nhân giúp đỡ, giải hung họa; giỏi giang, **làm nên việc** (thiên về hành động). Ở Mệnh thường là con trưởng hoặc có uy tín như con trưởng. Ở Tài: giỏi kiếm tiền.'],
      [`${starLink('van-xuong', 'Xương')} – ${starLink('van-khuc', 'Khúc')}`, 'Văn chương, nghệ thuật, học rộng.'],
      [`${starLink('ta-phu', 'Tả')} – ${starLink('huu-bat', 'Hữu')}`, 'Được giúp đỡ. Nhưng gặp tốt thì phò tốt, **gặp xấu cũng phò xấu**.'],
      [starLink('loc-ton'), 'Lộc trời cho. Hưởng trọn khi đóng trong **tam hợp tuổi** (nhất là ngay cung tuổi). Luôn có Đà La ở cung liền trước và Kình Dương ở cung liền sau “canh giữ”: sống ngay thẳng thì không sao, lạm dụng lộc thì bị “xử”.'],
      ['Tứ Hóa', '**Hóa Lộc**: lộc tự làm ra · **Hóa Quyền**: quyền lực · **Hóa Khoa**: học hành, thi cử, giải tai ách · **Hóa Kỵ**: trắc trở, ám hại (trừ vài vị trí “nên có”).'],
      [`${starLink('an-quang', 'Quang')} – ${starLink('thien-quy', 'Quý')}`, 'Thông minh, vinh hiển — như phúc trời ban cho cung có chúng.'],
      [`${starLink('tam-thai', 'Thai')} – ${starLink('bat-toa', 'Tọa')} · ${starLink('long-tri', 'Long')} – ${starLink('phuong-cac', 'Phượng')}`, 'Vinh hiển, nhàn nhã · sang trọng, đài các.'],
      ['Tam Minh: Đào – Hồng – Hỷ', '**Đào Hoa**: đẹp, đào hoa, nhiều vợ/chồng · **Hồng Loan**: may mắn, có duyên, có hậu · **Thiên Hỷ**: vui vẻ, trẻ trung. Nhật Nguyệt hãm gặp Tam Minh thì sáng ra.'],
      ['Tam Giải: Thiên Giải, Địa Giải, Giải Thần', 'Giải nạn.'],
      [starLink('thien-phuc'), 'Phúc trời cho, phước đức, được nhiều người quý mến.']
    ] },
    { t: 'link', href: '#/hoc/nhap-mon/hieu-dung-vai-sao', i: 'bulb', title: 'Bài sau: hiểu đúng Khôi Việt, Lộc Tồn, Song Hao, Thiên Không', x: 'Bốn trường hợp hay bị mừng hụt hoặc sợ oan.' },
    { t: 'h3', x: 'Các trung tinh kém tốt hay gặp' },
    { t: 'table', head: ['Sao / bộ sao', 'Ý nghĩa chính'], rows: [
      ['Tam Ám: Riêu – Đà – Kỵ', 'Ngược với Tam Minh: hội vào cung nào thì gây “ám”, phiền toái cho cung đó.'],
      [starLink('thien-khong'), '“Có có không không”: được rồi mất. Luôn đồng cung Thiếu Dương (khôn hơn người). Dùng cái khôn để làm điều trái thì Thiên Không lấy lại; sống thiện, biết cho đi thì không có cớ để “ra tay”. Hóa Khoa đồng cung làm giảm mất mát.'],
      ['Song Hao: Đại Hao – Tiểu Hao', 'Hai sao luôn chiếu nhau. Không hẳn là phá sản: nếu Mệnh, Tài, Phúc không tệ thì là phóng khoáng, **dòng tiền ra vào lớn**. Tiểu hạn gặp Hao thường là đi nước ngoài.'],
      ['Tang – Hổ, Khốc – Hư', 'Buồn rầu, tang thương, hao tổn. Quan trọng khi xem hạn ([bài #](#/hoc/nhap-mon/tieu-van-sao-luu)).'],
      [starLink('thien-hinh'), 'Tù tội, hình án, mổ xẻ.'],
      ['Cô Thần – Quả Tú', 'Cô đơn, hiếm hoi, thích ẩn, ít giao thiệp; nhưng ở Tài, Điền thì giữ được của.']
    ] },

    { t: 'h', x: 'Lục sát tinh: ba cặp hung tinh', i: 'alert' },
    { t: 'p', x: 'Sáu sao dữ nhất trong phụ tinh, đi thành 3 cặp, mức độ giảm dần: **Địa Không – Địa Kiếp** › **Kình Dương – Đà La** › **Hỏa Tinh – Linh Tinh**. Điều thú vị: cả sáu đều mang tính Hỏa.' },
    { t: 'table', head: ['Cặp sao', 'Đắc địa ở', 'Khi đắc', 'Cứu giải'], rows: [
      [`${starLink('dia-khong', 'Địa Không')} – ${starLink('dia-kiep', 'Địa Kiếp')}`, 'Dần, Thân, Tỵ, Hợi (4 góc)', 'Dám nói, dám làm, dám chịu', 'Tuần, Triệt, Mệnh **Phá Quân** sáng'],
      [`${starLink('kinh-duong', 'Kình Dương')} – ${starLink('da-la', 'Đà La')}`, 'Kình: Thìn Tuất Sửu Mùi · Đà: Thìn Tuất Sửu Mùi (có sách thêm Tỵ, Hợi)', 'Kiêu hãnh, bất khuất', 'Tuần, Triệt, Mệnh **Thất Sát** sáng'],
      [`${starLink('hoa-tinh', 'Hỏa Tinh')} – ${starLink('linh-tinh', 'Linh Tinh')}`, 'Các cung “ban ngày” từ Dần đến Ngọ', 'Chí khí hiên ngang', 'Tuần, Triệt, Mệnh **Tham Lang** sáng']
    ], cap: 'Lá số an sẵn thường ghi (Đ) hoặc (H) sau tên sao — cứ theo đó mà xem.' },
    { t: 'kv', items: [
      ['Địa Không, Địa Kiếp', 'Hung bạo, gan lỳ, nghèo, gặp nhiều nghịch cảnh.'],
      ['Kình Dương', 'Bất đắc kỳ tử, chết vì tai nạn.'],
      ['Đà La', 'Hoạn họa, thất lợi; như cái lưới giăng ra bủa vây.'],
      ['Hỏa Tinh', 'Cháy nhà, tán tài.'],
      ['Linh Tinh', 'Điện, sấm sét. Hỏa Linh hội về Mệnh còn chỉ người có vong theo, “có căn” hoặc nhạy về tâm linh; hội về Điền thì nhà có vong.']
    ] },
    { t: 'compare', cols: [
      { t: 'Đắc địa', i: 'sun', tone: 'gold', items: ['Mưu trí, can đảm, có thể giúp “phát” trong một vận nào đó.', 'Nhưng phát không bền: đưa lên cao rồi quăng xuống — **lên càng cao, té càng đau**.'] },
      { t: 'Hãm địa', i: 'alert', tone: 'red', items: ['Hung bạo, liều lĩnh.', 'Đè nén đương số ngay từ đầu, gặp đủ thứ trắc trở.'] }
    ] },
    { t: 'note', tone: 'key', title: 'Luật “đủ cặp”', x: 'Lục sát chỉ thật sự gây hại khi có **đủ cả cặp** trong tam phương tứ chính của một cung. Đi lẻ thì không đáng ngại lắm.' },
    { t: 'p', x: 'Cặp sát tinh đủ bộ hội vào cung nào thì cung đó gặp trắc trở: ở Mệnh là đời nhiều thử thách; ở Tài là khó giữ tiền; ở Quan là công danh trở ngại; ở Phối là dễ chia ly; ở Tử là khó có hoặc khó nuôi con; ở Tật là dễ bệnh nặng… Vẫn phải xét chính tinh và các yếu tố cứu giải trước khi kết luận.' },
    { t: 'note', tone: 'info', title: 'Thiên La – Địa Võng', x: 'Thìn và Tuất chỉ thật sự là “đất La Võng” (lưới bủa vây) **khi có Đà La đóng tại đó**. Không có Đà La thì không tính.' },

    { t: 'h', x: 'Tuần và Triệt — hai cánh cửa', i: 'door' },
    { t: 'p', x: 'Tuần và Triệt thực chất **không phải là sao** mà giống những cánh cửa chắn ngang hai cung liền nhau. Chúng kéo mọi thứ trong hai cung đó về mức trung bình: **tốt thì bớt tốt, xấu thì bớt xấu**.' },
    { t: 'fig', d: 'doors', title: 'Tuần khép hờ, Triệt đóng chặt' },
    { t: 'table', head: ['', 'Triệt', 'Tuần'], rows: [
      ['Hình ảnh', 'Cửa đóng chặt: tốt hay xấu đều khó vào', 'Cửa khép hờ: mọi thứ phải xếp hàng chờ, chậm lại'],
      ['Thời gian tác dụng', '**Tiền vận** — trước 3x tuổi', '**Hậu vận** — từ 3x tuổi trở đi'],
      ['Với chính tinh', 'Đưa về mức **Đắc**', 'Đưa về mức **Đắc**'],
      ['Kỵ nhất', 'Thiên Tướng gặp Triệt (“tướng bị chặt đầu”); Thiên Phủ gặp Triệt (kho đóng kín, vô dụng)', 'Thiên Phủ gặp Tuần (kho rỗng)']
    ], cap: 'x là số Cục. Ví dụ Thổ Ngũ Cục: x = 5, mốc là 35 tuổi. Cung có cả Tuần lẫn Triệt thì ở mức trung bình suốt đời.' },
    { t: 'note', tone: 'tip', title: 'Đơn giản hóa', x: 'Có sách cho rằng Tuần Triệt tác động lên cung dương nhiều hơn với người dương (70/30, 80/20…), nhưng các sách không thống nhất. Cũng có sách gán hành: Triệt là Kim đới Thủy, Tuần là Hỏa đới Mộc; tác giả không theo vì Tuần Triệt không phải là sao. Khóa học theo cách đơn giản: **hai cung chịu tác động như nhau, 5–5**, và Tuần Triệt **chỉ tác động lên đúng hai cung nó đóng**, không chiếu hay hợp sang cung khác.' }
  ],
  remember: ['Chính tinh 70–80%, trung tinh 20–30%, phụ tinh nhỏ chỉ vài %.', '18 trung tinh quan trọng: Tứ Hóa, Lục cát, Lộc Tồn, Thiên Mã, Lục sát.', 'Lục sát: Không Kiếp › Kình Đà › Hỏa Linh; phải đủ cặp mới hại mạnh.', 'Cứu giải: Tuần, Triệt, và Phá / Sát / Tham sáng ở Mệnh.', 'Triệt tác dụng tiền vận, Tuần tác dụng hậu vận; cả hai kéo chính tinh về Đắc.']
}

export default lesson
