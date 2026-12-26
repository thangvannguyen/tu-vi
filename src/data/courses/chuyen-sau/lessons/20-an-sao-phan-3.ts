import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'an-sao-phan-3',
  title: 'Tự an sao (3): tháng, ngày, giờ và các hạn', sub: 'Hoàn tất lá số, thêm sao lưu từng năm', i: 'timeline', min: 16,
  goals: ['An các sao theo tháng, ngày, giờ.', 'Ghi được đại hạn, tiểu hạn, nguyệt hạn.', 'Đặt đủ 9 sao lưu cho một năm.'],
  blocks: [
    { t: 'lead', x: 'Còn ba bước cuối: những sao nhỏ theo tháng ngày giờ, các hạn, và sao lưu cho năm muốn xem.' },
    { t: 'h', x: 'Bước 7: sao theo tháng, ngày, giờ', i: 'clock' },
    { t: 'table', head: ['Sao', 'Bắt đầu', 'Đếm'], rows: [
      ['Tả Phù', 'Thìn là tháng 1', 'Thuận đến tháng sinh'], ['Hữu Bật', 'Tuất là tháng 1', 'Nghịch đến tháng sinh'],
      ['Thiên Hình', 'Dậu là tháng 1', 'Thuận đến tháng sinh'], ['Thiên Riêu, Thiên Y', 'Sửu là tháng 1', 'Thuận đến tháng sinh. Hai sao luôn đồng cung'],
      ['Thiên Giải', 'Thân là tháng 1', 'Thuận đến tháng sinh'], ['Địa Giải', 'Mùi là tháng 1', 'Thuận đến tháng sinh'],
      ['Văn Xương', 'Tuất là giờ Tý', 'Nghịch đến giờ sinh'], ['Văn Khúc', 'Thìn là giờ Tý', 'Thuận đến giờ sinh'],
      ['Tam Thai', 'Cung Tả Phù là mùng 1', 'Thuận đến ngày sinh'], ['Bát Tọa', 'Cung Hữu Bật là mùng 1', 'Nghịch đến ngày sinh'],
      ['Ân Quang', 'Cung Văn Xương là mùng 1', 'Thuận đến ngày sinh, rồi lùi 1 cung'], ['Thiên Quý', 'Cung Văn Khúc là mùng 1', 'Nghịch đến ngày sinh, rồi lùi 1 cung'],
      ['Thai Phụ', 'Cung Văn Khúc', 'Thuận thêm 2 cung'], ['Phong Cáo', 'Cung Văn Khúc', 'Nghịch 2 cung'],
      ['Quốc Ấn', 'Cung Lộc Tồn là 1', 'Thuận đến cung thứ 9'], ['Đường Phù', 'Cung Lộc Tồn là 1', 'Nghịch đến cung thứ 8'],
      ['Đẩu Quân', 'Cung Thái Tuế là tháng 1', 'Nghịch đến tháng sinh, coi là giờ Tý, rồi thuận đến giờ sinh']
    ] },
    { t: 'kv', items: [['Thiên Thương, Thiên Sứ', 'Thương luôn ở Nô, Sứ luôn ở Ách.'], ['Thiên La, Địa Võng', 'La ở Thìn, Võng ở Tuất. Chỉ khi có Đà La ở đó thì mới là “lưới trời trói buộc”.']] },
    { t: 'note', tone: 'tip', title: 'Đối xứng để kiểm lại', items: ['Tả Hữu đối xứng qua trục Sửu Mùi. Tháng 1, 7 thì hai sao xung chiếu ở Thìn Tuất. Tháng 4 cùng ở Mùi, tháng 10 cùng ở Sửu.', 'Xương Khúc cũng đối xứng qua trục Sửu Mùi.'] },
    { t: 'h', x: 'Bước 8: các hạn', i: 'calendar' },
    { t: 'p', x: '**Đại hạn**: ghi số Cục ở cung Mệnh, mỗi cung kế tiếp cộng 10. Dương nam âm nữ đi thuận, âm nam dương nữ đi nghịch.' },
    { t: 'p', x: '**Tiểu hạn**: đặt tên Chi năm sinh vào cung khởi, rồi nam đi thuận, nữ đi nghịch.' },
    { t: 'table', head: ['Tuổi', 'Cung khởi tiểu hạn'], rows: [['Dần Ngọ Tuất', 'Thìn'], ['Thân Tý Thìn', 'Tuất'], ['Tỵ Dậu Sửu', 'Mùi'], ['Hợi Mão Mùi', 'Sửu']] },
    { t: 'example', i: 'target', title: 'Nữ tuổi Mão', x: 'Năm Mão ở cung Sửu. Nữ đi nghịch nên năm Thìn ở cung Tý, năm Tỵ ở cung Hợi.' },
    { t: 'fig', d: 'tieuHan', title: 'Tìm cung tiểu hạn' },
    { t: 'h3', x: 'Tháng, ngày, giờ' },
    { t: 'p', x: 'Tác giả chủ trương **không xem** mức này, chỉ giới thiệu cách tính.' },
    { t: 'table', head: ['Hạn', 'Cách tính'], rows: [
      ['Nguyệt hạn, cách 1', 'Cung tiểu hạn là tháng 1, đi thuận.'], ['Nguyệt hạn, cách 2', 'Từ cung tiểu hạn đếm nghịch đến tháng sinh, rồi thuận đến giờ sinh, đó là tháng 1. Đằng Sơn cho cách này hợp lý hơn với chuyển động của các sao.'],
      ['Nguyệt hạn, cách 3', 'Tháng 1 cố định ở Dần.'], ['Nhật hạn', 'Cung của tháng là ngày 1, đếm thuận.'], ['Thời hạn', 'Cung của ngày là giờ Tý, đếm thuận.']
    ] },
    { t: 'h', x: 'Bước 9: chín sao lưu', i: 'refresh' },
    { t: 'table', head: ['Sao lưu', 'Cách an theo năm xem hạn'], rows: [
      ['Lưu Thái Tuế', 'Ở cung mang tên Chi của năm. Năm Hợi thì ở Hợi.'], ['Lưu Tang Môn', 'Từ Lưu Thái Tuế tiến 2 cung. Thái Tuế ở Mùi thì Tang ở Dậu.'], ['Lưu Bạch Hổ', 'Đối cung với Lưu Tang Môn.'],
      ['Lưu Thiên Khốc', 'Ngọ là năm Tý, đếm nghịch đến năm hạn.'], ['Lưu Thiên Hư', 'Ngọ là năm Tý, đếm thuận đến năm hạn.'],
      ['Lưu Lộc Tồn', 'Theo Can của năm hạn, cùng bảng với Lộc Tồn.'], ['Lưu Kình, Lưu Đà', 'Hai bên Lưu Lộc Tồn, Kình trước, Đà sau.'], ['Lưu Thiên Mã', 'Theo Chi của năm hạn, cùng bảng với Thiên Mã. Năm Canh Thân thì ở Dần.']
    ] },
    { t: 'note', tone: 'info', x: 'Sách ghi lẫn ở đoạn so sánh rằng Thiên Mã cố định an theo Can. Đúng ra cả hai đều an theo Chi.' },
    { t: 'fig', d: 'saoLuu', title: 'Đặt sao lưu theo năm', wide: true },
    { t: 'h', x: 'Bảng tổng kết: sao nào theo dữ kiện nào', i: 'layers' },
    { t: 'table', head: ['Theo', 'Các sao'], rows: [
      ['**Can năm**', 'Vòng Bác Sĩ, Lộc Tồn, Kình Đà, Tứ Hóa, Quan Phúc, Khôi Việt, Lưu Hà, Thiên Trù, Lưu Niên Văn Tinh, Triệt, Quốc Ấn, Đường Phù'],
      ['**Chi năm**', 'Vòng Thái Tuế, Thiên Đức, Nguyệt Đức, Đào Hồng Hỷ, Thiên Mã, Long Phượng, Giải Thần, Tài Thọ, Cô Quả, Khốc Hư, Hoa Cái, Phá Toái, Kiếp Sát, Thiên Không'],
      ['**Can và Chi năm**', 'Tuần'], ['**Tháng**', 'Tả Hữu, Hình, Riêu, Thiên Y, Thiên Giải, Địa Giải'], ['**Ngày**', 'Thai Tọa, Quang Quý'], ['**Giờ**', 'Không Kiếp, Xương Khúc, Thai Phụ, Phong Cáo'],
      ['**Khác**', '14 chính tinh: Cục và ngày sinh. Vòng Tràng Sinh: Cục. Hỏa Linh: Chi năm và giờ sinh. Đẩu Quân: Chi năm, tháng và giờ sinh.']
    ] },
    { t: 'h', x: 'Kiểm bài', i: 'checkc' },
    { t: 'fig', d: 'anSao', o: { year: 1992, month: 8, day: 10, gio: 2, sex: 'nam' }, title: 'An sao tự động', wide: true, cap: 'Tự an lá số này trên giấy rồi so với hình. Đây là lá số giả định dùng tiếp trong các bài sau.' },
    { t: 'link', href: '#/cong-cu/an-sao', title: 'Mở công cụ An sao', x: 'Nhập ngày sinh của bạn.', i: 'stars' }
  ],
  remember: ['Tả Hữu theo tháng, Xương Khúc theo giờ.', 'Đại hạn khởi từ số Cục ở Mệnh.', 'Tiểu hạn: nam thuận, nữ nghịch.', 'Chín sao lưu: Tuế, Lộc, Mã, Tang Hổ, Khốc Hư, Kình Đà.']
}

export default lesson
