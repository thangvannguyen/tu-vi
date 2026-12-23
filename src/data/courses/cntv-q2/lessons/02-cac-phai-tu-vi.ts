import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cac-phai-tu-vi',
  title: 'Nguồn gốc, các phái và sách cổ', sub: 'Vì sao hai thầy có thể xem khác nhau', i: 'layers', min: 13,
  goals: ['Kể được Tử Vi từ đâu ra và chia thành những phái nào.', 'Biết các sách cổ khác nhau ở điểm nào.', 'Không rối khi gặp hai cách an sao khác nhau.'],
  blocks: [
    { t: 'lead', x: 'Bài này đọc để biết, “cưỡi ngựa xem hoa” là đủ. Môn nào truyền qua nghìn năm cũng có chỗ sai lệch, và điều đó **không ảnh hưởng lớn** đến việc bạn học.' },
    { t: 'h', x: 'Từ Trần Đoàn đến Việt Nam', i: 'timeline' },
    { t: 'steps', items: [
      { t: 'Thế kỷ 10, đời Tống', x: 'Trần Đoàn, hiệu Hy Di, được coi là tổ sư. Sau 30 năm học Dịch, ông dựa trên Dịch lý và Tam giáo để lập ra môn Tử Vi.' },
      { t: 'Năm 1257', x: 'Đời vua Trần Thái Tông, Hoàng Bính đem sách Tử Vi sang Việt Nam. Từ đó Tử Vi Việt Nam có những bước tiến riêng.' },
      { t: 'Đến giữa thế kỷ 17', x: 'Ở Trung Quốc, môn này đã chia thành ba phái rõ rệt.' },
      { t: 'Ngày nay', x: 'Hồng Kông, Đài Loan và Việt Nam mỗi nơi có trọng tâm khác nhau.' }
    ] },
    { t: 'note', tone: 'info', title: 'Các dãy sao được đặt ra thế nào?', x: 'Theo sách Tử Vi Toàn Khoa, Trần Đoàn lấy 36 thiên cương và 72 địa sát có sẵn, thêm mặt trăng, mặt trời, rồi xếp thành 31 dãy: 23 dãy theo năm, 3 theo tháng, 2 theo ngày, 3 theo giờ. An Mệnh khởi từ **Dần** vì Dịch nói “trời mở ở Tý, đất mở ở Sửu, người sinh ở Dần”. Sách in “36 thiên can”, có lẽ là thiên cương. Tác giả cũng nhận mình không hiểu rõ phần này.' },
    { t: 'h', x: 'Các phái', i: 'users' },
    { t: 'table', head: ['Phái', 'Gốc', 'Đặc điểm'], rows: [
      ['Triệu Gia', 'Con cháu nhà Tống', 'Được coi là chính phái'],
      ['Hà Lạc', 'Học trò Trần Đoàn đi về phía Bắc', 'Ít truyền rộng, giữ bí quyết nên lâu ngày mất gốc'],
      ['Âm Dương', 'Học trò Trần Đoàn đi về phía Nam', 'Để lại bộ Tử Vi Âm Dương Chính Nghĩa'],
      ['Trung Châu', 'Được tin là một nhánh của Nam phái', 'Coi trọng Tuần Triệt. Tử Vi Hồng Kông theo nhiều'],
      ['Mân', 'Được tin là một nhánh của Bắc phái, đã đổi cách khởi đại hạn từ Mệnh như Nam phái', 'Tử Vi Đài Loan theo phái này']
    ] },
    { t: 'compare', cols: [
      { t: 'Tử Vi Việt Nam', i: 'star', tone: 'jade', items: ['Rất coi trọng Tuần Triệt.', 'Dùng nhiều phụ tinh.'] },
      { t: 'Tử Vi Đài Loan', i: 'cycle', tone: 'blue', items: ['Ít chú ý Tuần Triệt.', 'Coi trọng Tứ Hóa.'] }
    ] },
    { t: 'h', x: 'Chín bộ sách cổ', i: 'course' },
    { t: 'p', x: 'Phần này tóm từ bài khảo cứu của Yên Tử cư sĩ Trần Đại Sỹ mà sách trích lại. Năm bộ đầu được coi là **chính thư**, bốn bộ sau là **tạp thư**.' },
    { t: 'table', head: ['Sách', 'Ai soạn', 'Số sao'], rows: [
      ['Tử Vi Chính Nghĩa', 'Hy Di truyền cho Tống Thái Tổ Triệu Khuông Dẫn', '93'],
      ['Triệu Thị Minh Thuyết Tử Vi Kinh', 'Con cháu nhà Tống giảng rộng bộ trên. Đây là bộ sang Việt Nam năm 1257', '93'],
      ['Đông A Di Sự', 'Sách ghi học thuật đời Trần, có phần Tử Vi. Do Huệ Túc phu nhân, Đoàn Nhữ Hài và Trần Nguyên Đán nối nhau chép', '93, nhưng lá số thực hành bỏ 5 sao cố định'],
      ['Tử Vi Đại Toàn', 'Văn thần nhà Thanh chép gộp các sách, không nghiên cứu thêm', '93, coi sách an khác là tạp thư'],
      ['Tử Vi Đẩu Số Toàn Thư', 'La Hồng Tiên đời Minh soạn gọn. Ông Vũ Tài Lục có dịch một phần ngắn', '85, thiếu Đào Hoa, Phá Toái, Kiếp Sát, Cô Quả, Lưu Hà'],
      ['Tử Vi Âm Dương Chính Nghĩa, Bắc tông', 'Lã Ngọc Thiềm và Bắc phái', '104'],
      ['Tử Vi Âm Dương Chính Nghĩa, Nam tông', 'Ma Y đời Tống, Nam phái bổ sung', '128'],
      ['Tử Vi Thiển Thuyết', 'Lưu Bá Ôn đời Minh', '128, thêm một số sao lạ lấy từ truyện thần tiên như Nam Cực, Cửu Thiên Huyền Nữ'],
      ['Lịch Số Tử Vi Toàn Thư', 'Hứa Quang Hy đời Minh', 'Như bộ trên nhưng an sao ngược']
    ] },
    { t: 'h3', x: '93 sao trong chính thư gồm những gì?' },
    { t: 'kv', items: [
      ['Chính tinh', 'Chòm Tử Vi 6 sao, chòm Thiên Phủ 8 sao.'],
      ['Chòm Thái Tuế, 5 sao', 'Thái Tuế, Tang Môn, Điếu Khách, Bạch Hổ, Quan Phù.'],
      ['Chòm Lộc Tồn, 17 sao', 'Lộc Tồn, Kình Dương, Đà La, Quốc Ấn, Đường Phù và 12 sao vòng Bác Sĩ.'],
      ['Chòm Tràng Sinh', '12 sao.'],
      ['Theo tháng, 7 sao', 'Tả Phù, Hữu Bật, Tam Thai, Bát Tọa, Thiên Hình, Thiên Riêu, Đẩu Quân.'],
      ['Theo giờ, 8 sao', 'Văn Xương, Văn Khúc, Ân Quang, Thiên Quý, Thai Phụ, Phong Cáo, Thiên Không, Địa Kiếp.'],
      ['Tứ Hóa', '4 sao: Lộc, Quyền, Khoa, Kỵ.'],
      ['Theo Chi năm sinh, 17 sao', 'Long Trì, Phượng Các, Thiên Đức, Nguyệt Đức, Hồng Loan, Đào Hoa, Thiên Hỷ, Thiên Mã, Hoa Cái, Phá Toái, Kiếp Sát, Cô Thần, Quả Tú, Hỏa Tinh, Linh Tinh, Thiên Khốc, Thiên Hư.'],
      ['Theo Can năm sinh, 5 sao', 'Lưu Hà, Thiên Khôi, Thiên Việt, Tuần, Triệt.'],
      ['Cố định, 4 sao', 'Thiên Thương luôn ở cung Nô, Thiên Sứ ở cung Ách, Thiên La ở Thìn, Địa Võng ở Tuất.']
    ] },
    { t: 'p', x: 'Bắc tông thêm Thiên Tài, Thiên Thọ, Thiên Trù, Thiên Y, Thiên Giải, Địa Giải, Giải Thần, Lưu Niên Văn Tinh, Thiên Quan, Thiên Phúc. Nam tông thêm hơn hai chục sao nữa và nâng vòng Thái Tuế lên đủ 12 sao.' },
    { t: 'h', x: 'Khác nhau ở cách an và xem hạn', i: 'refresh' },
    { t: 'table', head: ['Điểm khác', 'Chính thư', 'Tạp thư hoặc Nam phái'], rows: [
      ['Đại hạn đầu tiên', 'Từ lúc sinh đến số Cục là hạn ở Mệnh. Đại hạn thứ nhất đóng ở Phụ Mẫu hoặc Huynh Đệ', 'Đại hạn thứ nhất ở ngay cung Mệnh. **Ngày nay đa số theo cách này**'],
      ['Khôi Việt, tuổi Canh', 'Khôi ở Sửu, Việt ở Mùi', 'Khôi ở Dần, Việt ở Ngọ'],
      ['Khoa và Kỵ, tuổi Canh', 'Khoa theo Thiên Đồng, Kỵ theo Thái Âm', 'Khoa theo Thái Âm, Kỵ theo Thiên Đồng'],
      ['Vòng Tràng Sinh', 'Khởi ở Dần Thân Tỵ Hợi', 'Có sách khởi cả ở Tý Ngọ Mão Dậu'],
      ['Sao lưu', '27 sao: vòng Lộc Tồn 15 sao, Khôi Việt, Mã, Khốc Hư, 5 sao vòng Thái Tuế, Xương Khúc', 'Thêm vòng Tràng Sinh 12 sao và nhiều sao nhỏ như Thiên Ách, Huyết Nhận, Ngũ Quỷ']
    ], cap: 'Tuổi Canh: Hóa Lộc theo Thái Dương, Hóa Quyền theo Vũ Khúc thì hai bên giống nhau.' },
    { t: 'h', x: 'Bao nhiêu sao thì đủ?', i: 'filter' },
    { t: 'p', x: 'Theo Đằng Sơn trong Tử Vi Hoàn Toàn Khoa Học, gốc của Tử Vi là **14 chính tinh và Tứ Hóa**. Lộc, Quyền, Khoa, Kỵ ứng với xuân, hạ, thu, đông. Mọi sao khác là cành lá.' },
    { t: 'p', x: 'Ở đầu bên kia, Liễu Vô cư sĩ của Đài Loan bỏ gần hết phụ tinh, chỉ giữ **28 sao**: 14 chính tinh, Tả Hữu, Xương Khúc, Khôi Việt, 6 sát tinh, Hóa Lộc và Hóa Kỵ. Khi xem hạn, ông chỉ dùng Tứ Hóa lưu. Đằng Sơn không đồng ý, tác giả sách này cũng vậy, vì bỏ như thế là quá nhiều.' },
    { t: 'note', tone: 'key', title: 'Vậy theo ai?', x: 'Nghìn năm qua, không ai tìm lại được bản gốc. Tác giả chọn điều **thực tế**: học một hệ, áp dụng, thấy đúng nhiều hơn sai thì giữ. Khóa này theo cách của Tử Vi Việt Nam. Đừng trộn cách an của phái này với cách luận của phái kia.' }
  ],
  remember: ['Tổ sư là Trần Đoàn, đời Tống. Sang Việt Nam năm 1257.', 'Chính thư có 93 sao.', 'Khác nhau rõ nhất: tuổi Canh, đại hạn đầu tiên.', '14 chính tinh và Tứ Hóa là gốc.']
}

export default lesson
