import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'la-so-tu-phu-vu-tuong',
  title: 'Luận lá số thật (1): Tử Phủ Vũ Tướng sáng', sub: 'Lá số đẹp, hạn xấu, và người trong cuộc đã sống ra sao', i: 'crown', min: 24,
  goals: ['Theo dõi trọn tám bước trên một lá số có thật.', 'Thấy tác giả đối chiếu với đời thật ở từng cung.', 'Hiểu vì sao số đẹp vẫn có mười năm khóc.'],
  blocks: [
    { t: 'lead', x: 'Hai lá số cuối sách là của người thật, có đối chiếu với cuộc đời. Tên và ngày sinh đã được bỏ, chỉ giữ phần luận. Lá thứ nhất: **nữ, mạng Hỏa, Hỏa Lục Cục**, xem lúc 42 tuổi.' },
    { t: 'table', head: ['Cung', 'Chính tinh', 'Đáng chú ý'], rows: [
      ['**Mệnh** (Tuất)', 'Tử Vi, Thiên Tướng vượng', 'Tả Phù, Thiếu Âm, Tướng Quân'], ['Phụ Mẫu (Hợi)', 'Thiên Lương hãm', 'Hóa Khoa'], ['Phúc (Tý)', 'Thất Sát miếu', 'Tuần, Thiên Khôi, Văn Xương, Linh hãm'], ['Điền (Sửu)', 'Trống', 'Tuần, Địa Không hãm'],
      ['Quan (Dần)', 'Liêm Trinh vượng', 'Tràng Sinh, Hóa Kỵ hãm, Văn Khúc'], ['Nô (Mão)', 'Trống', 'Thiên Hình đắc, Song Hao, Bạch Hổ'], ['Di (Thìn)', 'Phá Quân đắc', 'Hữu Bật, Thiên Đức, Phúc Đức'], ['Ách (Tỵ)', 'Thiên Đồng đắc', 'Đà La hãm, Thiên Mã'],
      ['**Tài, có Thân** (Ngọ)', 'Vũ Khúc vượng, Thiên Phủ miếu', 'Hóa Lộc, Lộc Tồn, Đế Vượng'], ['Tử (Mùi)', 'Nhật, Nguyệt đắc', 'Hỏa hãm, Kình đắc, Suy'], ['Phu (Thân)', 'Tham Lang đắc', 'Triệt, Thiên Không, Cô Thần, Hóa Quyền hãm'], ['Bào (Dậu)', 'Cơ, Cự miếu', 'Triệt, Địa Kiếp hãm']
    ] },
    { t: 'h', x: 'Bước 1: nền', i: 'layers' },
    { t: 'table', head: ['Xét', 'Kết quả', 'Điểm'], rows: [
      ['Bốn trụ', 'Âm dương lẫn lộn', '−1'], ['Tuổi âm, Mệnh ở cung dương', 'Nghịch lý', '−1'], ['Năm Hỏa khắc tháng Kim', 'Khắc', '−2'], ['Tháng Kim được ngày Thổ sinh', '–', '−1'], ['Ngày Thổ sinh giờ Kim', '–', '+1'], ['Cung Mệnh Thổ với mạng Hỏa', '–', '+1'], ['**Tổng**', 'Phải rất nỗ lực mới có thứ mình muốn', '**−3**']
    ], cap: 'Tác giả thường bỏ qua phần này, chỉ nhìn thuận hay nghịch lý.' },
    { t: 'ul', items: ['Giờ dương nên Mệnh Thân tam hợp, nghĩ và làm nhất quán, sao tốt tụ ở cường cung.', 'Cục và Mệnh **cùng hành Hỏa**: hòa hợp với môi trường, khá tốt.'] },
    { t: 'h', x: 'Bước 2 và 3: đất và ba vòng', i: 'cycle' },
    { t: 'kv', items: [
      ['Tứ Mộ, La Võng', 'Bảo thủ, thẳng, vất vả, hay xa quê, tìm cách bứt phá.'], ['Thái Tuế: Thiếu Âm', 'Hiền, nhịn, cả tin. Đời thật rất khôn ngoan ngoài xã hội, nhưng cả tin trên đường Đạo.'],
      ['Tràng Sinh: Mộ', 'Đàng hoàng ngay thẳng. Theo phép hạn cuối thì là 56–65, hoặc 96–105. Mệnh Thân Phúc đẹp nên nghiêng về thọ, miễn chăm tích phúc.'], ['Lộc Tồn: Tướng Quân', 'Hiên ngang, giữ danh dự. Rất đúng: lúc thuận thì “hét ra lửa”.']
    ] },
    { t: 'h', x: 'Bước 4: Mệnh và Thân', i: 'c_menh' },
    { t: 'example', i: 'c_menh', title: 'Mệnh khoảng 9/10', x: [
      'Tử Phủ Vũ Tướng sáng, không phạm Tuần Triệt, sát tinh: quyền quý. Tử Vi tốt bụng, chính trực. Thiên Tướng cầm quân, nóng, có uy, thêm Tướng Quân càng rõ. Tả Hữu như thêm cánh.',
      '**Ngũ hành**: cung Thổ cùng hành Tử Vi nên sao mạnh thêm, nhưng mạng Hỏa sinh cho Tử Vi nên không hưởng trọn. Cung Thổ khắc Thiên Tướng (Thủy), Tướng lại khắc mạng Hỏa, nên chỉ hưởng chút ít cái hay của Tướng.'
    ] },
    { t: 'p', x: '**Thân cư Tài**: thích kiếm tiền, và cung Tài lại rất đẹp nên cả đời sung túc.' },
    { t: 'table', head: ['So sánh', 'Đọc', 'Đời thật'], rows: [
      ['Tam hợp tuổi Mộc sinh tam hợp Mệnh, Thân Hỏa', 'Lo cho người, làm không nghỉ', 'Đủ tiền rồi vẫn lo cho cha mẹ, anh em'], ['Mệnh ở cung dương, nhị hợp Nô', 'Được các mối quan hệ giúp', '–'], ['Thân ở cung dương, nhị hợp Tử', 'Về già nhờ con', 'Chưa có con'],
      ['Quan sinh Tài sinh Mệnh', 'Việc ra tiền, hưởng được tiền mình', 'Đúng'], ['Nô sinh Phụ Mẫu', 'Cha mẹ được bạn bè, anh em mình đỡ', 'Đi xa, nhờ anh em chăm cha mẹ'], ['Di sinh Phu sinh Phúc', 'Đi xa lợi cho chồng, nhờ chồng thêm phúc', 'Hai vợ chồng cùng hướng thiện'],
      ['Ách sinh Điền sinh Bào', 'Lao lực mới có nhà đất, anh em có thể hưởng', '–'], ['Phụ Mẫu sinh Quan', 'Cha mẹ giúp công danh', 'Tự mình lên, nhưng bản lĩnh do cha mẹ rèn'], ['Điền sinh Phúc', 'Dùng sản nghiệp làm phúc', 'Có làm từ thiện'], ['Bào sinh Di', 'Nhờ anh em mà nhẹ gánh đi xa', 'Đúng'], ['Ách sinh Phu', 'Chồng gánh bớt tai ách', '–'], ['Tử sinh Tài', 'Con có hiếu, hoặc là động lực kiếm tiền', '–']
    ], cap: 'Tam hợp Hợi Mão Mùi “đứt” ở Mùi, nên chỉ tính Hợi với Mão.' },
    { t: 'h', x: 'Bước 5: các cung khác', i: 'grid' },
    { t: 'kv', items: [
      ['Phúc: đẹp', 'Sát Phá Tham đắc, nhiều Đức. Có Tuần nên sau 36 tuổi Thất Sát từ miếu xuống đắc. Cung Thủy, mạng Hỏa đều làm Thất Sát (Kim) yếu đi. Dòng họ danh giá, đùm bọc nhau. Nên tạo thêm phúc.'],
      ['Tài: rất đẹp', 'Tiền ở đúng cung tiền, kho đầy. Song Lộc cùng cung chỉ bằng khoảng 7/10 so với một ở một chiếu. Thiên Phủ sinh cho Vũ Khúc nên yếu chút, hưởng khoảng 90%.'],
      ['Quan', 'Liêm Trinh hợp vị ở Dần, kiêm văn võ. Hơn 30 tuổi đã là phó tổng giám đốc rồi tổng giám đốc. Hóa Kỵ là thị phi trong nghề.'],
      ['Điền', 'Trống, có Tuần, Nhật Nguyệt chiếu: đẹp. Đầu tư nhà đất rất thắng, nhà ở lại giản dị vì không thích phô trương.'],
      ['Di: 8/10, sau 36 còn 7/10', 'Đi công tác nhiều nước, sau sang nước ngoài làm việc.'], ['Nô: 6/10, sau 36 là 7/10', 'Kiếp, Hỏa đều lẻ cặp nên nhẹ. Quan hệ vừa phải. Cung Nô xấu thì tránh hùn hạp, kẻo “người ăn ốc, mình đổ vỏ”.'],
      ['Ách: đáng để ý nhất', 'Không Kiếp hãm hội về, Đà hãm. Sách nói có nguy cơ bệnh nặng, nhưng Đồng Lương che chở và Mệnh Thân Phúc đẹp.'],
      ['Phu', 'Triệt nên trước 36 bình bình. Chồng tốt, giỏi, nhưng ít chia sẻ, “có chồng mà như không” (Cô Quả).'], ['Phụ Mẫu: 7/10', 'Lúc nhỏ nghèo như cả xã hội khi ấy, cha mẹ vẫn lo chu đáo. Có áp lực tâm lý đến giờ.'],
      ['Bào', 'Sau 36, Triệt mở cửa: tốn kém, phiền vì anh em, nhưng họ không xấu.'], ['Tử', 'Nhật Nguyệt cùng ở Mùi mà không có Tuần, Kỵ nên lu mờ. Suy, Địa Không, Khốc Hư, Đẩu Quân. Hơn 15 năm chưa có con, một lần sảy.']
    ] },
    { t: 'h3', x: 'Sát tinh và Tứ Hóa' },
    { t: 'ul', items: ['**Không Kiếp** hội vào Điền, Ách, Bào. Mỗi sao đều bị Tuần hoặc Triệt đưa về bình hòa nên bớt lo.', '**Kình đắc, Đà hãm** hội Điền, Phụ Mẫu: có Tuần và Thiên Lương đỡ.', '**Hỏa, Linh** không gặp nhau ở cung nào.', '**Hóa Kỵ** ở Quan bị chính tinh sáng lấn át. **Hóa Lộc** ở Tài đúng chỗ. Quyền hãm, Khoa bình hòa, không đáng kể.'] },
    { t: 'note', tone: 'tip', title: 'Tác giả bỏ qua gì?', x: 'Những sao nhỏ chỉ góp 1–2%, nhất là sao nhỏ xấu. “Trong cuộc sống làm sao không có cái xấu? Kệ nó đi.” Chỉ nhìn chính tinh, Tuần Triệt và cặp lục sát tinh trước.' },
    { t: 'h', x: 'Bước 6: chín đại hạn', i: 'timeline' },
    { t: 'table', head: ['Tuổi', 'Cung', 'Thiên thời', 'Địa lợi', 'Nhân hòa', 'Tổng', 'Đọc'], rows: [
      ['16–25', 'Hợi', '10', '2', '6,5', '**8,15**', 'Học thuận, ra trường có việc tốt'], ['26–35', 'Tý', '8', '2', '8', '**7,4**', 'Lên đỉnh cao, cuối hạn từ chức'], ['36–45', 'Sửu', '2', '6', '7', '**3,9**', 'Làm lại từ đầu, nhiều lúc ngồi khóc'],
      ['46–55', 'Dần', '6', '10', '8,5', '**7,15**', 'Khá, chịu khó'], ['56–65', 'Mão', '10', '10', '6,5', '**8,95**', 'Đẹp nhất đời'], ['66–75', 'Thìn', '8', '6', '7,5', '**7,65**', 'Tuổi già tốt'], ['76–85', 'Tỵ', '2', '8', '6', '**3,8**', 'Hạn vào Ách, giữ sức khỏe'], ['86–95', 'Ngọ', '6', '8', '9', '**7,1**', 'Khá tốt'], ['96–105', 'Mùi', '10', '6', '5', '**8,1**', 'Khá tốt']
    ], cap: 'Tổng = 0,6 × Thiên thời + 0,1 × Địa lợi + 0,3 × Nhân hòa.' },
    { t: 'fig', d: 'bars', o: { rows: [['16–25', 8.15, 'jade', '8,15'], ['26–35', 7.4, 'jade', '7,4'], ['36–45', 3.9, 'red', '3,9'], ['46–55', 7.15, 'jade', '7,15'], ['56–65', 8.95, 'gold', '8,95'], ['66–75', 7.65, 'jade', '7,65'], ['76–85', 3.8, 'red', '3,8'], ['86–95', 7.1, 'jade', '7,1'], ['96–105', 8.1, 'jade', '8,1']], max: 10 }, title: 'Đường đời nhìn bằng điểm' },
    { t: 'note', tone: 'key', title: 'Bài học lớn nhất của lá số này', x: 'Hạn 36–45 xấu **vì thiên thời khắc**, không hẳn vì Không Kiếp như người ta hay sợ. Hai mươi năm quá thuận khiến cú rơi càng đau. Nhờ Mệnh vững, có ý chí nên vẫn đứng dậy, dù trả giá bằng căng thẳng.' },
    { t: 'p', x: 'Về Thiên Không trong hạn 26–35 và 66–75: có sách coi là xấu, tác giả vẫn cho 8 điểm vì có cách sống với Thiên Không.' },
    { t: 'h', x: 'Bước 7: năm Canh Tý 2020, 42 tuổi', i: 'calendar' },
    { t: 'kv', items: [
      ['Can', 'Tuổi Thổ sinh năm Kim: vất vả.'], ['Chi', 'Tuổi Thổ khắc năm Thủy: hao sức.'], ['Nạp âm', 'Năm Thổ, mạng Hỏa.'], ['Lưu niên đại hạn ở Mệnh', 'Rất đẹp: kết quả năm tốt trong khuôn khổ một vận xấu.'], ['Tiểu hạn ở Phu', 'Tốt xấu xen nhau. Trong năm nghĩ nhiều về mình và chồng.'],
      ['Lưu Thái Tuế ở Phúc', 'Bận chuyện dòng họ, không xấu.'], ['Lưu Thiên Mã ở Quan', 'Đổi việc. Có đủ Lưu Tang Hổ Khốc Hư nên nhiều phiền não.'], ['Lưu Lộc Tồn ở Phu, chiếu Quan', 'Tiền vẫn rủng rỉnh.'], ['Lưu Kình Đà hội vào Nô', 'Phiền trong quan hệ, có lẽ ở chỗ làm.']
    ] },
    { t: 'note', tone: 'info', x: 'Về nạp âm năm 2020, sách ghi “năm sinh cho tuổi, tốt nhất”. Theo ngũ hành thì Hỏa sinh Thổ, tức tuổi sinh cho năm, là hao. Kết luận chung cả ba yếu tố vì vậy nghiêng về vất vả hơn là hòa.' },
    { t: 'p', x: '**Kết luận năm**: thành tựu không nhiều hoặc phải trả giá bằng sức khỏe, căng thẳng. Công việc là nguồn phiền lớn nhất. Một năm để nhìn lại.' },
    { t: 'h', x: 'Bước 8: lời khuyên', i: 'heart' },
    { t: 'ul', items: ['Đã đủ tiền thì hãy chọn điều làm mình vui để nỗ lực.', '**Ách**: để ý cơ thể, có gì lạ thì khám ngay. Ăn uống thuận tự nhiên, tập thể dục, yoga.', '**Tử**: khó chứ không phải không thể. Khám chuyên khoa sớm, còn lại đón nhận. Thời nay không có con cũng không phải điều ghê gớm.', 'Tích thêm phúc. Sách còn gợi ý đá thạch anh, bạn xem như vật an tâm, không thay cho điều trị.'] },
    { t: 'quote', x: 'Tìm hạnh phúc từ bên trong mình, đừng tìm từ vật hay từ người khác.' }
  ],
  remember: ['Số đẹp vẫn có hạn xấu.', 'Hạn xấu thường vì thiên thời.', 'Lục sát tinh phải đủ cặp mới nặng.', 'Luôn đối chiếu với đời thật.']
}

export default lesson
