import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'phu-tinh-nho',
  title: 'Phụ tinh nhỏ và ba vòng sao', sub: 'Học theo nhóm, không học từng sao', i: 'cycle', min: 11,
  goals: ['Xếp được các sao nhỏ vào nhóm tính chất.', 'Hiểu nhịp của ba vòng sao.', 'Biết khi nào được phép bỏ qua sao nhỏ.'],
  blocks: [
    { t: 'lead', x: 'Khoảng 70 sao còn lại chỉ góp chừng một phần mười vào kết quả. Nhớ theo nhóm là đủ, cần chi tiết thì mở từ điển.' },
    { t: 'table', head: ['Nhóm', 'Các sao', 'Ý chung'], rows: [
      ['Phúc', 'Quang Quý, Quan Phúc, Thiên Thọ, Tam Giải, Tứ Đức, Tràng Sinh, Đế Vượng, Thiên Hỷ, Hỷ Thần', 'Che chở, may mắn, bớt nạn'],
      ['Văn', 'Thai Phụ, Phong Cáo, Quốc Ấn, Lưu Niên Văn Tinh', 'Bằng cấp, giấy khen, địa vị'],
      ['Quyền', 'Quốc Ấn, Quan Đới, Tướng Quân, Đường Phù', 'Oai, chức vụ'],
      ['Đài các', 'Tam Thai, Bát Tọa, Lâm Quan, Hoa Cái, Đường Phù', 'Sang, thích đẹp, ung dung'],
      ['Hao, bại', 'Song Hao, Tang Hổ, Khốc Hư, Suy, Bệnh, Tử, Mộ, Tuyệt', 'Hao tốn, buồn lo, sa sút'],
      ['Ám', 'Thiên Riêu, Phục Binh, Cô Quả, Quan Phù, Quan Phủ, Thương Sứ', 'Thị phi, ngầm cản, cô lẻ'],
      ['Trung tính', 'Dưỡng, Thiên Tài, Thiên Y, Thiên Trù', 'Tùy sao đi cùng']
    ] },
    { t: 'h', x: 'Một vài sao nhỏ hay gặp', i: 'bulb' },
    { t: 'kv', items: [
      ['Cô Thần, Quả Tú', 'Ở cung chỉ người thì lẻ loi, ít gần; ở Tài, Điền thì **giữ của** tốt.'],
      ['Đại Hao, Tiểu Hao', 'Tiền ra. Riêng tại Mão, Dậu gặp Cự Cơ thì thành dòng tiền lớn.'],
      ['Tang Môn, Bạch Hổ', 'Lo buồn; đắc ở Dần Thân Mão Dậu thì thành nghị lực.'],
      ['Đẩu Quân', 'Kỹ tính, giữ của, ít bạn. Hợp cung Tài và Điền.'],
      ['Long Trì, Phượng Các', 'Thanh tú, ôn hòa, may về nhà cửa và cưới hỏi.'],
      ['Thiên Y', 'Có Thiên Tướng, Quan Phúc thì hợp nghề y; vào hạn thì chú ý sức khỏe.'],
      ['Phi Liêm', 'Nhanh: gặp tốt thì may đến nhanh, gặp xấu thì rủi cũng nhanh.']
    ] },

    { t: 'h', x: 'Ba vòng sao', i: 'cycle' },
    { t: 'compare', cols: [
      { t: 'Thái Tuế', i: 'user', tone: 'red', items: ['An theo Chi năm sinh.', 'Luôn đi thuận.', 'Nói về tính cách, cách ứng xử.'] },
      { t: 'Lộc Tồn (Bác Sĩ)', i: 'c_tai', tone: 'gold', items: ['An theo Can năm sinh.', 'Dương nam, âm nữ đi thuận.', 'Nói về lộc và may rủi.'] },
      { t: 'Tràng Sinh', i: 'seed', tone: 'jade', items: ['An theo Cục.', 'Dương nam, âm nữ đi thuận.', 'Nói về nhịp sinh, lớn, tàn.'] }
    ] },
    { t: 'fig', d: 'ring', o: { ring: 'truongSinh' }, title: 'Vòng Tràng Sinh', cap: 'Như một đời cây: nảy mầm, lớn, đạt đỉnh, tàn rồi ươm mầm mới.' },
    { t: 'note', tone: 'tip', title: 'Khi nào bỏ qua', x: 'Sao nhỏ đứng một mình, trái với chính tinh sáng: bỏ qua. Ba bốn sao nhỏ **cùng ý** tụ ở một cung: lúc đó mới đưa vào lời luận.' },
    { t: 'note', tone: 'heart', x: 'Các bài sau ghi đủ nghĩa từng sao theo sách, kể cả những câu rất nặng. Đó là nghĩa của riêng sao ấy. Đừng lấy một câu ra để nói về người khác.' }
  ],
  remember: ['Sao nhỏ học theo nhóm, cần thì tra.', 'Chỉ vòng Thái Tuế luôn đi thuận.', 'Nhiều sao nhỏ cùng ý mới đáng kể.']
}

export default lesson
