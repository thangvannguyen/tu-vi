import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'la-so-menh-vo-chinh-dieu',
  title: 'Luận lá số thật (2): Mệnh trống, Phúc bị Tuần Triệt', sub: 'Một đời khó, và người vẫn đứng được', i: 'lotus', min: 22,
  goals: ['Luận Mệnh vô chính diệu khi chỉ được một Không.', 'Hiểu mẫu người Tang Hổ.', 'Biết lúc nào lá số nói sai và vì sao.'],
  blocks: [
    { t: 'lead', x: 'Lá thứ hai: **nữ, mạng Thổ, Mộc Tam Cục**, là một cô giáo, xem lúc 60 tuổi. Tên và ngày sinh đã bỏ.' },
    { t: 'table', head: ['Cung', 'Chính tinh', 'Đáng chú ý'], rows: [
      ['**Mệnh** (Mão)', 'Trống', 'Tang Môn đắc, Lưu Hà, Phi Liêm, Đế Vượng'], ['Phụ Mẫu (Thìn)', 'Phá Quân đắc', 'Tuần và Triệt'], ['Phúc (Tỵ)', 'Thiên Đồng đắc', 'Tuần và Triệt, Hỏa đắc'], ['Điền (Ngọ)', 'Vũ Khúc vượng, Thiên Phủ miếu', 'Hóa Khoa, Đại Hao hãm'],
      ['**Quan, có Thân** (Mùi)', 'Nhật, Nguyệt đắc', 'Hóa Quyền, Tả Hữu, Tuế Phá, Phục Binh'], ['Nô (Thân)', 'Tham Lang đắc', 'Hóa Kỵ, Đà, Linh hãm'], ['Di (Dậu)', 'Cơ, Cự miếu', 'Song Lộc, Địa Không hãm, Bạch Hổ'], ['Ách (Tuất)', 'Tử, Tướng vượng', 'Kình đắc, Quả Tú'],
      ['Tài (Hợi)', 'Thiên Lương hãm', 'Thiên Mã, Điếu Khách'], ['Tử (Tý)', 'Thất Sát miếu', 'Hình hãm, Tiểu Hao'], ['Phu (Sửu)', 'Trống', 'Địa Kiếp hãm, Thái Tuế, Phá Toái'], ['Bào (Dần)', 'Liêm Trinh vượng', 'Khôi, Thiên Không, Cô Thần']
    ] },
    { t: 'h', x: 'Bước 1 đến 3', i: 'layers' },
    { t: 'kv', items: [
      ['Âm dương', 'Tuổi âm, Mệnh cung âm: **thuận lý**. Đời khó mà vẫn có may mắn. Bốn trụ ba âm một dương, đừng nhầm điều này với nghịch lý.'], ['Giờ dương', 'Mệnh Thân tam hợp, sao tốt vào cường cung.'], ['Cục khắc Mệnh', 'Mộc khắc Thổ, **xấu nhất**: như bị trói tay chân.'], ['Cộng điểm nền', 'Khoảng −2: phấn đấu nhiều mà được ít.'],
      ['Tứ Chính', 'Sách nói ham vui, đa tình. **Sai với đời thật**: người này đứng đắn, trọng gia đình, vì sao ở Mệnh Thân đứng đắn.'], ['Thái Tuế: Tang Môn', 'Bất mãn mà vẫn lo toan. Thiên Mã ở Hợi (Thủy) không cùng hành mạng Thổ nên không đỡ được.'], ['Tràng Sinh: Đế Vượng', 'Trạng thái tốt nhất, sống ngay thẳng. Hạn cuối theo Thiên Lương: 53–62 hoặc 93–102.'], ['Lộc Tồn: Phi Liêm', 'May mắn nhất thời. Quả thật được học để làm cô giáo khi rất ít người được học, rồi cả đời làm thêm mà chẳng được bao nhiêu.']
    ] },
    { t: 'note', tone: 'key', title: 'Đừng phán theo một chi tiết', x: 'Nhất là về tính cách và điều không tốt. Phải tìm xem có gì hóa giải rồi hãy nói.' },
    { t: 'h', x: 'Bước 4: Mệnh, Thân', i: 'c_menh' },
    { t: 'example', i: 'c_menh', title: 'Mệnh vô chính diệu', x: [
      'Cung chiếu có Cơ Cự miếu, Song Lộc. Tam hợp có Nhật Nguyệt nhưng lu mờ vì không có Tuần, Triệt, Kỵ, và Thiên Lương hãm. Chỉ được **một Không** (Địa Không). Nhìn chính tinh thì khoảng 7/10.',
      'Tam hợp cung chiếu (Kim) khắc tam hợp Mệnh (Mộc) nên theo lý thuyết **không mượn được** Cơ Cự.', 'Lưu Hà và Cự Môn cho tài ăn nói: làm cô giáo.'
    ] },
    { t: 'h3', x: 'Mẫu người Tang Hổ' },
    { t: 'p', x: 'Tang Môn hành Mộc, Bạch Hổ hành Kim, luôn chiếu nhau, đắc ở Dần Thân Mão Dậu. Người có Tang Hổ thủ Mệnh dù sống đủ đầy vẫn phảng phất buồn, như ôm tâm sự kín.' },
    { t: 'compare', cols: [
      { t: 'Thử thách', i: 'moon', tone: 'blue', items: ['Hay mồ côi hoặc xa cha mẹ từ bé, thiếu đùm bọc.', 'Nét buồn đậm nhất lúc trẻ rồi nhạt dần.', 'Hay đau về xương, máu.'] },
      { t: 'Bù lại, khi đắc', i: 'shield', tone: 'jade', items: ['Gan, cương quyết, ngay thẳng, thi gan với nghịch cảnh.', 'Suy luận, phán đoán sắc, hùng biện.', 'Hợp chính trị, ngoại giao, luật pháp.'] }
    ] },
    { t: 'p', x: '**Đời thật**: cha bỏ đi từ khi còn trong bụng mẹ, mẹ nghèo nuôi một mình. Nhà nghèo mà vẫn học thành giáo viên cấp hai. Nhìn bề ngoài ai cũng tưởng sung sướng, nhờ Song Lộc, Phượng Các, Thanh Long.' },
    { t: 'p', x: '**Thân cư Quan**: có trách nhiệm, tay chân không nghỉ. Cung Quan có Nhật Nguyệt tranh sáng nên cả đời khoảng 5/10.' },
    { t: 'table', head: ['So sánh', 'Đọc', 'Đời thật'], rows: [
      ['Tam hợp tuổi Kim khắc tam hợp Mệnh, Thân Mộc', 'Khó hòa với xã hội, khó làm lớn', 'Ngoài vui vẻ, trong không hợp cảnh bon chen'], ['Mệnh cung âm, nhị hợp Ách', 'Cho đi vào bệnh tật', 'Bệnh tim từ nhỏ, về già nhiều bệnh'], ['Thân cung âm, nhị hợp Điền', 'Làm cả đời cho cái nhà', 'Gần 60 tuổi mới xây được nhà'], ['Tài sinh Mệnh', 'Hưởng đúng tiền mình', 'Tiền không nhiều'],
      ['Phụ Mẫu sinh Nô sinh Tử', 'Nhờ phúc mẹ mà có bạn bè, con cũng được giúp', 'Học trò, đồng nghiệp giúp nhiều'], ['Phúc sinh Phu sinh Di', 'Phúc kém nên chồng kém, thế đứng cũng kém', 'Lỡ nhiều người tốt'], ['Bào sinh Điền sinh Ách', 'Nhà cửa mang bệnh', 'Xây xong nhà thì bệnh ập đến'], ['Phúc sinh Nô', 'Có phúc thì có quý nhân', 'Đúng'], ['Quan sinh Điền', 'Việc ra nhà', 'Đúng'],
      ['Phu sinh Tử', 'Con hưởng từ cha', '**Không đúng**, cha không lo cho con. Tác giả cũng không giải thích được']
    ] },
    { t: 'h', x: 'Bước 5: các cung khác', i: 'grid' },
    { t: 'kv', items: [
      ['Phúc: 5/10', 'Đồng đắc không chống nổi Không Kiếp hãm. Tuần Triệt chặn cái tốt nhưng cũng chặn cái xấu, nên ở đây lại là điều may. Xét ngũ hành còn khoảng 4.'], ['Tài: 5/10', 'Không có sao tiền, Nguyệt thì lu mờ. Không phạm sát tinh. Không giàu mà cũng không quá túng.'],
      ['Điền: đẹp', 'Vũ Phủ sáng. Hao, Thiên Không báo mất mát. Có nhà đất từ mẹ, mất phần đất chung khi ly hôn, về sau xây lại nhà khang trang.'], ['Quan', 'Dạy môn phụ, không thăng chức. Bị tranh giành thì im lặng nhường.'], ['Di', 'Càng bon chen càng gian truân, mà cũng càng thành tựu. Vì mẹ già nên không đi xa, nên cả hai đều ít.'],
      ['Nô: 6,5/10', 'Hiền nên học trò thương. Hóa Kỵ vẫn đem thị phi.'], ['Ách', 'Sao sáng nên lúc trẻ khỏe. Từ 53, lo toan quá sức mà ăn uống thiếu thốn nên xuống dốc.'], ['Phu', 'Nhìn chính tinh thì khá, nhưng Không Kiếp hãm, Phục Binh, Tuế Phá. Trẻ có nhiều người theo đuổi, 36 tuổi mới lấy chồng để ở với mẹ, khổ gần 20 năm rồi ly hôn, và thoát khổ.'],
      ['Phụ Mẫu', 'Tuần, Triệt cùng đóng: cha mẹ không trọn.'], ['Bào', 'Chính tinh đẹp, có Thiên Không: có em cùng cha khác mẹ mà như không.'], ['Tử: khá đẹp', 'Con trai gái đủ, học giỏi. Có Thiên Y: con đầu học Đông y.']
    ] },
    { t: 'ul', items: ['**Không Kiếp hãm** hội vào Phúc, Di, Phu. Chỉ Phu là bị hại thật, vì Phúc có Tuần Triệt chặn, Di thì không “kích” lên.', '**Kình Đà** hội Phụ Mẫu và Bào. **Hỏa Linh** không gặp nhau.', '**Tứ Hóa**: Kỵ ở Nô là thị phi, Quyền ở Quan là uy của thầy cô thời trước, Khoa ở Điền và Lộc ở Di không đáng kể.'] },
    { t: 'quote', x: 'Vũ trụ luôn hướng đến quân bình. Cái tốt đến càng nhiều thì khi mất cũng mất nhiều. Nếu ta biến mình thành chữ Không thì khổ nạn cũng thành Không.' },
    { t: 'h', x: 'Bước 6: năm đại hạn', i: 'timeline' },
    { t: 'table', head: ['Tuổi', 'Cung', 'Thiên thời', 'Địa lợi', 'Nhân hòa', 'Tổng', 'Đời thật'], rows: [
      ['13–22', 'Thìn', '6', '8', '5', '**5,9**', 'Nghèo, thiếu cha, vẫn không bỏ học'], ['23–32', 'Tỵ', '10', '10', '5', '**8,5**', 'Đi dạy, êm ả, dành dụm được chút'], ['33–42', 'Ngọ', '2', '10', '7,5', '**4,45**', 'Xấu nhất: lấy chồng và bắt đầu khổ'], ['43–52', 'Mùi', '4', '8', '5,5', '**4,85**', 'Bình bình, đầy áp lực'], ['53–62', 'Thân', '6', '6', '6,5', '**6,15**', 'Hiểu đạo, ly hôn xong, về hưu, nhưng bệnh nhiều']
    ] },
    { t: 'note', tone: 'info', x: 'Hạn 43–52: bản in viết Mộc bị khắc bởi Kim, tức mình khắc hạn, cho 4 điểm là đúng thang. Hạn 23–32: Tỵ (Hỏa) sinh mạng Thổ, là tốt nhất.' },
    { t: 'p', x: 'Tác giả tự hỏi: nếu cưới trong hạn 23–32 đẹp đẽ thì có khác không? Và để ngỏ, không có câu trả lời rõ ràng.' },
    { t: 'h', x: 'Bước 7: năm Canh Tý 2020', i: 'calendar' },
    { t: 'ul', items: ['Can cùng hành Kim: tốt. Nạp âm cùng hành Thổ: tốt. Chi tuổi Thổ khắc năm Thủy: hao sức.', 'Lưu niên đại hạn ở Điền: kết quả khá. Tiểu hạn ở Nô: tạm thuận. Bận tâm về nhà cửa và quan hệ.', 'Lưu Thái Tuế ở Tử: lo cho con. Lưu Lộc Tồn ở Nô: tiền không khó.', 'Lưu Thiên Mã, Tang Hổ Khốc Hư dồn vào **Bào**. Vốn không gần anh em nên **không có thì không phiền**.', 'Lưu Kình Đà gặp Mệnh: hơi phiền. Kết luận: một năm không đến nỗi tệ.'] },
    { t: 'h', x: 'Bước 8: lời khuyên', i: 'heart' },
    { t: 'p', x: 'Người này khoảng 50 tuổi thì tìm đến Phật pháp, thích làm việc thiện. Suốt cả chục năm góp công mang gạo, vật phẩm đến người nghèo hằng tháng. Tâm nhẹ hơn, bớt trách đời.' },
    { t: 'ul', items: ['Tích phúc càng nhiều càng tốt.', 'Sống thuận tự nhiên, giữ sức khỏe, khám tim đều đặn.', 'Chấp nhận mình, buông bớt nỗi giận cũ.'] },
    { t: 'note', tone: 'heart', x: 'Lá số chấm 5 điểm, còn một người giữ được lòng tốt qua từng ấy chuyện thì không bảng nào chấm được. Hạn cuối nêu ở trên chỉ là một phép tính cũ mà chính tác giả đã thấy nhiều lần sai.' }
  ],
  remember: ['Thuận lý vẫn có thể khó, nhưng có đường ra.', 'Tang Hổ đắc: buồn mà gan.', 'Tuần Triệt chặn cả xấu lẫn tốt.', 'Có chỗ lá số không đúng, và phải nói ra.']
}

export default lesson
