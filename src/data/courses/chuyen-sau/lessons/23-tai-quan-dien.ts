import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tai-quan-dien',
  title: 'Sao ở cung Tài, Quan, Điền', sub: 'Làm nghề gì, kiếm ra sao, giữ được không', i: 'c_tai', min: 14,
  goals: ['Đọc ba cung này thành một câu chuyện.', 'Biết chính tinh nào hợp cung nào.', 'Nhận ra bộ sao làm hao tiền.'],
  blocks: [
    { t: 'lead', x: 'Quan là **làm**, Tài là **kiếm**, Điền là **giữ**. Xem riêng từng cung thường sai; xem cả ba mới thấy dòng tiền.' },
    { t: 'table', head: ['Tài', 'Điền', 'Phúc', 'Thường thấy'], rows: [
      ['Tốt', 'Kém', '–', 'Kiếm được mà khó tụ'],
      ['Kém', 'Tốt', 'Tốt', 'Cần kiệm mà thành cơ nghiệp'],
      ['Tốt', 'Kém', 'Kém', 'Sung túc một thời'],
      ['Kém', 'Kém', 'Tốt', 'Lúc có lúc không, nhưng không đến nỗi']
    ] },
    { t: 'h', x: 'Cung Tài: tiền đến kiểu gì?', i: 'c_tai' },
    { t: 'table', head: ['Sao', 'Kiểu tiền'], rows: [
      ['Thiên Phủ, Vũ Khúc, Thái Âm', 'Ba tài tinh, ở đây là đúng chỗ. Cần sáng, và Thiên Phủ không nên gặp Tuần Triệt.'],
      ['Tử Vi', 'Dư dả nhờ vị trí; đẹp nhất ở Ngọ hoặc cùng Tướng, Phủ.'],
      ['Thất Sát, Phá Quân, Tham Lang', 'Tiền lớn, vào ra mạnh. Sáng thì phát lúc đứng tuổi.'],
      ['Liêm Trinh', 'Phải cạnh tranh, chậm mà chắc.'],
      ['Thiên Cơ, Thiên Đồng, Thiên Lương', 'Tiền từ tay nghề, chuyên môn, uy tín.'],
      ['Cự Môn', 'Tiền từ lời nói. Hãm thì hay tranh chấp.'],
      ['Thái Dương', 'Từ Dần đến Ngọ: dễ. Từ Thân đến Tý: khó nhọc.']
    ] },
    { t: 'kv', items: [
      ['Song Lộc', 'Một thủ một chiếu: dễ kiếm.'],
      ['Lộc Mã', 'Tiền ở xa, ở sự di chuyển.'],
      ['Tả Hữu, Khôi Việt', 'Có người giúp, có người mách mối.'],
      ['Không Kiếp', 'Nhanh đến nhanh đi; hãm thì phải giữ kỹ.'],
      ['Song Hao', 'Tiêu mạnh. Ở Mão Dậu lại là làm ăn lớn.'],
      ['Cô Quả, Đẩu Quân', 'Giữ của kỹ.']
    ] },
    { t: 'h', x: 'Cung Quan: làm kiểu gì?', i: 'c_quan' },
    { t: 'cards', cols: 2, items: [
      { t: 'Tử Phủ Vũ Tướng', i: 'crown', tone: 'gold', x: 'Quản lý, tài chính, hành chính. Có Tả Hữu, Khôi Việt thì đứng đầu mối.' },
      { t: 'Sát Phá Liêm Tham', i: 'shield', tone: 'red', x: 'Quân đội, công an, kỹ nghệ, kinh doanh cạnh tranh. Lên xuống mạnh.' },
      { t: 'Cơ Nguyệt Đồng Lương', i: 'lotus', tone: 'jade', x: 'Thầy giáo, thầy thuốc, công chức, chuyên viên. Bền.' },
      { t: 'Cự Nhật', i: 'mouth', tone: 'blue', x: 'Luật, báo chí, ngoại giao, giảng dạy. Ở Dần tốt hơn ở Thân.' }
    ] },
    { t: 'ul', items: ['**Nhật Lương ở Mão**: thành danh sớm trong y dược, sư phạm.', '**Nhật Nguyệt ở Sửu Mùi**: có tài mà chậm được biết đến; gặp Tuần, Triệt hoặc Hóa Kỵ lại khá.', '**Thiên Đồng ở Tỵ Hợi**: hợp việc lưu động.', '**Tuần Triệt ở Quan**: khó đầu, dễ sau, hay đổi hướng.'] },
    { t: 'h', x: 'Cung Điền: giữ được không?', i: 'c_dien' },
    { t: 'table', head: ['Sao', 'Nhà đất'], rows: [
      ['Tử Vi, Thiên Phủ, Vũ Khúc, Thái Âm sáng', 'Có nền, về sau thêm.'],
      ['Thất Sát, Phá Quân, Tham Lang', 'Thường tự tay làm nên, mua bán nhanh.'],
      ['Thiên Cơ, Thiên Đồng', 'Ít nhờ ông bà, tự lập dần.'],
      ['Lộc Tồn, Cô Thần, Quả Tú', 'Bền, khó bán.'],
      ['Thiên Mã', 'Mua nhà nơi xa quê.'],
      ['Không Kiếp hãm, Tuần Triệt', 'Chậm có nhà, thường sau 45 tuổi. Cần giấy tờ kỹ.'],
      ['Vô chính diệu, có Nhật Nguyệt sáng chiếu', 'Tự gầy dựng mà về sau nhiều.']
    ] },
    { t: 'note', tone: 'warn', title: 'Chuyện ma trong nhà', x: 'Sách chép nhiều câu về ma quỷ khi luận cung Điền, và chính tác giả ghi là chưa kiểm chứng. Các câu đó có đủ trong bài [Cung Điền Trạch](#/hoc/chuyen-sau/cung-dien-day-du).' },
    { t: 'example', i: 'pen', title: 'Đọc liền ba cung', x: 'Quan có Thái Âm miếu, Lộc Tồn; Tài có Nhật Lương vượng, Hóa Lộc nhưng bị Triệt; Điền có Liêm Phủ, bị Tuần. Đọc: việc làm bền, tiền từ chuyên môn đến chậm lúc trẻ, nhà cửa có sau khi đã vững tay nghề.' }
  ],
  remember: ['Quan làm, Tài kiếm, Điền giữ.', 'Tài tinh: Phủ, Vũ, Nguyệt.', 'Sát Phá Tham: tiền lớn mà động.', 'Tuần Triệt: chậm, không phải mất hẳn.']
}

export default lesson
