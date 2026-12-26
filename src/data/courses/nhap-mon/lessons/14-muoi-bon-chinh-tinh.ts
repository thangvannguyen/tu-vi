import { CHINH, CHINH_SCORE } from '@/data/stars'
import { BRIGHT_ORDER } from '@/domain/la-so'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'muoi-bon-chinh-tinh',
  title: '14 chính tinh và độ đắc – hãm', sub: 'Bốn bộ sao chính và cách chấm điểm theo độ sáng', i: 'stars', min: 13,
  goals: ['Thuộc 14 [[chính tinh]] qua 4 bộ.', 'Biết tính chất cơ bản của từng sao.', 'Hiểu đắc – hãm và quy ra điểm cho chính tinh.', 'Biết sao nào hãm thì chỉ “kém tốt”, sao nào hãm thì xấu.'],
  blocks: [
    { t: 'lead', x: 'Trong hơn một trăm sao trên lá số, có **14 sao chính** chiếm khoảng **70–80%** mức độ quan trọng khi luận giải. Nắm được 14 sao này là bạn đã đọc được phần lớn lá số.' },
    { t: 'h', x: 'Nhớ 14 sao qua 4 bộ', i: 'stars' },
    { t: 'p', x: 'Các chính tinh thường đi cùng nhau thành bộ. Chỉ cần nhớ 4 cụm: **Tử Phủ Vũ Tướng** · **Cơ Nguyệt Đồng Lương** · **Sát Phá Liêm Tham** · **Cự Nhật** — là đủ 14 sao.' },
    { t: 'fig', d: 'starCards', title: '14 chính tinh theo 4 bộ', cap: 'Bấm vào một sao để mở trang tra cứu chi tiết.', wide: true },
    { t: 'table', head: ['Chính tinh', 'Âm dương – Ngũ hành', 'Vai trò'], rows: CHINH.map((s) => [`[${s.name}](#/tra-cuu/${s.id})`, s.ad, s.role]) },
    { t: 'link', href: '#/hoc/nhap-mon/chan-dung-14-chinh-tinh', i: 'users', title: 'Bài sau: chân dung từng sao', x: 'Mỗi sao chủ về gì, khi sáng khi hãm ra sao, là nhân vật nào trong bộ máy quốc gia.' },
    { t: 'h', x: 'Một cách ví von dễ nhớ', i: 'crown' },
    { t: 'p', x: 'Học giả Đằng Sơn ví 14 chính tinh như **bộ máy nhà nước**. Cách ví này giúp đoán nhanh “tính khí” của sao khi đóng ở một cung:' },
    { t: 'fig', d: 'orgChart', title: '“Triều đình” 14 chính tinh', wide: true },
    { t: 'h', x: 'Đắc và hãm', i: 'sun' },
    { t: 'p', x: 'Mỗi chính tinh sáng hay tối tùy cung nó đóng. Nói chung: **Miếu** sáng nhất, **Vượng** sáng nhì, **Đắc** gần trung bình; **Bình hòa** không sáng không tối; **Hãm** là tối — kém tốt hoặc xấu.' },
    { t: 'p', x: 'Hãm xấu đến đâu thì tùy loại sao. Đây là điều quan trọng nhất của bài:' },
    { t: 'cards', cols: 2, items: [
      { i: 'crown', t: 'Tử Vi, Thiên Phủ', x: '**Không có hãm.** Ở mức thấp nhất cũng chỉ là kém tốt.', tone: 'jade' },
      { i: 'heart', t: 'Cơ, Nguyệt, Đồng, Lương, Nhật', x: 'Là các phúc tinh: khi hãm chỉ **mất cái tốt**, chứ không gây xấu nhiều.', tone: 'blue' },
      { i: 'alert', t: 'Vũ Khúc, Cự Môn, Thiên Tướng', x: 'Khi hãm thì **đáng ngại**, cần xem xét kỹ.', tone: 'gold' },
      { i: 'ban', t: 'Sát, Phá, Liêm, Tham', x: 'Là hung tinh: khi hãm thì **xấu thật sự**.', tone: 'red' }
    ] },
    { t: 'h', x: 'Quy độ sáng ra điểm', i: 'calc' },
    { t: 'p', x: 'Để so sánh và cộng dồn được, sách quy độ sáng của chính tinh ra điểm trên thang 10 (5 là trung bình, dưới 5 là kém):' },
    { t: 'table', head: ['Nhóm sao', 'Miếu', 'Vượng', 'Đắc', 'Bình hòa*', 'Hãm'], rows: Object.values(CHINH_SCORE).map((g) => [g.label, ...BRIGHT_ORDER.map((k) => g[k] ?? '—')]), cap: '“—”: Tử Vi, Thiên Phủ không có hãm. (*) Sách chỉ ghi điểm Bình hòa cho Tử Vi, Thiên Phủ (5); chỗ khác nói bình hòa là 5 nên các sao còn lại được điền theo đó.' },
    { t: 'note', tone: 'key', title: 'Đọc bảng thế nào?', x: 'Cùng là hãm nhưng Thiên Lương vẫn được 6 điểm (vì là phúc tinh), còn Sát Phá Liêm Tham chỉ được 0 điểm. Đó là lý do gặp chính tinh hãm, phải hỏi ngay: **đó là sao gì?**' },
    { t: 'fig', d: 'brightLookup', o: { star: 'tu-vi' }, title: 'Tra độ sáng và điểm của một chính tinh ở từng cung', cap: 'Chọn sao để xem nó Miếu, Vượng, Đắc, Bình hòa hay Hãm ở 12 cung.' },
    { t: 'note', tone: 'info', title: 'Tuần, Triệt làm thay đổi điểm', x: 'Chính tinh gặp [[Tuần]] hoặc [[Triệt]] thì được đưa về mức **Đắc**: sao sáng bị giảm bớt, sao hãm lại được nâng lên. Triệt tác động ở tiền vận (trước 3x tuổi, x là số Cục), Tuần ở hậu vận. Chi tiết ở [bài #](#/hoc/nhap-mon/trung-tinh-tuan-triet) và [bài #](#/hoc/nhap-mon/cham-diem-la-so).' },
    { t: 'link', href: '#/tra-cuu', i: 'dict', title: 'Mở Từ điển sao', x: 'Tra tính chất, độ sáng của 14 chính tinh và gần 100 phụ tinh.' }
  ],
  remember: ['14 chính tinh = Tử Phủ Vũ Tướng + Cơ Nguyệt Đồng Lương + Sát Phá Liêm Tham + Cự Nhật.', 'Chính tinh chiếm khoảng 70–80% mức độ quan trọng.', 'Tử Phủ không hãm; phúc tinh hãm chỉ mất tốt; Vũ Cự Tướng hãm đáng ngại; Sát Phá Liêm Tham hãm là xấu.', 'Điểm thang 10: 5 là trung bình. Tuần, Triệt kéo chính tinh về mức Đắc.']
}

export default lesson
