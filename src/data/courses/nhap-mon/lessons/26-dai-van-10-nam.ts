import { TAM_HOP_GROUPS } from '@/domain/dia-chi'
import { HANH_ORDER, hanhName, relation, type HanhId } from '@/domain/ngu-hanh'
import { DIA_LOI, THIEN_THOI } from '@/domain/van-han'
import type { Lesson } from '@/types/content'

/* Bảng Thiên Thời và Địa Lợi, tính từ luật sinh khắc */
const cell = (score: number) => (score >= 8 ? `**${score}**` : String(score))
const GROUPS = TAM_HOP_GROUPS.toSorted((a, b) => HANH_ORDER.indexOf(a.hanh) - HANH_ORDER.indexOf(b.hanh))
const CUNG_HAN: [HanhId, string][] = [['kim', 'Thân, Dậu'], ['thuy', 'Hợi, Tý'], ['moc', 'Dần, Mão'], ['hoa', 'Tỵ, Ngọ'], ['tho', 'Thìn Tuất Sửu Mùi']]
const thienThoiRows = GROUPS.map((g) => [`**${g.name}** (${hanhName(g.hanh)})`, ...GROUPS.map((h) => cell(THIEN_THOI[relation(g.hanh, h.hanh)]))])
const diaLoiRows = HANH_ORDER.map((m) => [`**Mạng ${hanhName(m)}**`, ...CUNG_HAN.map(([h]) => cell(DIA_LOI[relation(m, h)]))])

