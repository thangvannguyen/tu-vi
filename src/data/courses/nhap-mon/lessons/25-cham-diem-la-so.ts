import { CHINH_SCORE, PHU } from '@/data/stars'
import type { Lesson } from '@/types/content'

/* Một nhóm phụ tinh có cùng điểm; id: sao đại diện để lấy điểm */
const NO_HAM = ['loc-ton', 'tam-thai']
function scoreRow(label: string, stars: string, id: string) {
  const { D, H } = PHU.find((s) => s.id === id)!.score!
  return [label, stars, D, H === D && NO_HAM.includes(id) ? 'không hãm' : H]
}

const lesson: Lesson = {
  id: 'cham-diem-la-so',
  title: 'Thang điểm: chấm điểm một cung', sub: 'Định lượng tốt – xấu bằng trọng số và bảng điểm', i: 'calc', min: 14,
  goals: ['Hiểu thang điểm 10 (5 là trung bình).', 'Biết trọng số theo vị trí cung và theo loại sao.', 'Tự tính điểm một cung theo chính tinh.', 'Biết cách cộng thêm trung tinh khi muốn xem chi tiết hơn.'],
  blocks: [
    { t: 'lead', x: 'Người không chuyên khó nhớ ý nghĩa hàng trăm sao. Cách “áp khuôn” của sách là **quy mọi thứ ra điểm** để có cái nhìn định lượng. Biết điểm thì khó bị hù dọa: một cung 6,5 điểm thì chẳng có gì phải sợ.' },
    { t: 'h', x: 'Thang điểm 10', i: 'scale' },
    { t: 'fig', d: 'bars', o: { rows: [['Rất tốt', 9, 'jade', '9–10'], ['Khá', 7, 'jade', '7–8'], ['Trung bình', 5, 'gold', '5–6'], ['Kém', 3, 'red', '3–4'], ['Xấu', 1, 'red', '0–2']], max: 10 }, title: 'Đọc điểm thế nào?', cap: '**5 điểm là trung bình** — không tốt không xấu. Dưới 5 là kém, càng thấp càng xấu.' },
    { t: 'h', x: 'Hai loại trọng số', i: 'layers' },
    { t: 'h3', x: '1. Trọng số theo vị trí' },
    { t: 'table', head: ['Sao nằm ở', 'Trọng số'], rows: [['Chính cung (cung đang xem)', '100%'], ['Cung xung chiếu', '80%'], ['Mỗi cung tam hợp', '60%']] },
    { t: 'h3', x: '2. Trọng số theo loại sao' },
    { t: 'fig', d: 'bars', o: { rows: [['Chính tinh', 80, 'gold'], ['Trung tinh quan trọng (18 sao)', 30, 'jade'], ['Trung tinh ít quan trọng (~33 sao)', 15, 'jade'], ['Vòng Thái Tuế', 10, 'blue'], ['Vòng Trường Sinh', 5, 'blue'], ['Vòng Bác Sĩ', 5, 'blue'], ['Mỗi phụ tinh nhỏ khác', 1, 'muted', '~1%']], max: 80 }, title: 'Tỷ trọng ảnh hưởng theo loại sao' },
    { t: 'p', x: 'Hai trọng số **nhân với nhau**. Ví dụ một chính tinh ở cung xung chiếu ảnh hưởng 80% × 80% = 64% lên cung đang xem. Vòng Thái Tuế chủ yếu nói về tính cách, ít làm thay đổi độ tốt xấu của cung. Một phụ tinh nhỏ như Kiếp Sát chỉ 1%: cung đang đẹp thì chẳng hề hấn gì, cung vốn đã xấu thì xấu thêm chút.' },
    { t: 'note', tone: 'info', title: 'Phiên bản rút gọn', x: 'Ở phần hướng dẫn chi tiết, sách cũng dùng một cách chia đơn giản hơn: **14 chính tinh 70% · khoảng 20 phụ tinh lớn 20% · khoảng 80 phụ tinh nhỏ 10%**. Hai cách cho kết quả gần nhau — điều quan trọng là chính tinh luôn chiếm phần lớn.' },

    { t: 'h', x: 'Bảng điểm', i: 'calc' },
    { t: 'h3', x: 'Chính tinh (nhắc lại [bài #](#/hoc/nhap-mon/muoi-bon-chinh-tinh))' },
    { t: 'table', head: ['Nhóm sao', 'Miếu', 'Vượng', 'Đắc', 'Hãm'], rows: Object.values(CHINH_SCORE).map((g) => [g.label, g.M, g.V, g.D, g.H ?? '—']) },
    { t: 'h3', x: 'Trung tinh và phụ tinh' },
    { t: 'table', head: ['Nhóm', 'Các sao', 'Đắc', 'Hãm'], rows: [
      scoreRow('Tứ Hóa', 'Hóa Lộc, Hóa Quyền, Hóa Khoa (không hãm; bình hòa 5)', 'hoa-loc'),
      scoreRow('Tứ Hóa', 'Hóa Kỵ', 'hoa-ky'),
      scoreRow('Lục cát', 'Tả Phụ, Hữu Bật', 'ta-phu'),
      scoreRow('Lục cát', 'Văn Xương, Văn Khúc, Thiên Khôi, Thiên Việt', 'van-xuong'),
      scoreRow('Lục sát', 'Địa Không, Địa Kiếp', 'dia-khong'),
      scoreRow('Lục sát', 'Kình Dương, Đà La', 'kinh-duong'),
      scoreRow('Lục sát', 'Hỏa Tinh, Linh Tinh', 'hoa-tinh'),
      scoreRow('Lộc – Mã', 'Lộc Tồn, Thiên Mã', 'loc-ton'),
      scoreRow('Đào Hồng Hỷ', 'Đào Hoa, Hồng Loan, Thiên Hỷ, Hỷ Thần', 'dao-hoa'),
      scoreRow('Sao tốt', 'Thai Tọa, Thai Cáo, Long Phượng, Tam Giải, Tứ Đức, Quang Quý, Thiên Quan, Thiên Phúc', 'tam-thai'),
      scoreRow('Sao tốt', 'Thiếu Âm, Thiếu Dương', 'thieu-duong'),
      scoreRow('Lục bại', 'Tang Hổ, Khốc Hư, Đại Tiểu Hao', 'tang-mon'),
      scoreRow('Xấu nhiều', 'Thiên Hình, Thiên Riêu, Thiên Không, Phục Binh, Kiếp Sát', 'thien-hinh'),
      scoreRow('Xấu ít', 'Cô Thần, Quả Tú, Lưu Hà', 'co-than')
    ], cap: 'Lưu ý: Hóa Kỵ ở chỗ “nên ở” (Sửu/Mùi có Nhật Nguyệt đồng cung; đi với Nhật hoặc Nguyệt hãm) thì lại tốt · Tả Hữu phò tốt thì tốt, phò xấu thì xấu · Thiên Mã phải hợp hành bản mệnh mới dùng được (xem dưới); kỵ Triệt, Tuyệt đồng cung · Lộc Tồn kỵ Hóa Kỵ đồng cung · Thiên Không có Hóa Khoa đồng cung thì có thể nâng từ 2 lên 6 · Sao không ghi (Đ) hay (H) thì coi như Đắc.' },
    { t: 'example', i: 'compass', title: 'Thiên Mã hợp hành', x: 'Mã mang hành của cung nó đóng: Dần Mộc, Tỵ Hỏa, Thân Kim, Hợi Thủy. Mã **cùng hành** hoặc **sinh** cho bản mạng thì hợp. Ví dụ mạng Đại Khê Thủy: Mã ở Hợi (Thủy) hoặc Thân (Kim) là hợp; ở Dần (Mộc) hoặc Tỵ (Hỏa) là không.' },
    { t: 'note', tone: 'tip', title: 'Sao không có trong bảng?', x: 'Tra ý nghĩa của sao trong Từ điển rồi tự cho điểm: tốt nhiều 8, tốt ít 6, xấu ít 4, xấu nhiều 2. Những sao này ảnh hưởng rất nhỏ nên bỏ qua cũng được.' },

    { t: 'h', x: 'Công thức và ví dụ', i: 'pen' },
    { t: 'p', x: 'Điểm của một cung (tính theo chính tinh) là **trung bình có trọng số**: nhân điểm mỗi sao với trọng số vị trí, cộng lại, rồi chia cho tổng các trọng số.' },
    { t: 'quote', x: 'Điểm cung = Σ (điểm sao × trọng số) ÷ Σ (trọng số)' },
    { t: 'example', i: 'c_tai', title: 'Ví dụ: cung Tài Bạch ở Hợi của lá số mẫu', items: [
      'Chính cung: Thiên Phủ Đắc → 6 điểm × 1,0',
      'Xung chiếu: Tử Vi Miếu → 10 × 0,8 và Thất Sát Vượng → 8 × 0,8',
      'Tam hợp: cung Mệnh có Thiên Tướng Hãm → 2 × 0,6 (cung Quan vô chính diệu, không có sao để tính)',
      'Tổng: 6 + 8 + 6,4 + 1,2 = 21,6. Tổng trọng số: 1 + 0,8 + 0,8 + 0,6 = 3,2',
      '**Điểm cung Tài = 21,6 ÷ 3,2 = 6,75 → mức khá.**'
    ] },
    { t: 'fig', d: 'palaceScore', title: 'Công cụ: tự chấm điểm một cung', cap: 'Đã điền sẵn ví dụ trên. Thêm, bớt sao và đổi độ sáng, vị trí để thử với lá số của bạn.', wide: true },
    { t: 'note', tone: 'key', title: 'Nhớ áp Tuần, Triệt', x: 'Chính tinh ở cung có Triệt (khi đang xét tiền vận) hoặc Tuần (khi xét hậu vận) thì **tính như Đắc**, dù vốn là Miếu hay Hãm. Tuần Triệt chỉ tác động lên đúng hai cung nó đóng.' },
    { t: 'p', x: 'Muốn chi tiết hơn: liệt kê thêm trung tinh trong 4 cung, nhân thêm trọng số loại sao, và tính chung. Kết quả thường chỉ xê dịch quanh điểm tính theo chính tinh — vì chính tinh chiếm phần lớn.' }
  ],
  remember: ['5 là trung bình; dưới 5 là kém.', 'Vị trí: chính cung 100%, xung chiếu 80%, tam hợp 60%.', 'Loại sao: chính tinh 80%, trung tinh quan trọng 30%, ít quan trọng 15%; ba vòng 10/5/5%; phụ tinh nhỏ ~1%.', 'Điểm cung = Σ(điểm × trọng số) ÷ Σ(trọng số). Ví dụ cung Tài = 6,75.', 'Có Tuần/Triệt (đúng giai đoạn) thì chính tinh tính như Đắc.']
}

export default lesson
