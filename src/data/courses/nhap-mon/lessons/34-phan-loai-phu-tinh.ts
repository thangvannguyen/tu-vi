import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'phan-loai-phu-tinh',
  title: 'Phân loại phụ tinh', sub: 'Mười hai nhóm sao nhỏ và cách cân chúng cho đúng', i: 'layers', min: 8,
  goals: ['Nhìn một phụ tinh là biết nó thuộc nhóm nào, tốt hay xấu.', 'Biết sao nhỏ nặng bao nhiêu phần trăm.', 'Không phán chỉ từ một dòng trong sách.'],
  blocks: [
    { t: 'lead', x: 'Có gần một trăm phụ tinh. Không cần học thuộc từng sao: biết sao đó **thuộc nhóm nào** là đã hiểu hơn nửa ý nghĩa của nó.' },
    { t: 'h', x: 'Sao nhỏ nặng bao nhiêu?', i: 'scale' },
    { t: 'fig', d: 'bars', o: { max: 100, rows: [
      ['Chính tinh', 75, 'red', '70 đến 80%'],
      ['Toàn bộ phụ tinh', 25, 'gold', '20 đến 30%'],
      ['Một phụ tinh thường', 3, 'muted', 'vài %']
    ] }, title: 'Sức ảnh hưởng trong một cung', cap: 'Riêng Lục Sát, Tứ Hóa, Thiên Không, Thiên Mã, Khôi Việt, Xương Khúc nặng hơn các phụ tinh khác.' },
    { t: 'ul', items: [
      'Chính tinh **xấu**, phụ tinh tốt: chỉ bớt xấu, không thành tốt được.',
      'Chính tinh **tốt**, phụ tinh xấu: thêm vài trắc trở nhỏ, cung vẫn tốt.'
    ] },
    { t: 'h', x: 'Nhóm sao tốt', i: 'sun' },
    { t: 'kv', items: [
      ['Phú tinh (tiền của)', 'Lộc Tồn, Hóa Lộc.'],
      ['Phúc tinh (phúc, cứu giải)', 'Ân Quang, Thiên Quý, Thiên Quan, Thiên Phúc, Thiên Thọ, Tứ Đức (Thiên Đức, Nguyệt Đức, Phúc Đức, Long Đức), Thiên Giải, Địa Giải, Giải Thần, Tràng Sinh, Đế Vượng, Thanh Long, Hóa Khoa, Thiên Hỷ, Hỷ Thần, Thiếu Dương, Thiếu Âm, Bác Sĩ, Đẩu Quân, Thiên Y, Thiên Trù.'],
      ['Văn tinh (học hành)', 'Thiên Khôi, Thiên Việt, Văn Xương, Văn Khúc, Phong Cáo, Thai Phụ, Quốc Ấn, Hóa Khoa, Lưu Niên Văn Tinh.'],
      ['Quyền tinh (chức quyền)', 'Hóa Quyền, Quốc Ấn, Quan Đới, Tướng Quân, Phong Cáo, Đường Phù.'],
      ['Đài các tinh (sang trọng)', 'Tam Thai, Bát Tọa, Lâm Quan, Hoa Cái, Đường Phù.']
    ] },
    { t: 'h', x: 'Nhóm tình cảm', i: 'heart' },
    { t: 'kv', items: [
      ['Đào hoa tinh', 'Đào Hoa, Hồng Loan.'],
      ['Dâm tinh', 'Thiên Riêu, Hoa Cái, Mộ, Thai, Mộc Dục.']
    ] },
    { t: 'h', x: 'Nhóm sao xấu', i: 'alert' },
    { t: 'kv', items: [
      ['Sát tinh (phá mạnh nhất)', 'Lục Sát: Địa Không, Địa Kiếp, Kình Dương, Đà La, Hỏa Tinh, Linh Tinh. Thêm Thiên Không, Kiếp Sát.'],
      ['Bại tinh (hao, suy)', 'Đại Hao, Tiểu Hao, Tang Môn, Bạch Hổ, Thiên La, Địa Võng, Thiên Thương, Thiên Sứ, Thiên Khốc, Thiên Hư, Lưu Hà, Phá Toái, Tử Phù, Bệnh Phù, Quan Phù, Suy, Bệnh, Tử, Mộ, Tuyệt, Tuế Phá.'],
      ['Ám tinh (che, ngầm hại)', 'Hóa Kỵ, Thiên Riêu, Thiên Thương, Thiên Sứ, Phục Binh, Cô Thần, Quả Tú, Quan Phù, Quan Phủ.'],
      ['Hình tinh (pháp luật, dao kéo)', 'Thiên Hình, Quan Phù, Thái Tuế.']
    ] },
    { t: 'h', x: 'Nhóm không tốt, không xấu', i: 'yinyang' },
    { t: 'p', x: 'Tả Phù, Hữu Bật, Tuần, Triệt, Dưỡng, Thiên Tài. Nhóm này đi theo cung và sao bên cạnh: Tả Hữu làm mạnh thêm cả tốt lẫn xấu, Tuần Triệt và Thiên Tài kéo cả tốt lẫn xấu về giữa.' },
    { t: 'note', tone: 'info', x: 'Một sao có thể thuộc nhiều nhóm vì có nhiều mặt. Quan Phù chẳng hạn vừa là bại, vừa là ám, vừa là hình tinh.' },
    { t: 'h', x: 'Ba vòng sao', i: 'cycle' },
    { t: 'p', x: 'Nhiều phụ tinh đi thành vòng 12 sao, mỗi cung một sao. Bấm để xoay xem từng vòng; cách an và ý nghĩa đã học ở [bài #](#/hoc/nhap-mon/ba-vong-sao).' },
    { t: 'fig', d: 'ring', o: { ring: 'truongSinh' }, title: 'Vòng sao', cap: 'Tràng Sinh ví như đời một cái cây, Dương nam Âm nữ đi thuận, Âm nam Dương nữ đi nghịch. Thái Tuế luôn đi thuận. Bác Sĩ đi theo Lộc Tồn.' },
    { t: 'quote', x: ['Bác Sĩ thông minh, Lực Sĩ quyền,', 'Thanh Long hỷ khí, Tiểu Hao tiền,', 'Tướng Quân uy vũ, Tấu Thư phúc,', 'Phi Liêm khẩu thiệt, Hỉ Thần diên,', 'Bệnh Phù bệnh tật, Hao phá sản,', 'Phục Binh Quan Phủ lắm chuyện phiền.'], by: 'Thơ nhớ vòng Bác Sĩ' },
    { t: 'h', x: 'Đừng như thầy bói sờ voi', i: 'eye' },
    { t: 'p', x: 'Trong từ điển, một dòng có thể ghi rất nặng: chết, tù, ngoại tình. Đó chỉ là **một chi tiết**. Lấy một dòng mà kết luận thì cũng như sờ được cái chân rồi bảo con voi là cột nhà.' },
    { t: 'steps', items: [
      { t: 'Sao đó nặng bao nhiêu?', x: 'Chính tinh hay phụ tinh? Đủ bộ hay đi lẻ? Sáng hay hãm?' },
      { t: 'Có gì hóa giải không?', x: 'Chính tinh sáng, phúc tinh, Hóa Khoa, Tuần Triệt, và cung Phúc.' },
      { t: 'Cả bốn cung nói gì?', x: 'Chính cung, xung chiếu, hai cung tam hợp.' },
      { t: 'Rồi mới kết luận', x: 'Nói theo mức độ, không nói chắc như đinh.' }
    ] },
    { t: 'link', href: '#/tra-cuu', i: 'dict', title: 'Tra từng sao trong Từ điển', x: 'Mỗi sao có đủ tính tình, công danh, bệnh lý, các bộ đi cùng, nghĩa ở từng cung và ở hạn.' }
  ],
  remember: ['Biết nhóm là biết nửa nghĩa của sao.', 'Phụ tinh chỉ 20 đến 30%, một sao lẻ chỉ vài %.', 'Trước khi phán: xét trọng số, yếu tố hóa giải, rồi đủ bốn cung.']
}

export default lesson
