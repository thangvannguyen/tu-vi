import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'than-cu-tam-phuong',
  title: 'Thân cư, xung chiếu, tam hợp, nhị hợp', sub: 'Biết Thân ở đâu và nhìn một cung qua “tam phương tứ chính”', i: 'target', min: 10,
  goals: ['Phân biệt “Thân cư” với “cung Thân”.', 'Tìm Thân cư theo giờ sinh và biết ý nghĩa của nó.', 'Nhận ra cung [[xung chiếu]], [[tam hợp]], [[nhị hợp]] của một cung bất kỳ.', 'Thuộc hành của 4 bộ tam hợp Chi.'],
  blocks: [
    { t: 'lead', x: 'Hai kỹ năng nhỏ nhưng dùng mãi: biết **Thân** của một người nằm ở đâu, và biết khi xem một cung thì phải **nhìn thêm những cung nào**.' },
    { t: 'h', x: 'Hai chữ “Thân” khác nhau', i: 'info' },
    { t: 'compare', cols: [
      { t: 'Thân cư (Thân – Mệnh)', i: 'user', tone: 'gold', items: ['Là “phần sau” của bổn mạng, quan trọng từ khoảng 3x tuổi trở đi.', 'Chỉ có thể nằm ở **một trong 6 cung**: Mệnh, Phúc, Quan, Di, Tài, Phối.', 'Phụ thuộc vào **giờ sinh**.'] },
      { t: 'Cung Thân (Chi Thân)', i: 'grid', tone: 'blue', items: ['Là tên một ô trên lá số — Chi thứ 9.', 'Vị trí cố định: nằm giữa Mùi và Dậu, góc trên bên phải.', 'Không liên quan đến giờ sinh.'] }
    ] },
    { t: 'h', x: 'Thân cư cung nào? Nhìn giờ sinh là biết', i: 'clock' },
    { t: 'p', x: 'Thân chỉ cư ở các cung **thứ lẻ** tính từ Mệnh: Mệnh (1), Phúc (3), Quan (5), Di (7), Tài (9), Phối (11). Giờ Tý và Ngọ ứng với Mệnh, rồi cứ qua một canh giờ thì Thân dời sang cung kế tiếp:' },
    { t: 'table', head: ['Giờ sinh', 'Thân cư', 'Nét tính cách thường thấy'], rows: [
      ['Tý, Ngọ (23–1h, 11–13h)', 'Mệnh', 'Tiền vận và hậu vận tương tự nhau, ít thay đổi lớn.'],
      ['Sửu, Mùi (1–3h, 13–15h)', 'Phúc Đức', 'Rất quan tâm dòng họ; nhiều chuyện tốt xấu đến như do phúc phần định, không hẳn do mình cố gắng hay lựa chọn.'],
      ['Dần, Thân (3–5h, 15–17h)', 'Quan Lộc', 'Siêng năng, ham làm, có trách nhiệm; không chịu ngồi yên.'],
      ['Mão, Dậu (5–7h, 17–19h)', 'Thiên Di', 'Thích đi, thích xê dịch, ở nhà lâu không chịu được. Đi có lợi hay không thì xem cung Di.'],
      ['Thìn, Tuất (7–9h, 19–21h)', 'Tài Bạch', 'Thích kiếm tiền vì thấy mình có giá trị khi làm ra tiền — không có nghĩa là giàu hay keo kiệt.'],
      ['Tỵ, Hợi (9–11h, 21–23h)', 'Phu Thê', 'Đặt hạnh phúc gia đình lên trên tiền bạc, công danh. Hôn nhân đẹp hay không thì xem cung Phối.']
    ] },
    { t: 'fig', d: 'gioClock', o: { hour: 8, minute: 15 }, title: 'Thử: nhập giờ sinh để biết Thân cư', cap: 'Đồng hồ đổi giờ sinh sang canh giờ và cho biết Thân cư cung nào.' },
    { t: 'example', i: 'bulb', title: 'Dùng Thân cư để “dò” giờ sinh', x: 'Ai không nhớ rõ giờ sinh, chỉ biết khoảng “sáng sớm” hay “chiều tối”, có thể đối chiếu tính cách với bảng trên để khoanh vùng canh giờ. Sau đó vẫn phải lập 2–3 lá số của các canh giờ liền nhau và kiểm tra thực tế để chọn lá đúng nhất.' },
    { t: 'h', x: 'Tam phương tứ chính: xem một cung phải nhìn bốn cung', i: 'target' },
    { t: 'p', x: 'Khi luận một cung, không bao giờ chỉ nhìn riêng nó. Phải xem cả [[tam phương tứ chính]]: **chính cung**, **cung xung chiếu** và **hai cung tam hợp**. Ví dụ xem cung Mệnh thì nhìn Mệnh, Di (chiếu), Tài và Quan (tam hợp).' },
    { t: 'fig', d: 'tamPhuong', o: { start: 3, menh: 3 }, title: 'Bấm một cung để thấy tam phương tứ chính của nó', cap: 'Chính cung ảnh hưởng 100%, cung xung chiếu 80%, hai cung tam hợp mỗi cung 60% — các con số này dùng khi chấm điểm ([bài #](#/hoc/nhap-mon/cham-diem-la-so)).' },
    { t: 'h3', x: 'Xung chiếu — đối xứng qua tâm lá số' },
    { t: 'p', x: 'Sáu cặp: **Tý – Ngọ, Sửu – Mùi, Dần – Thân, Mão – Dậu, Thìn – Tuất, Tỵ – Hợi**. Mẹo: hai Chi cách nhau đúng 6.' },
    { t: 'h3', x: 'Tam hợp — tam giác đều trên lá số' },
    { t: 'p', x: 'Bốn bộ, đọc theo thứ tự quen thuộc: **Hợi Mão Mùi, Thân Tý Thìn, Dần Ngọ Tuất, Tỵ Dậu Sửu**. Hành của cả bộ chính là hành của **Chi đứng giữa**:' },
    { t: 'note', tone: 'key', title: 'Phải thuộc lòng — dùng để chấm đại vận', items: ['Hợi Mão Mùi = hành của Mão = **Mộc**', 'Thân Tý Thìn = hành của Tý = **Thủy**', 'Dần Ngọ Tuất = hành của Ngọ = **Hỏa**', 'Tỵ Dậu Sửu = hành của Dậu = **Kim**'] },
    { t: 'p', x: 'Không có bộ tam hợp nào hành Thổ: 12 Chi chia thành 4 bộ mà có 5 hành, nên phải dư một. Hành dư ra là **Thổ**, vì Thổ là trung tâm sinh ra bốn hành kia.' },
    { t: 'fig', d: 'chiWheel', o: { mode: 'tamhop' }, title: 'Bốn bộ tam hợp trên vòng Chi' },
    { t: 'h3', x: 'Nhị hợp — đối xứng qua trục dọc' },
    { t: 'p', x: 'Sáu cặp: **Tý – Sửu, Dần – Hợi, Mão – Tuất, Thìn – Dậu, Tỵ – Thân, Ngọ – Mùi**. Nhị hợp ít quan trọng, biết để tham khảo.' },
    { t: 'note', tone: 'tip', title: 'Tự luyện', x: 'Vẽ lá số trống ra giấy. Chỉ vào một ô bất kỳ và tự hỏi: cung chiếu là gì? hai cung tam hợp là gì? Rồi kiểm tra bằng sơ đồ phía trên. Lặp lại đến khi trả lời nhanh và đúng.' }
  ],
  remember: ['Thân cư chỉ ở 6 cung: Mệnh, Phúc, Quan, Di, Tài, Phối — theo giờ sinh.', 'Tý/Ngọ → Mệnh; Sửu/Mùi → Phúc; Dần/Thân → Quan; Mão/Dậu → Di; Thìn/Tuất → Tài; Tỵ/Hợi → Phối.', 'Xem một cung = chính cung + xung chiếu + hai cung tam hợp.', 'Hợi Mão Mùi Mộc; Thân Tý Thìn Thủy; Dần Ngọ Tuất Hỏa; Tỵ Dậu Sửu Kim.']
}

export default lesson
