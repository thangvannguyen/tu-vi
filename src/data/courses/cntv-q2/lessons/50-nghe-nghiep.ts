import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'nghe-nghiep',
  title: 'Chọn nghề theo bộ sao', sub: 'Văn, võ, nghệ thuật, kinh doanh, y khoa, kỹ nghệ, tu hành', i: 'c_quan', min: 15,
  goals: ['Tìm nhóm nghề hợp từ Mệnh, Tài, Quan.', 'Dùng phụ tinh để thu hẹp lĩnh vực.', 'Phân biệt nghề và sở thích.'],
  blocks: [
    { t: 'lead', x: 'Xem ở ba cung **Mệnh, Tài, Quan** và cung Thân. Chính tinh cho biết cách làm việc, phụ tinh gợi ý lĩnh vực. Sao sáng thì phát đạt trong nghề, sao hãm thì phải vất vả mới có ăn.' },
    { t: 'h', x: 'Văn chức', i: 'pen' },
    { t: 'p', x: 'Cần Tả Hữu, Xương Khúc, Khôi Việt hội cùng Khoa Quyền Lộc.' },
    { t: 'kv', items: [['Luật pháp', 'Thái Tuế, Thiên Hình, Cự Môn, Quan Phù.'], ['Chính trị', 'Phục Binh, Thiên Không, Bạch Hổ.'], ['Viết văn', 'Tấu Thư, Đà La (mực), Ân Quang, Thiên Quý.']] },
    { t: 'h', x: 'Võ chức', i: 'shield' },
    { t: 'ul', items: ['Vũ Tướng, Sát Phá Tham sáng cùng Tả Hữu, Khoa Quyền Lộc, Thai Tọa, Binh Hình Tướng Ấn: võ chức lớn, uy quyền.', '**Uy dũng**: Mệnh hay Thân có các sao trên sáng, thêm sát tinh đắc.', '**Hóa Quyền** ở Mệnh hay Thân, nhiều sao tốt: ra ngoài có oai.', 'Các bộ khác: Tử Phủ Vũ Tướng (cầm quyền chính trị), Tướng Quân với Thiên Mã, Thiên Mã với Lực Sĩ.'] },
    { t: 'h', x: 'Nghệ thuật', i: 'sparkle' },
    { t: 'note', tone: 'key', title: 'Ba sao của tay nghề', x: 'Nghề nghệ thuật nào cũng phải có **Tấu Thư, Hồng Loan hoặc Thiên Cơ**. Không có thì chỉ là hiểu biết hay sở thích, chưa phải nghề.' },
    { t: 'table', head: ['Nghề', 'Các sao'], rows: [
      ['Thơ văn', 'Tả Hữu, Xương Khúc. Nhật ở Hợi cùng nhiều văn tinh: văn chương đanh thép, thuyết lý hùng hồn'], ['Nhạc', 'Đủ ba sao: **Tấu Thư** (ngón đàn, sự linh mẫn), **Hóa Lộc** (biết thưởng thức), **Phượng Các** (đôi tai). Thêm sao khoa giáp thì dạy nhạc, khảo cứu'],
      ['Ca múa nhạc', 'Long Phượng, Xương Khúc, Tấu Thư, Riêu'], ['Vẽ', 'Tấu Thư hay Thiên Cơ, cùng Hồng Loan (hoa tay). Thêm Long Phượng càng tốt. Tả Hữu, Long Phượng, Thai Tọa cũng vẽ giỏi'],
      ['Thủ công mỹ nghệ', 'Tấu Thư, Hồng Loan'], ['Thêu, may, thời trang', 'Tấu Thư, Hồng Loan hay Thiên Cơ, thêm Kiếp Sát hay Thiên Hình'], ['Nấu ăn', 'Thiên Trù, Tấu Thư, Hóa Lộc, Hồng Loan, thêm Long Trì hay Hóa Kỵ'],
      ['Diễn viên', 'Đào Hoa, Tấu Thư, Thiên Hỷ, Vũ Khúc'], ['Kịch, vũ', 'Các sao của nhạc và họa, thêm Đào Hoa, Vũ Khúc, Thiên Hỷ, Hỷ Thần. Hiển vinh thì cần Xương Khúc hay Thái Âm sáng, xuất chúng thì cần Khôi Việt'],
      ['Ca hát', 'Các sao của kịch, thêm Phá Toái hay Phượng Các'], ['Thẩm mỹ', 'Đào Hoa, Hồng Loan cùng Mộc Dục hay Hoa Cái']
    ] },
    { t: 'h', x: 'Kinh doanh', i: 'c_tai' },
    { t: 'table', head: ['Bộ sao', 'Kiểu kinh doanh'], rows: [
      ['Vũ Tham', 'Kinh doanh, thương mại'], ['Hóa Lộc, Lộc Tồn, Thiên Mã', 'Thương mại, lưu động, phân phối'], ['Vũ Phủ', 'Ngân hàng'], ['Vũ, Tham, Kình, Sát', 'Kỹ nghệ'], ['Tử Phủ sáng cùng Kình Dương đắc', 'Buôn bán phát đạt'],
      ['Sát Phá Tham sáng, Tả Hữu, sát tinh đắc', 'Buôn xa nhà, trước thất thường, sau giàu lớn'], ['Vũ Khúc ở Di, cung Tứ Mộ', 'Buôn bán giỏi, lộc ngày càng nhiều'], ['Không Kiếp đắc ở Tứ Sinh, tại Mệnh, Thân, Di, Tài', 'Buôn lậu giỏi, nhưng không giữ được tiền'],
      ['Cự Cơ Mão Dậu, Cơ Lương, Đồng Lương, Đồng Nguyệt ở Ngọ', 'Tính toán tinh, hiểu thị trường, làm ăn lương thiện']
    ] },
    { t: 'p', x: '**Cự Nhật, Tử Phủ sáng** ở Mệnh thì ngay thẳng, an phận, không hợp buôn bán nhỏ. Nếu kinh doanh thì nên bán chính chuyên môn của mình.' },
    { t: 'h', x: 'Khoa học, kỹ thuật', i: 'calc' },
    { t: 'kv', items: [
      ['Cơ khí, kỹ sư', 'Thiên Cơ.'], ['Điện', 'Thái Âm, Thái Dương, Thiếu Âm, Thiếu Dương.'], ['Kiến trúc', 'Long Phượng (nhà cửa, cảnh trí), Thái Âm (bất động sản), Tấu Thư, Hồng Loan (hoa tay).'],
      ['Công nhân kỹ nghệ', 'Phá Quân ở Dần Thân Thìn Tuất, Thất Sát, Kình với Vũ, Liêm Phá, Tham, Thiên Cơ, Thiên Hình, Kiếp Sát với Kình, Hỏa Linh gặp Liêm hay Phá. Hãm thì làm cực. Muốn là chủ hay kỹ sư thì các bộ này phải sáng hoặc có Tuần Triệt, thêm sao học vấn và sao thương mại.'],
      ['Thủ công rất tinh', 'Tham Vũ sáng gặp Kình, Sát. Vũ Phá ở Tỵ Hợi. Liêm Phá ở Mão Dậu.'], ['Nghề lạ, nhiều sáng kiến', 'Mệnh hay Thân có Tướng, Cơ. Tài ở Tứ Mộ có tài tinh, hoặc Di có Thiên Phủ.'], ['Thợ rèn, đồ tể', 'Liêm Tham ở Tỵ Hợi gặp nhiều sát tinh. Cũng có khi thích làm ruộng, trồng tỉa, săn bắn.']
    ] },
    { t: 'h', x: 'Y khoa', i: 'heart' },
    { t: 'table', head: ['Chuyên khoa', 'Các sao'], rows: [
      ['Y học nói chung', 'Thiên Tướng, Thiên Y'], ['Dược', 'Thiên Y, Hóa Kỵ'], ['Giải phẫu, châm cứu', 'Thiên Hình, Kiếp Sát'], ['Mắt, thần kinh, tâm linh', 'Thái Âm, Thái Dương'], ['Răng', 'Tuế Phá'], ['Tai mũi họng', 'Phượng Các, Long Trì, Phá Toái'], ['Sản, phụ khoa', 'Mộc Dục, Thai, hay Đào Hoa, Hồng Loan'],
      ['Nam khoa', 'Thiên Riêu, Kình Dương'], ['Trĩ', 'Hỷ Thần'], ['Ung thư', 'Bạch Hổ, Địa Kiếp'], ['Thẩm mỹ', 'Đào Hoa, Hồng Loan, Hoa Cái'], ['Chỉnh hình', 'Thiên Mã, hay Kình Đà'], ['Tổng quát', 'Hóa Kỵ mà không có sao chuyên khoa']
    ], cap: 'Thêm Thái Tuế, Lưu Hà, Hóa Khoa, Xương Khúc: dạy và viết về y khoa. Thêm Khôi Việt: nổi danh trong ngành.' },
    { t: 'h', x: 'Tu hành, hướng Đạo', i: 'lotus' },
    { t: 'ul', items: ['Tử Tham ở Mão Dậu gặp Không Kiếp, hoặc có Thiên Phủ cùng tam Không: muốn tĩnh mịch để tu dưỡng.', 'Mệnh vô chính diệu gặp nhiều sát tinh: thích xa lánh trần tục. Có nhiều văn tinh thì được hưởng phúc.', 'Thiên Không ở Mệnh: có duyên với Đạo.'] },
    { t: 'example', i: 'pen', title: 'Áp vào lá số giả định', x: ['Tài có Nhật Lương, Hóa Lộc, Thiên Khôi, Hữu Bật. Quan có Thái Âm, Hóa Khoa, Lộc Tồn, Tả Phù.', 'Kiểu làm: chuyên môn, uy tín, giúp người. Lĩnh vực: giáo dục, y dược, nghiên cứu.'] },
    { t: 'note', tone: 'key', x: 'Lá số chỉ là một ý kiến. Sở thích, sức học, hoàn cảnh và thị trường cũng có quyền nói.' }
  ],
  remember: ['Chính tinh: cách làm. Phụ tinh: lĩnh vực.', 'Xem Mệnh, Tài, Quan và Thân.', 'Tay nghề: Tấu Thư, Hồng Loan, Thiên Cơ.', 'Sao sáng thì phát đạt, sao hãm thì vất vả.']
}

export default lesson
