import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'phu-van-tinh-quy-tinh',
  title: 'Câu phú: Xương Khúc, Khôi Việt, Tả Hữu, Long Phượng, Lộc Mã', sub: 'Các sao học, sao quý, sao giúp và sao tài', i: 'pen', min: 18,
  goals: ['Tra câu phú của các trung tinh tốt.', 'Biết sao tốt cũng thành xấu khi gặp bạn xấu.'],
  blocks: [
    { t: 'lead', x: 'Trung tinh tốt cho học vấn, người giúp, tiền bạc. Phần lớn câu phú nói rằng chúng chỉ phát huy khi **đi đúng bạn**.' },
    { t: 'h', x: 'Văn Xương, Văn Khúc', i: 'pen' },
    { t: 'table', head: ['Đi cùng', 'Câu phú', 'Nghĩa'], rows: [
      ['Kình Hỏa Linh Kỵ', 'Văn Xương Kình Dương Hỏa Linh Kỵ, nhược bất vi sương tất yểu triết', 'Nếu đời không gian khổ thì kém thọ, nhất là nữ.'],
      ['Vũ Khúc, Tả Hữu', 'Nhị Khúc miếu viên phùng Tả Hữu, tướng tướng chi tài', 'Có tài lớn cả văn lẫn võ.'],
      ['Liêm Trinh', 'Xương Khúc Liêm Trinh ư Tỵ Hợi, tạo hình bất thiện thả hư khoa', 'Dễ tù tội, gian xảo, nói khoác.'],
      ['Phá, Kình', 'Xương Khúc Phá Quân lâm hổ thỏ, Sát Dương xung phá bôn ba', 'Mệnh Dần Mão: lao khổ, xa nhà, dễ tai họa.'],
      ['Thủ Mệnh', 'Xương Khúc nhập Mệnh, thanh tú nhã chi lang', 'Có duyên, phong nhã.'],
      ['Thái Tuế, Kình', 'Xương Khúc phùng Tuế Dương thiện ác tụng sự', 'Giỏi lý luận: luật sư, nhà hùng biện.'],
      ['Kỵ', 'Văn Khúc đồng Hóa Kỵ, hạn phòng yểu tử chi ưu', 'Hạn gặp: cẩn thận tính mạng.'],
      ['Lộc Tồn', 'Xương Khúc Lộc Tồn do vi kỳ đặc', 'Kỳ cách, rất tốt.'],
      ['Cơ, Lộc', 'Xương Khúc Cơ Lộc thanh tú xảo', 'Nghề nghiệp tinh xảo, nhất là nghệ thuật.'],
      ['Nhật Nguyệt, Long Trì, Thanh Long', 'Khúc Xương Nhật Nguyệt, song Long mê sắc Dương Phi', 'Người rất đẹp.'],
      ['Giáp Quan', 'Xương Khúc giáp Quan Lộc, định tác cao khoa', 'Thi đỗ cao.'],
      ['Liêm, Hình, Bật', 'Xương Khúc Liêm Trinh ư Tỵ Hợi phùng Hình Bật, thiện thả hư khoa', 'Có tài mà không nên việc.'],
      ['Thương, Sứ', 'Khúc Xương Thương Sứ hợp bài, phải phòng tai họa bên ngoài bên trong', 'Ở Nô gặp Thương, ở Ách gặp Sứ: tai họa bất ngờ.'],
      ['Phá, Hình, Kiếp Sát', 'Xương Khúc Phá gặp Hình Kiếp Sát, chốn Mão Thìn Dậu Tuất lao đao', 'Đời lận đận.'],
      ['Ở Sửu Mùi', 'Xương Khúc Mùi Sửu hợp thành, nếu không cát diệu hữu danh vô dùng', 'Thiếu cát tinh thì có tiếng mà không làm nên việc.'],
      ['Thái Tuế', 'Khúc Xương Thái Tuế cùng ngồi, chua ngoa miệng lưỡi mình người đa ngôn', 'Ở Mệnh thì mình nhiều lời, ở Phối thì vợ chồng nhiều lời.'],
      ['Riêu, Kỵ ở Tử', 'Tử cung mà gặp Khúc Xương, tưởng gì con gái những phường chơi hoang', 'Phải có thêm Riêu, Kỵ. Chỉ Xương Khúc thì con có tâm hồn lãng mạn thôi.'],
      ['Đồng, Tả Hữu', 'Khúc Xương Tả Hữu có dư, Thiên Đồng bạch thủ cơ đồ lại nên', 'Ở Tài: tay trắng dựng nên.'],
      ['Tấu Thư ở Điền', 'Tấu Thư Xương Khúc rành rành, vào cung Điền Trạch ắt sanh tiền tài', 'Nhà đất tốt, giàu có.'],
      ['Tấu Thư ở Phúc', 'Tấu Thư Xương Khúc tương phùng, tôn thân có kẻ thần đồng hiện ra', 'Trong họ có thần đồng.'],
      ['Khôi, Khoa, Tấu ở Phúc', 'Khôi Khoa Xương Khúc Tấu Thư, phát đà văn học có dư anh tài', 'Trong họ nhiều người giỏi văn.'],
      ['Sát Liêm Kình Đà', 'Văn Xương dữ Thất Sát Liêm Trinh Dương Đà đồng cung vi trá ngụy', 'Người gian dối, xảo trá.'],
      ['Phá Quân', 'Văn Hao cư Mão Dậu, chúng thủy triều đông', 'Lên voi xuống chó. Hai sao đều hành Thủy nên gọi là chúng thủy.'],
      ['Hung tinh', 'Văn Khúc đan cư Thân Mệnh cung, cánh phùng hung diệu vô danh thiệt biện chi đồ', 'Chỉ lẻo mép, không nên việc.'],
      ['Tham Lang', 'Văn Khúc Tham Lang đồng cung, chính sự điên đảo', 'Ưa ngụy biện, phá kỷ cương.'],
      ['Tả Hữu, Kình Đà', 'Tả Hữu Xương Khúc ngộ Dương Đà, đương sinh dị chí', 'Có nốt ruồi hay bớt lạ.'],
      ['Cự Môn', 'Văn Khúc Cự Môn đồng cung táng chí', 'Giỏi nói mà không làm.']
    ] },
    { t: 'h', x: 'Thiên Khôi, Thiên Việt', i: 'quote' },
    { t: 'table', head: ['Đi cùng', 'Câu phú', 'Nghĩa'], rows: [
      ['Ở Tử', 'Khôi Việt đan thủ Tử, hữu quý tử', 'Con tài giỏi.'],
      ['Đà, Kỵ ở Di', 'Khôi Việt đa văn ngộ Đà Kỵ, thiên di dật sĩ', 'Giỏi mà ẩn dật.'],
      ['Ở Phối', 'Thiên Khôi Thiên Việt phu phụ mỹ lệ', 'Vợ hay chồng đẹp.'],
      ['Mệnh, Thân', 'Khôi Việt Mệnh Thân vi trưởng tử', 'Con trưởng hoặc nắm quyền trưởng.'],
      ['Ở Tài', 'Khôi Việt đơn thủ Tài Bạch thanh cao, nhất sinh toại ý', 'Tiền bạc như ý.'],
      ['Kỵ, Đế Vượng', 'Khôi ngộ Kỵ trên đầu có tật, Vượng ngộ Khôi thật lắm nốt ruồi', 'Ở Mệnh hay Ách.'],
      ['Linh Hình, Cơ Lương, Nhật Nguyệt', 'Việt, Linh, Hình ngộ Cơ, Lương, hoặc là Nhật Nguyệt ắt chờ lôi kinh', 'Cẩn thận sét, tai nạn điện.'],
      ['Cự Kỵ, Phục Binh, Hình, Hỏa Linh', 'Cự Kỵ nên tránh đò sông. Phục Binh Hình Việt mắc vòng gươm đao. Hỏa Linh Hình Việt khác nào, không bị sét đánh búa dao có ngày', 'Lần lượt: tai nạn nước, dao kiếm, sét hoặc dao búa.'],
      ['Ở Di', 'Việt Khôi là cách ung dung, Việt thường nhờ bạn, Khôi thường gặp sang', 'Việt nhờ bạn, Khôi gặp người sang.'],
      ['Hình ở Ách', 'Cung Giải mà ngộ Khôi Hình, số người mắc phải pháp hình đau thương', 'Hay dính chuyện pháp luật.']
    ] },
    { t: 'h', x: 'Tả Phù, Hữu Bật', i: 'users' },
    { t: 'table', head: ['Đi cùng', 'Câu phú', 'Nghĩa'], rows: [
      ['Thiên Tướng', 'Phụ Bật phùng Thiên Tướng đích thị lương y', 'Thầy thuốc giỏi.'],
      ['Quả Tú, cát tinh', 'Hữu Bật phùng Quả Tú tất dã trường sinh. Tả Phụ phùng cát tinh bất vi yểu triết', 'Thọ.'],
      ['Mệnh trống', 'Tả Hữu đơn thủ, chiếu Mệnh, ly tông thứ xuất', 'Con bà thứ, hoặc phải xa quê.'],
      ['Liêm, Kình', 'Tả Hữu Trinh Dương lao hình lực', 'Vướng tù tội.'],
      ['Thiên Tướng', 'Hữu Bật Thiên Tướng phúc lai lâm', 'Có phúc.'],
      ['Tử Vi, Cơ Nguyệt Đồng Lương, Sát Phá Tham', 'Phụ Bật ái nhập mộ cung, nhược phùng đế tượng, văn đoàn, võ cách hoạnh phát tài danh', 'Ở Tứ Mộ gặp các bộ này: phát nhanh tài danh.'],
      ['Thiên Phủ', 'Tả Phủ đồng cung tôn cư vạn thừa', 'Tả Phù cùng Thiên Phủ: chức vị cao.'],
      ['Ở Tài, Quan', 'Tả Hữu Tài Quan kiêm hiệp củng, y lộc phong doanh', 'Tiền tài sung túc.'],
      ['Giáp Tử Vi', 'Phụ Bật giáp Đế phúc lai lâm', 'Vinh hiển.'],
      ['Long Phượng', 'Tả Hữu Mệnh viên Long Phượng, chung thân phú quý', 'Cả đời phú quý.']
    ] },
    { t: 'h', x: 'Long Trì, Phượng Các, Thai Tọa', i: 'home' },
    { t: 'table', head: ['Đi cùng', 'Câu phú', 'Nghĩa'], rows: [
      ['Mão Dậu', 'Phượng Long Mão Dậu ấy ai, trước sau vinh hiển trong ngoài nổi danh', 'Vinh hiển, nổi danh.'],
      ['Xương Khúc, Tả Hữu', 'Phượng Long nhan sắc dịu dàng, Khúc Xương Tả Hữu ấy làng tài hoa', 'Đẹp, dịu. Thêm Xương Khúc Tả Hữu thì có tài văn chương, mỹ thuật.'],
      ['Hổ, Cái', 'Tứ Linh Hổ Cái Phượng Long, công danh quyền thế lẫy lừng một phen', 'Có công danh, quyền thế.'],
      ['Thai Tọa, Phong Cáo', 'Thai Tọa Phong Cáo hiển ấm thừa quang', 'Ở Mệnh hay Phúc: hưởng phúc ấm tổ tiên.'],
      ['Thai Tọa ở Tứ Mộ', 'Mộ trung Thai Tọa văn mưu võ lược kiêm ưu', 'Giỏi cả văn lẫn võ.']
    ] },
    { t: 'h', x: 'Tứ Hóa', i: 'cycle' },
    { t: 'table', head: ['Đi cùng', 'Câu phú', 'Nghĩa'], rows: [
      ['Lộc Tồn nhị hợp', 'Minh Lộc Ám Lộc vị chí công khanh', 'Một Lộc ở Mệnh, một Lộc nhị hợp: chức rất to.'],
      ['Song Lộc', 'Song Lộc lưỡng ngộ, Thái công vũ lược siêu quần', 'Tài giỏi. Tốt nhất là một Lộc ở, một Lộc chiếu hoặc hợp.'],
      ['Lộc ở Di', 'Hóa Lộc Tý Ngọ vị Thiên Di, Phu Tử văn chương cái thế', 'Nổi danh văn chương.'],
      ['Song Lộc, Tam Không', 'Mệnh vô chính diệu hoan ngộ Tam Không, hựu Song Lộc phú quý khả kỳ', 'Mệnh trống có Thiên, Địa, Tuần Không cùng Song Lộc: phú quý lớn.'],
      ['Quyền, Lộc Tồn, sát', 'Quyền Lộc trùng trùng, sát tấu hữu hư dự chi long', 'Có danh không có thực.'],
      ['Quyền, Kình Đà Không Kiếp', 'Hóa Quyền ngộ Dương Đà Không Kiếp, thính sàm di lụy, quan tai biếm chích', 'Mất chức vì nghe nịnh hoặc bị vu oan.'],
      ['Kỵ, Đà, Tuế', 'Kỵ Đà Thái Tuế Thân cung, khỏi nạn nào được ung dung mấy người', 'Khó tránh nạn.'],
      ['Kỵ, Đà', 'Đà Kỵ Tật Ách trùng gia, âm hư chứng ấy tất là hiếm con', 'Nữ khó có con.'],
      ['Kỵ, Đà ở Tử', 'Số muộn màng gái trai ôm ẵm, vì Kỵ Đà len lỏi cung con', 'Muộn con.'],
      ['Cự, Đà, Hổ', 'Cự Kỵ mộ cung nhi giao Đà Hổ, xa mã hạn hành', 'Hạn gặp ở Tứ Mộ: tai nạn xe, té ngã.']
    ] },
    { t: 'h', x: 'Lộc Tồn', i: 'c_tai' },
    { t: 'table', head: ['Đi cùng', 'Câu phú', 'Nghĩa'], rows: [
      ['Triệt ở Bào', 'Lộc Tồn ngộ Triệt cư Huynh đệ, nam trưởng bôn ba', 'Anh trưởng bôn ba. Hạn đến đây hay bị thuyên chuyển.'],
      ['Thủ Mệnh', 'Lộc Tồn hậu trọng đa y lộc', 'Người đầy đặn, tiền bạc đủ, nhất là nữ.'],
      ['Mã, Không Kiếp, Tuế', 'Lộc Mã kỵ Không Kiếp Thái Tuế', 'Suốt đời không vừa ý, tiền nay có mai hết.'],
      ['Mã', 'Lộc Mã giao trì, vượng phu ích tử', 'Lộc Mã một ở một chiếu, nữ: lợi chồng con.'],
      ['Lương', 'Lộc phùng Lương miếu, bảo tư tài ích dữ tha nhân', 'Khéo giữ của, thích cho vay lấy lời.'],
      ['Hóa Lộc', 'Hợp Lộc củng Lộc khả thành võ nghiệp', 'Một ở Mệnh, một ở Di: phát về võ.']
    ] },
    { t: 'h', x: 'Thiên Mã', i: 'compass' },
    { t: 'table', head: ['Đi cùng', 'Câu phú', 'Nghĩa'], rows: [
      ['Lương', 'Nữ mệnh Thiên Mã ngộ Thiên Lương ấm, tiện nhi thả dâm', 'Mệnh Tỵ Hợi: phú xưa chê về nết.'],
      ['Hình, Khốc', 'Mã ngộ Hình nhi phùng Thiên Khốc, hoàn phát võ công', 'Thành công binh nghiệp.'],
      ['Hợp hành Mệnh', 'Thiên Mã nhập Mệnh, mẫn tiệp đa năng', 'Giỏi giao tiếp, đa năng.'],
      ['Tam Thai', 'Thiên Mã ngộ Tam Thai anh hùng vô đối', 'Giỏi ở mọi lĩnh vực.'],
      ['Tuần Triệt', 'Mã ngộ Không vong, chung thân bôn tẩu', 'Suốt đời vất vả.'],
      ['Tuần Triệt, Tả Hữu ở Tử', 'Tử cung Thiên Mã phùng Không, gặp sao Phụ Bật một vùng sanh đôi', 'Sinh đôi.'],
      ['Vũ Cơ Lộc Hỷ Hồng', 'Vũ Cơ Lộc Mã Hỷ Hồng, hôn nhân vận ấy đèo bồng thất gia', 'Hạn cưới hỏi.'],
      ['Tang Môn ở Bào', 'Tang Môn ngộ Mã đinh ninh, mỗi người một xứ gia đình quạnh hiu', 'Anh chị em ly tán.'],
      ['Tuần Triệt ở Phối', 'Tuần Triệt ngộ Mã ưu phiền, bỏ chồng bỏ vợ trốn miền xa khơi', 'Vợ chồng xa nhau.'],
      ['Cơ Lương Lộc', 'Cơ Lương Lộc Mã ấy ai, Thạch Sùng kim ốc có sai đâu là', 'Rất giàu.'],
      ['Hỷ Thần, Hoa Cái ở Di', 'Hỷ Thần, Hoa Cái yêu vì, Lộc Mã hội hợp nhiều khi ngoại tài', 'Hay có tiền bất ngờ.'],
      ['Đào ở Di', 'Chơi bời du thủy du san, Thiên Di Đào Mã họp làng kết giao', 'Hay đi chơi.'],
      ['Kình ở Quan', 'Kình Tứ Mộ, Mã triều lai, biên cương ắt hẳn ra tài võ công', 'Thành công thời loạn.'],
      ['Hỏa Linh ở Quan', 'Hỏa Linh hợp Mã một nhà, hoặc nghề cơ khí hoặc là chở chuyên', 'Nghề cơ khí, vận tải.']
    ] }
  ],
  remember: ['Xương Khúc cần cát tinh mới nên việc.', 'Khôi Việt kỵ Đà Kỵ Hình.', 'Lộc kỵ sát tinh, Tuần Triệt.', 'Mã kỵ Không vong.']
}

export default lesson
