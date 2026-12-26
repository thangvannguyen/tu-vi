import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'luan-tron-la-so',
  title: 'Thực hành: luận trọn một lá số', sub: 'Mệnh trống có Nhật Nguyệt chiếu, đi đủ tám bước', i: 'pen', min: 18,
  goals: ['Áp dụng tám bước vào một lá số khó.', 'Xử lý Mệnh vô chính diệu, Tuần, Triệt cùng lúc.', 'Viết được lời kết cân bằng.'],
  blocks: [
    { t: 'lead', x: 'Lá số này xuất hiện từ bài an sao. Ngày sinh **tự đặt ra**, không phải của người thật: nam, 10 tháng 8 âm lịch năm Nhâm Thân (1992), giờ Dần.' },
    { t: 'fig', d: 'anSao', o: { year: 1992, month: 8, day: 10, gio: 2, sex: 'nam', fixed: true }, title: 'Lá số thực hành', wide: true },
    { t: 'note', tone: 'tip', title: 'Thử trước đã', x: 'Dành 10 phút tự ghi nhận xét cho Mệnh, Phúc, Tài, Quan. Sau đó đọc tiếp và so lại.' },
    { t: 'h', x: 'Bước 1 đến 3: bối cảnh', i: 'layers' },
    { t: 'kv', items: [
      ['Âm dương', 'Tuổi dương, Mệnh ở Mùi là cung âm: nghịch lý. Phải tự xoay nhiều hơn.'],
      ['Cục và Mệnh', 'Mạng Kim (Kiếm Phong Kim), Thủy Nhị Cục. Mệnh sinh Cục: bỏ sức nhiều cho hoàn cảnh.'],
      ['Vị trí', 'Mạng Kim ở Mùi là Bại địa, cần sao cứu. Tứ Mộ: thẳng, chịu khó, hay lập thân xa quê.'],
      ['Thái Tuế', 'Trực Phù: hiền, nhường, chịu thiệt.'],
      ['Lộc Tồn', 'Bệnh Phù, nhóm Bác Sĩ: đàng hoàng, giữ danh dự.'],
      ['Tràng Sinh', 'Dưỡng: được bồi đắp dần.']
    ] },
    { t: 'h', x: 'Bước 4: Mệnh và Thân', i: 'c_menh' },
    { t: 'example', i: 'c_menh', title: 'Mệnh ở Mùi: vô chính diệu, khoảng 6/10', x: ['Cung chiếu có Đồng Cự hãm và Địa Kiếp: bên ngoài dễ hiểu lầm mình.', 'Hai cung tam hợp là Nhật Lương ở Mão và Thái Âm ở Hợi cùng sáng: cách **Nhật Nguyệt tịnh minh**, kèm Tả Hữu, Khoa, Lộc, Lộc Tồn, Thiên Khôi.', 'Theo điểm chỉ khoảng 5 vì Mão bị Triệt, Hợi bị Tuần. Cộng thêm cách cục nên nâng lên 6.'] },
    { t: 'example', i: 'c_quan', title: 'Thân cư Quan ở Hợi: khoảng 7/10', x: ['Thái Âm miếu ở cửa trời, có Hóa Khoa, Lộc Tồn, Tả Phù. Sống bằng nghề và sống vì nghề.', 'Tuần làm chậm phần đầu, về sau vững. Nửa đời sau tốt hơn nửa đầu.'] },
    { t: 'h', x: 'Bước 5: các cung khác', i: 'grid' },
    { t: 'table', head: ['Cung', 'Thấy gì', 'Đọc'], rows: [
      ['Phúc (Dậu)', 'Trống, có Địa Không, Thiên Không, Đào Hoa; Nhật Lương chiếu', 'Tâm hướng thiện, không ham giữ. Nên tự vun phúc.'],
      ['Tài (Mão)', 'Nhật Lương vượng, Hóa Lộc, Thiên Khôi, Hữu Bật; Triệt', 'Tiền từ uy tín, chuyên môn. Lúc trẻ chậm.'],
      ['Điền (Tuất)', 'Liêm Phủ sáng; Tuần, Đà La', 'Có nhà khi đã vững nghề. Xem kỹ giấy tờ.'],
      ['Di (Sửu)', 'Đồng Cự hãm, Địa Kiếp, Thiên Hỷ, Nguyệt Đức', 'Dễ mang tiếng oan. Nói ít, có văn bản.'],
      ['Ách (Dần)', 'Vũ Tướng sáng, Hóa Kỵ, Thiên Mã; Triệt', 'Sức nền khá. Để ý chân tay, hô hấp khi đi xa.'],
      ['Phối (Tỵ)', 'Thiên Cơ vượng, Thiên Việt', 'Bạn đời lanh lợi, khoảng 5,5. Đã chấm ở bài trước.'],
      ['Bào (Ngọ)', 'Tử Vi miếu, Hóa Quyền, Văn Khúc', 'Có anh chị em hoặc bạn thân giỏi, có tiếng nói.'],
      ['Nô (Tý)', 'Tham Lang hãm, Kình Dương', 'Chọn cộng sự kỹ, phân việc rõ.']
    ] },
    { t: 'h', x: 'Bước 6: đại hạn', i: 'timeline' },
    { t: 'p', x: 'Các vận từ 2 tuổi lần lượt được 6,4 – 7,7 – 7,1 – 5,5 – 6,6 – 7,8. Quãng **32–41 thấp nhất vì thời chưa thuận**, trong khi sao của cung lại đẹp: đây là lúc xây nền, chưa phải lúc gặt. [Xem cách chấm](#/hoc/chuyen-sau/dai-han-gap-menh).' },
    { t: 'h', x: 'Bước 7: năm Bính Ngọ (2026), 35 tuổi', i: 'calendar' },
    { t: 'kv', items: [
      ['Can', 'Nhâm (Thủy) khắc Bính (Hỏa): phải phấn đấu.'],
      ['Chi', 'Ngọ (Hỏa) khắc Thân (Kim): hao sức.'],
      ['Nạp âm', 'Mạng Kim sinh Thiên Hà Thủy: cho đi nhiều hơn nhận.'],
      ['Tiểu hạn ở Thân', 'Phá Quân hãm, Linh Tinh, có Lưu Tang Hổ, Khốc Hư: diễn biến mệt.'],
      ['Lưu niên đại hạn ở Thìn', 'Thất Sát hãm, Hỏa Tinh; Tử Vi không chiếu tới, chỉ có Liêm Phủ đỡ: kết quả vừa phải.'],
      ['Lưu Lộc Tồn ở Tỵ', 'Chiếu vào Quan: việc chính vẫn có thu nhập.']
    ] },
    { t: 'p', x: 'Năm khoảng 4 điểm trong một vận 5,5: nhìn chung khoảng 5. Đủ sống yên nếu không mở thêm mặt trận.' },
    { t: 'h', x: 'Bước 8: nói với người ấy', i: 'mouth' },
    { t: 'quote', x: 'Anh hiền, có học, làm nghề bằng uy tín. Lúc trẻ hay thấy mình làm nhiều mà ít ai thấy, nhưng gốc anh rất sáng, chỉ là sáng muộn. Mấy năm này nên học thêm một bằng cấp hoặc tay nghề sâu, vì từ ngoài 40 việc làm của anh mở ra rõ. Riêng năm nay, anh giữ sức, để ý cha mẹ, đừng hùn vốn, việc gì cũng nên có giấy tờ.' },
    { t: 'note', tone: 'key', title: 'So với bài của bạn', items: ['Bạn có thấy cách Nhật Nguyệt tịnh minh không?', 'Bạn có tính Tuần, Triệt trước khi khen không?', 'Lời kết của bạn có việc làm được trong tháng này không?'] },
    { t: 'link', href: '#/cong-cu/an-sao', title: 'Làm tiếp với lá số khác', x: 'Nên bắt đầu bằng người thân đã lớn tuổi để dễ đối chiếu.', i: 'stars' }
  ],
  remember: ['Mệnh trống thì nhìn ngay ba cung kia.', 'Cách cục có thể nâng điểm, Tuần Triệt làm chậm.', 'Điểm thấp vì thời hay vì sao là hai chuyện khác nhau.', 'Kết: gốc, thời điểm, việc nên làm.']
}

export default lesson
