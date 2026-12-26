import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'luan-mau',
  title: 'Luận mẫu một lá số', sub: 'Đi hết các bước với một lá số giả định', i: 'pen', min: 18,
  goals: ['Thấy 14 bước nối với nhau ra sao.', 'Tập nói thành lời thay vì liệt kê sao.', 'Biết dừng ở mức vừa đủ.'],
  blocks: [
    { t: 'lead', x: 'Trong sách, tác giả luận lá số của người thật. Bài này dùng một **ngày sinh tự đặt ra** để giữ riêng tư: nữ, ngày 21 tháng 3 âm lịch, năm Mậu Thìn (1988), giờ Mùi.' },
    { t: 'fig', d: 'anSao', o: { year: 1988, month: 3, day: 21, gio: 7, sex: 'nu', fixed: true }, title: 'Lá số dùng trong bài', wide: true, cap: 'Bấm vào từng cung để xem đủ sao.' },
    { t: 'h', x: 'Phần nền (bước 1 đến 6)', i: 'steps' },
    { t: 'kv', items: [
      ['Kiểm tra lá số', 'Lá số giả định nên bỏ qua. Với người thật, đây là việc đầu tiên.'],
      ['Âm dương', 'Tuổi dương, cung Mệnh ở Dậu là cung âm: nghịch lý, đời cần tự xoay xở thêm.'],
      ['Cục và Mệnh', 'Mộc Tam Cục, mạng Mộc (Đại Lâm Mộc): cùng hành, hợp với môi trường.'],
      ['Nơi Mệnh đóng', 'Hàng Mộc không có Dậu nên bỏ qua. Dậu thuộc Tứ Bại: giao thiệp rộng.'],
      ['Vòng Thái Tuế', 'Mệnh có Tử Phù, thuộc nhóm khôn ngoan, dễ lấn lướt. Có Nguyệt Đức nên sống đúng mực thì được đỡ.'],
      ['Vòng Tràng Sinh', 'Mệnh ở Quan Đới: muốn có vị trí, đời có lúc thịnh lúc suy xen nhau.']
    ] },
    { t: 'h', x: 'Toàn cảnh (bước 7)', i: 'eye' },
    { t: 'p', x: 'Hầu hết chính tinh đều sáng, không cung nào hãm. Mệnh Thái Âm miếu, Tài Thái Dương miếu, Quan Thiên Lương đắc: bộ **Nhật Nguyệt cùng sáng** thêm Cơ Nguyệt Đồng Lương. Chỗ cần xem kỹ là Phối (có Hóa Kỵ) và Điền, Quan (bị Triệt).' },
    { t: 'h', x: 'Các cung chính (bước 8)', i: 'target' },
    { t: 'example', i: 'c_menh', title: 'Mệnh: khoảng 8/10', x: ['Thái Âm miếu, có Hóa Quyền và Đào Hoa: tinh tế, có duyên, mềm bên ngoài mà quyết ở bên trong.', 'Tài và Quan chiếu về có Thái Dương miếu, Lộc Tồn, Thiên Khôi: thông minh, được tin cậy. Đối cung có Văn Xương nhưng cũng có Thiên Riêu, nên giữ chừng mực trong giao tiếp.'] },
    { t: 'example', i: 'c_phuc', title: 'Thân cư Phúc: khoảng 7/10', x: ['Quan tâm nhiều đến họ hàng, gốc rễ. Cự Môn đắc có Văn Khúc, Thiên Hình: nói năng có lý, hợp dạy học, tư vấn, luật.', 'Có Tuần: phần sáng của Cự Môn bị giảm một ít, bù lại lời lẽ cũng bớt gắt. Về sau nên giữ lời.'] },
    { t: 'example', i: 'c_tai', title: 'Tài: khoảng 8/10', x: ['Thái Dương miếu với Lộc Tồn: kiếm tiền đàng hoàng, biết để dành.', 'Có Thiên Không và Linh Tinh: tiền có lúc ra bất ngờ. Nên có quỹ dự phòng, tránh dồn vào một chỗ.'] },
    { t: 'example', i: 'c_quan', title: 'Quan: khoảng 6,5/10', x: ['Thiên Lương đắc với Thiên Khôi, Quốc Ấn: hợp giáo dục, y tế, hành chính, việc cần uy tín.', 'Bị Triệt: khởi đầu chậm, dễ phải đổi hướng một lần. Nhật Nguyệt chiếu về nên về sau khá hơn.'] },
    { t: 'example', i: 'c_phoi', title: 'Phối: khoảng 5/10', x: ['Thiên Cơ đắc nhưng có Hóa Kỵ và Hỏa Tinh: hay nghĩ nhiều, dễ nóng vì chuyện nhỏ.', 'Có Thiên Việt đỡ. Nói sớm, nói nhẹ khi mới vướng là cách hóa giải thiết thực nhất.'] },
    { t: 'h', x: 'Lục sát và Tứ Hóa (bước 9, 10)', i: 'cycle' },
    { t: 'ul', items: ['Kình Dương, Địa Kiếp ở Tử (Ngọ); Đà La, Địa Không ở Ách (Thìn). Hai cung này không chiếu nhau, nhưng **cùng hội về Điền (Tý) và Phụ (Tuất)**: ở đó mới đủ cặp. Điền cần kỹ giấy tờ nhà đất.', 'Hóa Quyền ở Mệnh, Hóa Lộc ở Phụ, Hóa Khoa ở Bào: bản thân có thực quyền, còn lộc và danh thì chia với gia đình.', 'Hóa Kỵ ở Phối: chuyện hôn nhân là nơi bận tâm.'] },
    { t: 'h', x: 'Đại hạn (bước 12)', i: 'timeline' },
    { t: 'p', x: 'Tuổi Thìn thuộc tam hợp Thủy. Dương nữ nên đại hạn đi nghịch. Điểm Nhân hòa là điểm chấm theo sao của cung.' },
    { t: 'table', head: ['Tuổi', 'Cung', 'Thiên thời', 'Địa lợi', 'Nhân hòa', 'Tổng'], rows: [
      ['3–12', 'Dậu', '8', '2', '8', '7,4'],
      ['13–22', 'Thân', '10', '2', '9', '8,9'],
      ['23–32', 'Mùi', '6', '4', '5', '5,5'],
      ['33–42', 'Ngọ', '4', '6', '7', '5,1'],
      ['43–52', 'Tỵ', '8', '6', '8', '7,8'],
      ['53–62', 'Thìn', '10', '4', '6', '8,2']
    ], cap: 'Tổng = Thiên thời × 0,6 + Địa lợi × 0,1 + Nhân hòa × 0,3.' },
    { t: 'p', x: 'Tuổi học trò rất thuận. Từ 23 đến 42 là quãng phải tự lực, không nên nóng vội. Từ 43 trở đi mở ra trở lại.' },
    { t: 'h', x: 'Nói lại thành lời (bước 14)', i: 'mouth' },
    { t: 'quote', x: 'Chị có nền tảng tốt: thông minh, có duyên, được tin cậy. Tiền bạc ổn nếu có quỹ dự phòng. Việc làm có thể chậm lúc đầu nhưng bền. Ba điều nên để tâm: lời nói trong gia đình, giấy tờ nhà đất, và sự kiên nhẫn trước tuổi 43.' },
    { t: 'note', tone: 'key', title: 'Để ý cách kết', x: 'Lời kết chỉ có vài câu, có điểm mạnh, có điều cần giữ, có việc làm được. Không có câu nào khiến người nghe sợ.' },
    { t: 'link', href: '#/cong-cu/an-sao', title: 'Lập lá số của bạn và thử lại', x: 'Dùng đúng trình tự vừa rồi.', i: 'stars' }
  ],
  remember: ['Đi theo thứ tự: nền, toàn cảnh, từng cung, vận, rồi mới kết.', 'Mỗi cung nói một điều tốt và một điều cần giữ.', 'Kiểm lại từng cặp sát tinh có hội đủ không.']
}

export default lesson
