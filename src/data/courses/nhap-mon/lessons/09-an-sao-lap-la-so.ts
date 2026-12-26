import { CHI, GIO } from '@/domain/dia-chi'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'an-sao-lap-la-so',
  title: 'Bước đầu tiên: an sao để có lá số', sub: 'Nhập đúng thông tin, đổi giờ sinh trước 1975', i: 'pen', min: 9,
  goals: ['Biết những thông tin cần có để lập [[lá số]].', 'Đổi giờ đồng hồ sang 12 [[canh giờ]].', 'Biết khi nào phải trừ giờ sinh (người sinh trước 13/06/1975).', 'Biết cách xử lý khi giờ sinh không chắc chắn.'],
  blocks: [
    { t: 'lead', x: 'Muốn xem Tử Vi thì trước hết phải có lá số. Tin vui là người không chuyên **không cần học cách an sao bằng tay**: phần mềm làm việc đó trong vài giây. Việc của bạn là nhập **đúng** thông tin.' },
    { t: 'h', x: 'Không cần tự an sao', i: 'tool' },
    { t: 'p', x: 'An sao bằng tay mất nhiều thời gian, và các sách, các phái cũng không thống nhất hoàn toàn với nhau. Vì vậy cùng một ngày giờ sinh, các trang an sao khác nhau có thể cho ra lá số hơi khác nhau.' },
    { t: 'p', x: 'Sách gốc chọn trang an sao **tuvivietnam.vn** vì tác giả đối chiếu với nhiều sách xưa và thấy khớp nhiều. Công cụ an sao của trang này đã được so với lá số mẫu trong sách.' },
    { t: 'link', href: '#/cong-cu/an-sao', i: 'stars', title: 'Lập lá số ngay trên trang này', x: 'Nhập ngày giờ sinh **âm lịch**. Nếu chỉ biết ngày dương, đổi sang âm lịch trước, hoặc dùng tuvivietnam.vn (mục Phần mềm, Lá số Tử Vi).' },
    { t: 'h', x: 'Những thông tin cần nhập', i: 'steps' },
    { t: 'steps', items: [
      { t: 'Họ tên', x: 'Không bắt buộc. Điền thì sau này dễ tìm lại lá số đã lưu.' },
      { t: 'Giới tính', x: 'Nam hay nữ. Giới tính quyết định chiều đi của đại vận nên không được chọn nhầm.' },
      { t: 'Loại lịch', x: 'Chọn **dương lịch** hay **âm lịch**, rồi nhập ngày tháng năm **theo đúng loại lịch đã chọn**. Nhầm chỗ này là lá số sai hoàn toàn.' },
      { t: 'Ngày, tháng, năm sinh', x: 'Dương lịch: nhập số. Âm lịch: năm nhập bằng Can Chi (ví dụ Ất Mão). Vì Can Chi 60 năm lặp lại một lần, người trên 60 tuổi cần đánh dấu ô “lớn hơn 60 tuổi”.' },
      { t: 'Giờ sinh', x: 'Theo giờ đồng hồ, hoặc theo canh giờ (Tý, Sửu…) nếu nhập âm lịch. Người sinh trước 13/06/1975 cần xem phần đổi giờ bên dưới.' },
      { t: 'Năm xem hạn', x: 'Chọn năm muốn xem (năm nay, năm tới hay một năm đã qua). Các sao lưu, tiểu hạn, nguyệt hạn sẽ được tính theo năm này.' }
    ] },
    { t: 'h', x: '12 canh giờ', i: 'clock' },
    { t: 'p', x: 'Tử Vi chia một ngày thành 12 [[canh giờ]], mỗi canh 2 tiếng, gọi theo 12 [[Địa chi|Chi]]. Lưu ý: **giờ Tý bắt đầu từ 23h đêm hôm trước** — người sinh lúc 23h30 đã thuộc giờ Tý của ngày hôm sau.' },
    { t: 'fig', d: 'gioClock', o: { hour: 17, minute: 0 }, title: 'Đồng hồ canh giờ', cap: 'Nhập giờ đồng hồ để biết canh giờ. Thử nhập 17:00 — giờ nằm ngay ranh giới giữa Thân và Dậu.' },
    { t: 'table', head: ['Canh giờ', 'Giờ đồng hồ', 'Canh giờ', 'Giờ đồng hồ'], rows: [0, 1, 2, 3, 4, 5].map((i) => [CHI[i], GIO[i].text, CHI[i + 6], GIO[i + 6].text]) },
    { t: 'note', tone: 'warn', title: 'Sinh sát ranh giới giữa hai canh giờ', x: 'Nếu giờ sinh nằm gần mốc giờ lẻ (1h, 3h, 5h… 23h), hãy **lập cả hai lá số** của hai canh giờ liền kề rồi đối chiếu với thực tế để chọn lá đúng hơn. Ví dụ sinh lúc 17h: xem cả giờ Thân (15–17h) và giờ Dậu (17–19h). Lý do: 6 giờ tối mùa hè trời còn sáng, mùa đông đã tối, đồng hồ không luôn khớp với giờ tự nhiên.' },
    { t: 'h', x: 'Người sinh trước 13/06/1975: phải đổi giờ', i: 'clockrev' },
    { t: 'p', x: 'Giờ ghi trên giấy là **giờ đồng hồ** do con người quy ước, còn Tử Vi dùng **giờ tự nhiên** theo mặt trời. Hiện nay Việt Nam dùng múi giờ GMT+7, nhưng trước 13/06/1975 nước ta đã đổi múi giờ nhiều lần. Ai sinh trong những giai đoạn đó phải **trừ bớt** giờ đồng hồ trước khi an sao:' },
    { t: 'table', head: ['Giai đoạn (dương lịch)', 'Miền Nam', 'Miền Bắc'], rows: [
      ['01/01/1943 – 31/03/1945 (25/11 Nhâm Ngọ – 18/2 Ất Dậu)', 'Trừ 1 giờ', 'Trừ 1 giờ'],
      ['01/04/1945 – 31/03/1947 (19/2 Ất Dậu – 11/3 Đinh Hợi)', 'Trừ 2 giờ', 'Không đổi'],
      ['01/04/1947 – 30/06/1955 (12/3 Đinh Hợi – 11/5 Ất Mùi)', 'Trừ 1 giờ', 'Tùy vùng — sách không nói rõ, nên lập cả hai lá số (có trừ và không trừ) để so'],
      ['01/01/1960 – 13/06/1975 (3/12 Kỷ Hợi – 4/5 Ất Mão)', 'Trừ 1 giờ', 'Chỉ trừ 1 giờ trong khoảng 01/01/1960 – 31/12/1967'],
      ['Sau 13/06/1975', 'Không đổi', 'Không đổi']
    ], cap: 'Trong ngoặc là ngày âm lịch. Từ 01/07/1955 đến 31/12/1959 sách không nhắc đến. Ví dụ: sinh 4h20 sáng năm 1944 → dùng 3h20 để an sao. Sau khi trừ mà rơi đúng mốc giờ lẻ (18h trừ 1 còn 17h) thì vẫn phải lập hai lá số.' },
    { t: 'fig', d: 'doiGio', title: 'Công cụ: có cần đổi giờ không?', cap: 'Nhập ngày sinh dương lịch, giờ sinh và miền để biết giờ dùng khi an sao.' },
    { t: 'p', x: 'Người sinh ở nước ngoài thì dùng giờ địa phương nơi sinh (áp dụng cho các nước ở Bắc bán cầu).' },
    { t: 'h', x: 'Khi giờ sinh không chắc chắn', i: 'alert' },
    { t: 'p', x: 'Giờ sinh “chính xác” trên giấy tờ vẫn có thể sai: cha mẹ nhớ nhầm sau nhiều năm, hoặc người ghi giấy chứng sinh làm xong mọi việc (tắm bé, lau tay…) rồi mới nhìn đồng hồ, có khi lệch cả một canh giờ.' },
    { t: 'example', i: 'eye', title: 'Kiểm tra bằng thực tế', x: ['Cách làm: lập lá số, đọc thử tính cách và những sự kiện đã qua. Nếu **sai nhiều**, rất có thể giờ sinh có vấn đề — hãy thử lá số của canh giờ liền trước hoặc liền sau. Tác giả kể có trường hợp giấy ghi 9h30 (giờ Tỵ) nhưng lá số giờ Tỵ sai hẳn, còn lá số giờ Thìn lại khớp với thực tế.', 'Một chuyện khác: người mẹ xem cho con gái ngoan, giỏi, thành đạt sớm, mà lá số lập ra lại rất xấu. Tác giả nói chắc không phải lá số này, chị giận: “Em là mẹ, em sinh ra sao em không nhớ được”. Ít lâu sau chị tìm thấy tờ giấy ghi giờ sinh khác, lập lại lá số thì rất đúng.'] },
    { t: 'p', x: '[Bài #](#/hoc/nhap-mon/nguyen-tac-14-buoc) sẽ hướng dẫn chi tiết cách **kiểm tra lá số đúng hay sai** (Bước 1 trong 14 bước luận giải).' },
    { t: 'link', href: '#/cong-cu/canh-gio', i: 'clock', title: 'Mở công cụ Canh giờ & Thân cư', x: 'Đổi giờ đồng hồ sang canh giờ và xem Thân cư cung nào.' }
  ],
  remember: ['Người không chuyên không cần an sao bằng tay — dùng phần mềm, nhưng phải nhập đúng.', 'Chọn đúng loại lịch (dương/âm) và nhập ngày tháng theo đúng loại đó.', 'Giờ Tý bắt đầu từ 23h đêm hôm trước.', 'Sinh trước 13/06/1975 có thể phải trừ 1–2 giờ.', 'Sinh sát mốc giờ lẻ → lập hai lá số và đối chiếu với thực tế.']
}

export default lesson
