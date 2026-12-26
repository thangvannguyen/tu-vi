import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'than-cu-gio-sinh',
  title: 'Thân cư đâu, và cách dò lại giờ sinh', sub: 'Giờ không chắc, tháng nhuận, sinh trước 13/6/1975', i: 'clock', min: 11,
  goals: ['Suy ra Thân cư từ giờ sinh và ngược lại.', 'Biết cách dò giờ khi chỉ nhớ mang máng.', 'Xử lý được tháng nhuận và giờ sinh trước 1975.'],
  blocks: [
    { t: 'lead', x: 'Sai giờ sinh là sai cả lá số. May mắn là cung Thân phụ thuộc trực tiếp vào giờ sinh, nên ta dùng chính nó để **kiểm tra ngược** xem giờ có đúng người không.' },
    { t: 'note', tone: 'warn', title: 'Hai chữ “Thân” khác nhau', x: '**Thân** trong cặp Mệnh – Thân thì di chuyển, đóng chung với 1 trong 6 cung. **Cung Thân** là ô mang Chi Thân, nằm giữa Mùi và Dậu, cố định.' },
    { t: 'h', x: 'Bảng Thân cư theo giờ', i: 'user' },
    { t: 'p', x: 'Thân chỉ cư ở các cung **lẻ** tính từ Mệnh: 1 Mệnh, 3 Phúc, 5 Quan, 7 Di, 9 Tài, 11 Phối. Giờ Tý/Ngọ ứng với Mệnh, mỗi canh giờ tiếp theo dời sang cung lẻ kế tiếp.' },
    { t: 'table', head: ['Giờ sinh', 'Thân cư', 'Nét nổi bật'], rows: [
      ['Tý, Ngọ (11–1 giờ)', 'Mệnh', 'Nửa đầu và nửa sau cuộc đời tốt xấu gần như nhau, ít thay đổi lớn.'],
      ['Sửu, Mùi (1–3 giờ)', 'Phúc', 'Rất quan tâm dòng họ; nhiều việc xảy đến như do phúc phần định sẵn.'],
      ['Dần, Thân (3–5 giờ)', 'Quan', 'Siêng năng, trách nhiệm, không chịu ngồi yên.'],
      ['Mão, Dậu (5–7 giờ)', 'Di', 'Thích đi, ở nhà lâu là bứt rứt.'],
      ['Thìn, Tuất (7–9 giờ)', 'Tài', 'Coi việc kiếm tiền là thước đo giá trị bản thân.'],
      ['Tỵ, Hợi (9–11 giờ)', 'Phối', 'Đặt hạnh phúc gia đình lên trên tiền bạc, công danh.']
    ] },
    { t: 'note', tone: 'info', x: 'Thân cư Tài chỉ nói người đó *thích* kiếm tiền, không nói họ kiếm được nhiều hay keo kiệt.' },
    { t: 'h', x: 'Dò giờ sinh theo 3 bước', i: 'search' },
    { t: 'steps', items: [
      { t: 'Khoanh vùng', x: 'Hỏi người nhà: sáng, trưa, xế chiều hay tối. Chọn 2–3 canh giờ liền nhau.' },
      { t: 'So Thân cư với tính người', x: 'Ham việc, thích đi, coi trọng gia đình hay coi trọng tiền? Loại bớt canh giờ không khớp.' },
      { t: 'Lập 2–3 lá số để đối chiếu', x: 'So tính cách và những việc lớn đã xảy ra. Lá số khớp quá khứ và hiện tại nhất là lá số đúng.' }
    ] },
    { t: 'link', href: '#/cong-cu/canh-gio', i: 'clock', title: 'Công cụ canh giờ', x: 'Đổi giờ đồng hồ sang canh giờ và xem Thân cư.' },

    { t: 'h', x: 'Sinh trước 13/6/1975: phải chỉnh giờ', i: 'hourglass' },
    { t: 'p', x: 'Giờ ghi trong giấy là giờ hành chính. Tử Vi cần **giờ tự nhiên**, mà Việt Nam từng đổi múi giờ nhiều lần.' },
    { t: 'table', head: ['Ngày sinh (dương lịch)', 'Chỉnh', 'Lưu ý vùng'], rows: [
      ['1/1/1943 – 31/3/1945', 'Trừ 1 giờ', ''],
      ['1/4/1945 – 31/3/1947', 'Trừ 2 giờ', 'Chỉ miền Nam; miền Bắc giữ nguyên.'],
      ['1/4/1947 – 30/6/1955', 'Trừ 1 giờ', 'Miền Bắc tùy vùng, nên thử cả hai lá số.'],
      ['1/1/1960 – 13/6/1975', 'Trừ 1 giờ', 'Miền Bắc từ 1/1/1968 không cần chỉnh.'],
      ['Sau 13/6/1975', 'Giữ nguyên', '']
    ] },
    { t: 'fig', d: 'doiGio', title: 'Thử đổi giờ', cap: 'Nhập ngày giờ sinh để biết giờ dùng xem Tử Vi.' },
    { t: 'p', x: 'Sinh ở nước ngoài thì dùng **giờ nơi sinh**, miễn là thuộc Bắc bán cầu.' },

    { t: 'h', x: 'Sinh tháng nhuận âm lịch', i: 'calendar' },
    { t: 'p', x: 'Có hai cách tính. Ví dụ sinh 18 tháng 6 nhuận:' },
    { t: 'compare', cols: [
      { t: 'Cách 1: chia ở ngày 15', i: 'calc', tone: 'blue', items: ['Trước ngày 15 giữ nguyên tháng, sau ngày 15 tính sang tháng sau.', 'Thành 18 tháng 7.'] },
      { t: 'Cách 2: giữ nguyên', i: 'check', tone: 'jade', items: ['Không phân biệt nhuận hay không.', 'Vẫn là 18 tháng 6. Tác giả nghiêng về cách này.'] }
    ] },
    { t: 'note', tone: 'tip', x: 'Tác giả nói rõ là chưa kiểm chứng đủ nhiều. Cách an toàn: lập cả hai lá số rồi xem lá nào khớp thực tế hơn.' }
  ],
  remember: ['Thân cư: Tý Ngọ Mệnh, Sửu Mùi Phúc, Dần Thân Quan, Mão Dậu Di, Thìn Tuất Tài, Tỵ Hợi Phối.', 'Giờ không chắc thì lập 2–3 lá số liền canh để so với đời thật.', 'Sinh trước 13/6/1975 phải kiểm tra việc chỉnh giờ.', 'Tháng nhuận: thử cả hai cách tính.']
}

export default lesson
