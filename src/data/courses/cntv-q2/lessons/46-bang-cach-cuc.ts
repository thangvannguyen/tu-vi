import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'bang-cach-cuc',
  title: 'Bảng các cách cục đẹp', sub: 'Phú cục, quý cục, phi thường cách và trung cách', i: 'sparkle', min: 13,
  goals: ['Tra được một cách khi thấy tên.', 'Biết thượng cách khác phi thường cách ở đâu.', 'Nhận ra dấu hiệu người thông minh.'],
  blocks: [
    { t: 'lead', x: 'Tên cách nghe văn vẻ nhưng lý lẽ đơn giản: sao đúng chỗ, có bạn tốt hai bên. Bài này để **tra**, không cần học thuộc.' },
    { t: 'h', x: 'Phú cục: các cách giàu', i: 'c_tai' },
    { t: 'table', head: ['Cách', 'Điều kiện'], rows: [
      ['Tài ấm giáp ấn', 'Thiên Tướng sáng ở Mệnh, Điền, Tài, có Thiên Lương giáp. Lương là Ấm, Tướng là Ấn: giàu nhờ phúc.'], ['Phủ Ấn củng thân', 'Cung Thân có Phủ, Tướng sáng hợp chiếu. Kho tiền đầy, không được phạm Tuần Triệt.'],
      ['Kim xán quang huy', 'Thái Dương ở Ngọ tại Mệnh, Điền, Tài.'], ['Nhật Nguyệt giáp tài', 'Tham Vũ sáng ở Sửu, hoặc Thiên Phủ ở Mùi, tại Mệnh, Điền, Tài, có Nhật Nguyệt giáp hai bên.'],
      ['Nhật Nguyệt chiếu bích', 'Mệnh, Điền, Tài ở Sửu, Nhật Nguyệt ở Mùi chiếu sang, hoặc ngược lại.'], ['Tài lộc giáp Mã', 'Thiên Mã ở Mệnh, Điền, Tài, có Vũ Khúc và Lộc giáp.']
    ] },
    { t: 'h', x: 'Quý cục: các cách sang', i: 'c_quan' },
    { t: 'p', x: 'Tất cả xét ở cung **Mệnh hoặc Quan**.' },
    { t: 'table', head: ['Cách', 'Điều kiện'], rows: [
      ['Kim dư phù giá (xe vàng phò vua)', 'Tử Vi sáng, có Tả Hữu, Thiếu Dương, Thiếu Âm giáp.'], ['Tử Phủ triều viên', 'Tử Vi sáng thủ, Thiên Phủ chiếu, hoặc ngược lại.'], ['Phụ Bật củng chủ', 'Tử Vi sáng, có Tả Hữu hội chiếu: vua mạnh có bầy tôi.'],
      ['Quần thần khánh hội', 'Như trên, thêm Xương Khúc, Khôi Việt, Long Phượng.'], ['Phủ Tướng triều viên', 'Thiên Phủ sáng thủ, Thiên Tướng sáng chiếu, hoặc ngược lại.'], ['Cự Cơ Mão Dậu', 'Ở Mão tốt hơn Dậu. Hợp kinh doanh. Thêm Song Hao là làm ăn lớn.'],
      ['Thất Sát triều đẩu', 'Thất Sát ở Dần Thân, có Tử Phủ chiếu.'], ['Tham Hỏa tương phùng', 'Tham Lang, Hỏa Tinh cùng cung ở Tứ Mộ.'], ['Nhật xuất phù tang', 'Thái Dương ở Mão.'], ['Nguyệt lãng thiên môn', 'Thái Âm ở Hợi. Hợi là quái Càn, là trời.'],
      ['Nguyệt sinh thương hải, Minh châu xuất hải', 'Thái Âm ở Tý. Tý là quái Khảm, là nước.'], ['Nhật Nguyệt đồng lâm', 'Ở Sửu có Nhật Nguyệt ở Mùi chiếu, hoặc ngược lại. Nếu hai sao thủ ngay Mệnh, Quan thì phải có Tuần hoặc Hóa Kỵ.'],
      ['Nhật Nguyệt tịnh minh', 'Ở Mùi, có Nhật ở Mão, Nguyệt ở Hợi. Hoặc ở Sửu, có Nhật ở Tỵ, Nguyệt ở Dậu.'], ['Nhật Nguyệt giáp Mệnh', 'Nhật Nguyệt sáng ở hai bên Mệnh.'], ['Lộc Mã bội ấn', 'Thiên Tướng sáng thủ, Lộc và Mã giáp.'],
      ['Kình Dương nhập miếu', 'Kình Dương ở Tứ Mộ, tốt nhất cho tuổi Thìn Tuất Sửu Mùi.'], ['Tọa quý hướng quý', 'Khôi thủ, Việt chiếu, hoặc ngược lại.'], ['Văn tinh ám củng', 'Xương Khúc cùng chiếu, hoặc một thủ một chiếu. Thêm Khôi Việt, Tuế càng tốt.'],
      ['Khoa Quyền Lộc củng', 'Ba Hóa hội chiếu.'], ['Quyền Lộc sinh phùng', 'Hóa Quyền, Hóa Lộc, Tràng Sinh cùng cung.'], ['Khoa minh Lộc ám', 'Hóa Khoa thủ, Lộc nhị hợp, hoặc ngược lại.'], ['Minh Lộc ám Lộc', 'Hóa Lộc thủ, Lộc Tồn nhị hợp, hoặc ngược lại.'], ['Tài Ấn giáp Lộc', 'Lộc thủ, Vũ Khúc và Thiên Tướng giáp.']
    ], cap: 'Cách Tịnh minh ở Sửu, sách in Nguyệt ở Hợi, nhưng hai cung tam hợp của Sửu là Tỵ và Dậu.' },
    { t: 'example', i: 'target', title: 'Lá số giả định có một cách đẹp', x: ['Mệnh ở Mùi trống, Thái Dương ở Mão và Thái Âm ở Hợi cùng chiếu về: **Nhật Nguyệt tịnh minh**.', 'Nhưng Mão bị Triệt, Hợi bị Tuần. Cách còn đó mà ánh sáng bị che bớt.'] },
    { t: 'h', x: 'Ba bậc của cả lá số', i: 'layers' },
    { t: 'steps', items: [
      { t: 'Phi thường cách', x: 'Mệnh có Tử Phủ Vũ Tướng miếu vượng, Thân có Sát Phá Tham miếu vượng. Cả hai lại có Tả Hữu, Khôi Việt, Xương Khúc, Long Phượng, Đào Hồng, Khoa Quyền Lộc, có Kình Đà Không Kiếp Hình Hổ đắc địa, âm dương thuận lý. Rất hiếm. Phú quý tột bực, danh lưu ngàn thu.' },
      { t: 'Thượng cách', x: 'Cục sinh Mệnh, âm dương thuận lý (tuổi âm thì Mệnh ở cung âm, tuổi dương ở cung dương), bộ sao nào cũng sáng và có nhiều cát tinh. Giàu sang nhưng kém phi thường cách.' },
      { t: 'Trung cách', x: 'Không hoàn hảo: Mệnh Cục khắc nhau, âm dương nghịch lý, hoặc chính tinh lạc lõng. Nghề nghiệp khá giả, không nổi danh.' }
    ] },
    { t: 'h', x: 'Nghề của người trung cách', i: 'layers' },
    { t: 'table', head: ['Bộ sao', 'Hội cùng', 'Thường làm'], rows: [
      ['Cơ Nguyệt Đồng Lương', 'Tả Hữu, Quang Quý, Quan Phúc', 'Thầy thuốc có tiếng'], ['Cơ Nguyệt Đồng Lương', 'Tả Hữu, Khoa Quyền, Khôi Việt, Xương Khúc, Tấu Thư', 'Thầy giáo, nhà báo, nhà văn'], ['Cơ Nguyệt Đồng Lương', 'Tả Hữu, Xương Khúc', 'Nhà in, tiểu công nghệ, buôn bán khá giả'],
      ['Cơ Nguyệt Đồng Lương', 'Tả Hữu, Xương Khúc, Thai Cáo', 'Công chức nhỏ, lãnh đạo làng xã'], ['Cơ Nguyệt Đồng Lương', 'Tướng Ấn, Long Phượng, Đường Phù', 'Thầy phù thủy cao tay'], ['Tử Phủ Vũ Tướng', 'Long Phượng, Tả Hữu, Hình Riêu', 'Thợ rất khéo'],
      ['Thiên Cơ', 'Hồng Đào, Riêu, Tấu Thư', 'Ca, vũ, nhạc nổi tiếng'], ['Thiên Cơ', 'Hồng Loan, Tấu Thư', 'Thợ may, thợ thêu'], ['Sát Phá Tham', 'Hồng Đào, Tấu Thư, Long Phượng', 'Thợ vẽ, họa sĩ'],
      ['Sát Phá Tham', 'Tả Hữu, Quyền Lộc, Nhật Nguyệt hãm', 'Thầy tướng, thầy bói'], ['Thiên Đồng', 'Long Phượng, Hình Riêu, Đào Hồng', 'Thích đồng bóng'], ['Thiên Tướng', 'Quan Phù, Tả Hữu, Tướng Ấn', 'Đi tu, lên hòa thượng']
    ] },
    { t: 'h', x: 'Dấu hiệu thông minh', i: 'brain' },
    { t: 'ul', items: ['Phúc có văn tinh, Mệnh hay Thân có Xương Khúc, Khôi Việt, Tả Hữu hội hợp.', 'Mệnh hay Thân có Tướng, Phá sáng cùng văn tinh: nhiều mưu trí, khéo tay, làm thủ công cũng phát đạt.', '**Tột bực**: Phủ Tướng, Xương Khúc, Khôi Việt, Tả Hữu, Long Phượng, Thai Tọa cùng hội.', 'Nhật Nguyệt sáng chiếu Mệnh, không phạm Tuần Triệt.'] }
  ],
  remember: ['Phú cục xét Mệnh, Điền, Tài.', 'Quý cục xét Mệnh, Quan.', 'Phi thường cách: Mệnh Tử Phủ, Thân Sát Phá Tham.', 'Kiểm Tuần Triệt, Không Kiếp trước khi mừng.']
}

export default lesson