const lesson: Lesson = {
  id: 'dai-van-10-nam',
  title: 'Xem đại vận 10 năm', sub: 'Thiên Thời – Địa Lợi – Nhân Hòa', i: 'timeline', min: 15,
  goals: ['Biết đại vận đi thuận hay nghịch và bắt đầu từ tuổi nào.', 'Chấm được [[Thiên Thời]] và [[Địa Lợi]] bằng bảng tra.', 'Hiểu [[Nhân Hòa]] và công thức tổng điểm một đại vận.'],
  blocks: [
    { t: 'lead', x: 'Biết 10 năm tới **thuận hay nghịch** là điều rất đáng giá: vận thuận thì “bung” ra làm ăn, vận nghịch thì thu mình học hỏi, giữ gìn. Sách dùng cách của cụ Thiên Lương — chấm ba yếu tố Thiên Thời, Địa Lợi, Nhân Hòa — có công thức rõ ràng, cứ áp vào là ra điểm.' },
    { t: 'h', x: 'Đại vận trên lá số', i: 'timeline' },
    { t: 'p', x: 'Mỗi ô cung có một con số ở góc: đó là tuổi bắt đầu [[đại vận]] 10 năm tại ô đó. Đại vận đầu tiên luôn ở **cung Mệnh** và bắt đầu từ tuổi bằng **số Cục** (Thủy Nhị Cục bắt đầu 2 tuổi, Hỏa Lục Cục bắt đầu 6 tuổi…).' },
    { t: 'compare', cols: [
      { t: 'Đi thuận (chiều kim đồng hồ)', i: 'right', tone: 'jade', items: ['Dương Nam (nam sinh năm dương)', 'Âm Nữ (nữ sinh năm âm)'] },
      { t: 'Đi nghịch', i: 'left', tone: 'blue', items: ['Âm Nam', 'Dương Nữ'] }
    ] },
    { t: 'fig', d: 'lifeline', o: { start: 3, dir: 1 }, title: 'Một cuộc đời chia thành các đại vận' },
    { t: 'h', x: 'Ba yếu tố và tỷ trọng', i: 'scale' },
    { t: 'fig', d: 'bars', o: { rows: [['Thiên Thời', 60, 'gold'], ['Nhân Hòa', 30, 'jade'], ['Địa Lợi', 10, 'blue']], max: 60 }, title: 'Tỷ trọng ảnh hưởng lên một đại vận' },
    { t: 'quote', x: 'Điểm đại vận = 0,6 × Thiên Thời + 0,1 × Địa Lợi + 0,3 × Nhân Hòa' },

    { t: 'h', x: 'Thiên Thời (60%): tam hợp tuổi so với tam hợp cung hạn', i: 'sun' },
    { t: 'p', x: 'Lấy **hành của bộ tam hợp chứa tuổi** (ví dụ tuổi Ngọ → Dần Ngọ Tuất → Hỏa) so với **hành của bộ tam hợp chứa cung đại vận**. Ta là tuổi, đối phương là cung hạn. Đọc thấy rối cũng không sao, bên dưới có bảng tra:' },
    { t: 'table', head: ['Trường hợp', 'Điểm', 'Hình dung'], rows: [
      ['Cùng một bộ tam hợp (tương hòa)', '**10**', '“Đại vận Thái Tuế” — Trời cho nhiều cơ hội nhất. Thái Tuế luôn nằm trong bộ tam hợp này.'],
      ['Hạn sinh tuổi', '**8**', 'Được nâng đỡ. Bộ tam hợp này luôn có Thiên Không — được rồi có thể mất (xem lưu ý dưới).'],
      ['Tuổi sinh hạn', '6', 'Làm 10 hưởng 7 — cứ nỗ lực nhiều thì hưởng nhiều.'],
      ['Tuổi khắc hạn', '4', 'Không thấy hợp với môi trường, không thiết tha phấn đấu. Thay đổi quan niệm thì cải thiện được.'],
      ['Hạn khắc tuổi', '2', 'Đại hạn xấu nhất đời, như bị trói tay chân. Phúc, Mệnh, Thân tốt thì thành tựu khiêm tốn; xấu nữa thì phá sản, tai ách. Nên thu mình, cầu bình yên; dành thời gian học hỏi, quay vào bên trong.']
    ] },
    { t: 'table', head: ['Tam hợp tuổi ↓ / Tam hợp hạn →', ...GROUPS.map((g) => `${g.name} (${hanhName(g.hanh)})`)], rows: thienThoiRows, cap: 'Bảng tra Thiên Thời. Ví dụ tuổi Ngọ (hàng Dần Ngọ Tuất): đại vận ở Dần, Ngọ, Tuất được 10; ở Hợi, Mão, Mùi được 8; ở Tỵ, Dậu, Sửu được 4; ở Thân, Tý, Thìn chỉ 2. Không có bộ tam hợp hành Thổ nên có ô không bao giờ ra 6.' },
    { t: 'note', tone: 'info', title: 'Vì sao “hạn sinh tuổi” vẫn xếp thứ nhì?', x: 'Có sách cho rằng trường hợp này xấu vì gặp Thiên Không. Tác giả vẫn xếp tốt nhì: Thiên Không chỉ “lấy lại” những gì có được bằng cách bất thiện. Trong vận này, làm ăn được thì nên **chủ động trích một phần giúp người khó khăn** và tránh việc bất thiện. Có Hóa Khoa đồng cung Thiên Không thì càng đỡ.' },

    { t: 'h', x: 'Địa Lợi (10%): hành cung hạn so với bản mệnh', i: 'tho' },
    { t: 'p', x: 'So **hành của chính cung đại vận** (theo Chi của cung) với **hành bản mệnh** (nạp âm năm sinh). Ở đây không xét tam hợp. Ta là bản mệnh:' },
    { t: 'table', head: ['Trường hợp', 'Điểm'], rows: [['Cung sinh mạng', '**10**'], ['Cùng hành', '**8**'], ['Mạng sinh cung', '6'], ['Mạng khắc cung', '4'], ['Cung khắc mạng', '2']] },
    { t: 'table', head: ['Bản mệnh ↓ / Cung hạn →', ...CUNG_HAN.map(([h, c]) => `${hanhName(h)}: ${c}`)], rows: diaLoiRows, cap: 'Bảng tra Địa Lợi. Ví dụ người mạng Thổ: đại vận ở Tỵ, Ngọ được 10; ở Thìn Tuất Sửu Mùi được 8.' },

    { t: 'h', x: 'Nhân Hòa (30%): các sao trong cung hạn', i: 'users' },
    { t: 'p', x: 'Nhân Hòa là độ tốt xấu của **các sao trong cung đại vận** — chính tinh và độ sáng, Tuần Triệt, các bộ sao. Cách đơn giản nhất: dùng **điểm chính tinh của cung đại vận** (theo tam phương tứ chính, như [bài #](#/hoc/nhap-mon/cham-diem-la-so)). Muốn chi tiết hơn thì tính thêm trung tinh.' },
    { t: 'note', tone: 'info', x: 'Thiên Thời 10 điểm vẫn chỉ là 60% câu chuyện. Còn 40% nằm ở Nhân Hòa và Địa Lợi.' },
    { t: 'note', tone: 'heart', x: 'Mệnh, Thân, Phúc tốt thì gặp hạn xấu cũng không quá đáng lo — vì chúng có thể giải được nhiều điều chẳng lành.' },
    { t: 'h', x: 'Tự chấm điểm các đại vận của bạn', i: 'calc' },
    { t: 'fig', d: 'daiVan', title: 'Công cụ: chấm điểm đại vận', cap: 'Nhập năm sinh âm lịch, giới tính, Cục và vị trí cung Mệnh. Công cụ tự tính Thiên Thời và Địa Lợi; ô Nhân Hòa bạn nhập điểm chính tinh của từng cung (mặc định 5).', wide: true },
    { t: 'example', i: 'pen', title: 'Ví dụ tính tay', items: [
      'Tuổi Ngọ (Dần Ngọ Tuất – Hỏa), mạng Thổ. Đại vận đang xét ở cung Mão.',
      'Thiên Thời: Mão thuộc Hợi Mão Mùi (Mộc). Mộc sinh Hỏa → hạn sinh tuổi → **8**.',
      'Địa Lợi: Mão hành Mộc, Mộc khắc Thổ → cung khắc mạng → **2**.',
      'Nhân Hòa: giả sử chấm điểm chính tinh cung Mão được **6**.',
      'Điểm đại vận = 0,6 × 8 + 0,1 × 2 + 0,3 × 6 = 4,8 + 0,2 + 1,8 = **6,8** → khá.'
    ] }
  ],
  remember: ['Đại vận đầu ở cung Mệnh, bắt đầu từ tuổi = số Cục.', 'Dương Nam, Âm Nữ đi thuận; Âm Nam, Dương Nữ đi nghịch.', 'Điểm = 0,6 Thiên Thời + 0,1 Địa Lợi + 0,3 Nhân Hòa.', 'Thiên Thời: tam hợp tuổi so tam hợp hạn — trùng 10, hạn sinh tuổi 8, tuổi sinh hạn 6, tuổi khắc hạn 4, hạn khắc tuổi 2.', 'Địa Lợi: hành cung so bản mệnh — cung sinh mạng 10, cùng hành 8, mạng sinh cung 6, mạng khắc cung 4, cung khắc mạng 2.']
}

export default lesson
