import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'phu-tu-phu-vu-tuong',
  title: 'Câu phú: Tử Vi, Thiên Phủ, Vũ Khúc, Thiên Tướng', sub: 'Vua, kho, tiền và ấn trong lời phú xưa', i: 'crown', min: 14,
  goals: ['Tra được câu phú theo sao và sao đi cùng.', 'Biết khi nào đế tinh mạnh, khi nào chỉ có hư danh.'],
  blocks: [
    { t: 'lead', x: 'Mỗi dòng gồm sao đi cùng, câu phú và nghĩa. Dùng để tra khi thấy bộ sao ấy, đừng đọc một lượt cho thuộc.' },
    { t: 'h', x: 'Tử Vi', i: 'crown' },
    { t: 'table', head: ['Đi cùng', 'Câu phú', 'Nghĩa'], rows: [
      ['Khoa Quyền Lộc', 'Tử Vi cư Tý Ngọ, Khoa Quyền Lộc chiếu tối vi kỳ', 'Rất tốt, hóa giải hung tinh.'],
      ['Không sát tinh', 'Tử Vi cư Ngọ, vô sát tinh, chức hữu tam công', 'Tử Vi thủ Mệnh ở Ngọ: chức vị rất lớn.'],
      ['Tuổi Nhâm, Giáp', 'Tử Vi nam Hợi nữ Dần cung, Nhâm Giáp sinh thân phú quý đồng', 'Nam Mệnh ở Hợi, nữ Mệnh ở Dần, tuổi Nhâm Giáp: rất phú quý.'],
      ['Thiên Phủ', 'Tử Phủ đồng cung chung thân phúc hậu', 'Tử Phủ cùng thủ Mệnh ở Dần Thân: cả đời phúc hậu.'],
      ['Thất Sát', 'Tử Vi năng hóa Thất Sát vi quyền', 'Tử Sát ở Tỵ Hợi: oai nghiêm, vua xuất chinh có tướng giỏi theo.'],
      ['Thất Sát, Không vong', 'Tử Vi Thất Sát gia Không vong, hư danh thụ ấm', 'Có tiếng mà không có thực quyền.'],
      ['Xương Khúc', 'Đế lạc nhàn cung, gia Xương Khúc đa ngôn giảo hoạt', 'Tử Vi ở Tý Mão Dậu gặp Xương Khúc: hay nói quá sự thật.'],
      ['Quyền Lộc, Kình Đà', 'Tử Vi Quyền Lộc ngộ Dương Đà, tuy hoạnh cát nhi vô đạo', 'Có phát nhưng thiếu đạo đức.'],
      ['Không Kiếp, Đào Hồng', 'Tử Vi mạc phùng Không Kiếp, Hồng Đào nhập Mệnh giảm thọ', 'Mệnh có Tử Vi mà gặp cả bốn sao thì giảm thọ.'],
      ['Phủ, Tuần', 'Tử Phủ đồng cung, Tuần Không xâm nhập, Đế vô quyền nan giải hung tinh hạn ngộ', 'Hạn gặp Tử Phủ có Tuần: vua bị kìm, khó giải họa.'],
      ['Phủ, ba Hóa, Kình, Bật', 'Dần cung, Phủ Vi hội tam Kỳ, Kình Bật cư lai, xuất võ do văn, quyền hành cứ phục chúng nhân, mạc phùng Không Kiếp hư vô', 'Có tài văn mà theo nghiệp võ, được nể. Gặp Không Kiếp thì hỏng hết.'],
      ['Phá, Tả Hữu, Hồng Lộc Khoa', 'Tử Phá Mộ cung vô ưu họa ách, vận lai Phụ Bật nguyện vọng đắc như cầu, Thân kiêm Hồng Lộc Hóa Khoa khánh hội long vân', 'Tử Phá ở Tứ Mộ không sợ tai ách. Hạn có Tả Hữu thì được như ý, Thân có Hồng Lộc Khoa thì gặp thời.'],
      ['Triệt', 'Đế tọa Thiên La, Thân cư Triệt xứ, Giáp Kỷ nhân chung niên nan toại chí, đa trái thê nhi', 'Tử Vi ở Thìn, Thân có Triệt, tuổi Giáp Kỷ: khó vừa ý, nam khổ vì vợ con.'],
      ['Sát, Hỏa, Tuyệt', 'Tử Sát Tốn cung, đề huề bảo kiếm, Hỏa Tuyệt nhập xâm đa sát. Hạn hội Hồng Khoa Ấn Mã dị lập chiến công', 'Tử Sát ở Tỵ thì tốt, gặp Hỏa Tuyệt thì xấu. Hạn có Hồng Khoa Ấn Mã dễ lập công.'],
      ['Phủ Vũ Tướng, cát tinh', 'Tử Phủ Vũ Tướng, Tả Hữu Long Phượng, Khoa Quyền Lộc Ấn, quần thần khánh hội chi cách, gia Kình Kiếp loạn thế nan thành đại sự', 'Vua có đủ bầy tôi giỏi. Gặp Kình Kiếp thì hỏng.'],
      ['Tham, Khôi Việt', 'Tử Tham Khôi Việt phương Đoài, Long thần kỳ đảo ai ai cúng dường', 'Tử Tham ở Dậu gặp Khôi Việt: dễ làm nghề cúng tế.']
    ] },
    { t: 'h', x: 'Thiên Phủ', i: 'c_tai' },
    { t: 'table', head: ['Đi cùng', 'Câu phú', 'Nghĩa'], rows: [
      ['Thanh Long, Tuần', 'Thiên Phủ tối kỵ Không tinh, nhi ngộ Thanh Long, phản vi cát tường', 'Kho rất sợ Tuần, nhưng thêm Thanh Long thì lại tốt.'],
      ['Tuần', 'Phủ cư Địa Võng nhược lâm Tuần Không, Nhâm Đinh tuế, mãn thế hoài bão nan phùng vận lộ', 'Phủ ở Tuất bị Tuần, tuổi Nhâm Đinh: cả đời hoài bão khó đạt.'],
      ['Thiên Tướng', 'Thiên Phủ cư Ngọ Tuất, Thiên Tướng lai triều, Giáp nhân nhất phẩm chi quý', 'Có Tướng chầu, tuổi Giáp: chức vị rất cao.'],
      ['Thiên Tướng', 'Phủ Tướng lai triều, chung thân phúc lộc', 'Mệnh có Phủ Tướng chiếu, hợp: suốt đời có phúc lộc.'],
      ['Vũ Khúc', 'Phủ, Vũ Khúc an bài cung Tý. Người Giáp Đinh cách ấy rất hay. Phải gặp Tuần Kiếp rủi thay, tiếng bia miệng xấu tháng ngày không yên. Nhưng gặp tuổi Canh, Nhâm chế ngự, phúc tài kia vẫn cứ hanh thông', 'Mệnh Tý có Phủ Vũ: tuổi Giáp Đinh rất đẹp, gặp Tuần Kiếp thì uổng. Tuổi Canh Nhâm thì vẫn hưởng được.'],
      ['Thiên Hình', 'Thiên Phủ cư Tài bạch diệt thị đa tài, ngộ Thiên Hình tất hao tổn', 'Phủ sáng ở Tài thì nhiều tiền, gặp Hình thì hao.']
    ] },
    { t: 'h', x: 'Vũ Khúc', i: 'c_tai' },
    { t: 'table', head: ['Đi cùng', 'Câu phú', 'Nghĩa'], rows: [
      ['Linh, Xương, Đà', 'Linh Xương Đà Vũ hạn chí đầu hà', 'Hạn gặp đủ bốn sao: rất xấu, họa do Xương Đà. “Đầu hà” là ngã xuống sông.'],
      ['Tham Lang', 'Vũ Tham Thìn Tuất, Mậu Canh dương nữ vô hạnh hữu tài. Không Kiếp hung kiến phùng Hà, Nhẫn vận lâm, mệnh vị nan toàn', 'Nữ tuổi Mậu Canh: có tài mà bị chê về nết. Hạn gặp Không Kiếp, Lưu Hà, Kình thì nguy.'],
      ['Tham, Kỵ', 'Vũ Khúc Tham Lang Hóa Kỵ, kỹ nghệ chi nhân', 'Người có nghề giỏi.'],
      ['Phá Quân', 'Vũ Phá Tỵ Hợi đãng tử vô lương', 'Ích kỷ, nhiều thủ đoạn, không thích khuôn khổ.'],
      ['Cô Thần', 'Vũ Khúc Cô Thần, Hàn Nguyên tần tần khử quỷ', 'Giỏi đạo pháp trừ tà.']
    ] },
    { t: 'h', x: 'Thiên Tướng', i: 'c_quan' },
    { t: 'table', head: ['Đi cùng', 'Câu phú', 'Nghĩa'], rows: [
      ['Binh, Ấn, Song Hao', 'Tỵ Hợi Tướng Binh Ấn nhập ư Bính Nhâm nhân, quyền hành chấn động, vận hữu Lộc Quyền Hao diệu, tài sản vượng tăng', 'Tuổi Bính Nhâm quyền chức cao. Vận gặp Quyền Lộc, Song Hao hay Phá Quân đắc thì phát tiền.'],
      ['Đào Hồng, Tả Hữu, Quyền, Xương', 'Tướng lâm Chấn địa, Đào Hồng Tả Hữu Quyền Xương, diện hoa vũ bá, vận phùng Phá Đà Kình Kiếp, Lã Bố do dâm mãn kiếp', 'Mệnh Mão: đẹp, võ giỏi. Vận gặp Phá Đà Kình Kiếp thì như Lã Bố, hỏng vì tình.'],
      ['Tham Liêm Vũ Phá, Kình Đà', 'Thiên Tướng, Tham Liêm Vũ Phá Dương Đà sát tấu, xảo nghệ an nhân', 'Giỏi tay nghề, tạo được cuộc sống yên.'],
      ['Cái, Đào, Khúc, Mộc', 'Thiên Tướng tối hỷ cư Thê vị. Tướng ngộ Cái Đào Khúc Mộc thuần tước dâm phong, hạn ngộ Cơ Riêu vô phu nan giải cố miên', 'Nam có Tướng ở cung Thê: vợ đảm. Nữ có Tướng cùng các sao này: đẹp, nhu cầu tình cảm mạnh, càng rõ khi hạn gặp Cơ Riêu.'],
      ['Liêm, Tả Hữu', 'Tỵ Ngọ Tướng Liêm phùng Phụ Bật, thái y đắc thế', 'Thầy thuốc giỏi.'],
      ['Tử, Phá, Đế Vượng', 'Tử Tướng Thân phùng Phá, kiêm ngộ Vượng Tuần, đa mưu yếm trá', 'Gian hùng, lắm thủ đoạn.'],
      ['Tử Vi ở Thìn Tuất', 'Thiên Tướng Tử Vi Thìn Tuất khởi, nan đạt công danh chi chí', 'Không có cát tinh thì khó đạt công danh.'],
      ['Phong Cáo', 'Ấn mang liệt vị phong hầu, sao lành Tướng Cáo hội vào Mệnh cung', 'Tướng gặp Phong Cáo: địa vị cao.']
    ] }
  ],
  remember: ['Đế tinh cần bầy tôi.', 'Tử Phủ sợ Không Kiếp, Tuần.', 'Vũ Khúc kỵ Linh Xương Đà.', 'Phú nói quá, phải xem cả lá số.']
}

export default lesson
