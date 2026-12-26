import { HANH_ORDER, KHAC, SINH, hanhName, khacBoi, sinhBoi, type HanhId } from '@/domain/ngu-hanh'
import type { Lesson } from '@/types/content'

/* Một hành: được sinh bởi, tương hòa, sinh ra, khắc, bị khắc bởi */
const relationRow = (h: HanhId) => [`**${hanhName(h)}**`, ...[sinhBoi(h), h, SINH[h], KHAC[h], khacBoi(h)].map(hanhName)]

const lesson: Lesson = {
  id: 'am-duong-ngu-hanh-can-chi',
  title: 'Âm Dương – Ngũ hành – Can Chi', sub: 'Bộ “bảng cửu chương” của Tử Vi', i: 'yinyang', min: 12,
  goals: ['Biết cách xác định âm hay dương của Can, Chi, năm sinh, cung.', 'Thuộc vòng [[tương sinh]], [[tương khắc]] và xếp hạng 5 quan hệ ngũ hành.', 'Thuộc 10 Can, 12 Chi và hành của chúng.'],
  blocks: [
    { t: 'lead', x: 'Muốn tính điểm đại vận hay so Cục với Mệnh, bạn cần thuộc vài “bảng cửu chương” của Tử Vi. Tin vui: chỉ có ba thứ — **Âm Dương**, **Ngũ hành** và **Can Chi** — và đều có mẹo nhớ.' },
    { t: 'h', x: 'Âm Dương: số lẻ là dương, số chẵn là âm', i: 'yinyang' },
    { t: 'p', x: 'Đánh số 12 Chi bắt đầu từ Tý = 1, Sửu = 2, Dần = 3… Hợi = 12. **Số lẻ là Dương, số chẵn là Âm.** Cách này dùng cho cả Can (Giáp = 1 là dương), cho năm sinh và cho các cung trên lá số.' },
    { t: 'example', i: 'user', title: 'Ví dụ', x: ['Nam sinh năm Mão: Mão là số 4 → chẵn → **Âm Nam**.', 'Cung Thìn: Thìn là số 5 → lẻ → **cung dương**.'] },
    { t: 'fig', d: 'chiWheel', o: { mode: 'amduong' }, title: 'Vòng 12 Chi', cap: 'Bấm các nút phía trên để xem Chi theo âm dương, ngũ hành, tam hợp…' },
    { t: 'h', x: 'Ngũ hành: Kim – Thủy – Mộc – Hỏa – Thổ', i: 'cycle' },
    { t: 'p', x: 'Học thuộc thứ tự **Kim → Thủy → Mộc → Hỏa → Thổ** rồi áp hai luật. Kim là kim loại (còn mang nghĩa “khí”), Thủy là nước, Mộc là cây cối, Hỏa là lửa, Thổ là đất.' },
    { t: 'cards', cols: 2, items: [
      { i: 'seed', t: 'Liền kề thì sinh', x: 'Cái trước sinh cái sau: Kim sinh Thủy, Thủy sinh Mộc, Mộc sinh Hỏa, Hỏa sinh Thổ, Thổ sinh Kim (vòng lại).', tone: 'jade' },
      { i: 'ban', t: 'Cách một thì khắc', x: 'Cái trước khắc cái cách nó một bậc: Kim khắc Mộc, Mộc khắc Thổ, Thổ khắc Thủy, Thủy khắc Hỏa, Hỏa khắc Kim.', tone: 'red' }
    ] },
    { t: 'fig', d: 'nguHanh', title: 'Vòng tương sinh – tương khắc', cap: 'Bấm vào một hành để xem nó sinh ai, khắc ai và bị ai khắc.' },
    { t: 'note', tone: 'tip', title: 'Mẹo luyện', x: 'Viết thứ tự Kim – Thủy – Mộc – Hỏa – Thổ ra giấy. Tự hỏi “Thổ khắc gì?”, “Cái gì sinh Mộc?” rồi kiểm tra lại bằng sơ đồ. Vài lần là thuộc.' },
    { t: 'h', x: '5 quan hệ, xếp từ tốt đến xấu', i: 'scale' },
    { t: 'p', x: 'Khi so hành của **ta** với hành của **đối phương**, có 5 trường hợp. Lấy hành Thủy làm ví dụ:' },
    { t: 'fig', d: 'relLadder', o: { desc: [
      'Kim sinh Thủy: ta được sinh ra, như con được mẹ nuôi — có lợi, khỏe thân.',
      'Thủy gặp Thủy: cùng một hành, dễ hòa hợp.',
      'Thủy sinh Mộc: ta phải nuôi người, vất vả, làm nhiều hưởng ít.',
      'Thủy khắc Hỏa: ta khắc người — ta bực bội, không ưng ý, chứ chưa bị hại.',
      'Thổ khắc Thủy: ta bị khắc, như bị trói tay chân, bị chèn ép — xấu nhất.'] }, title: 'Thang xếp hạng 5 quan hệ ngũ hành (ví dụ hành Thủy)' },
    { t: 'table', head: ['Hành của ta', 'Sinh nhập (tốt nhất)', 'Tương hòa (tốt nhì)', 'Sinh xuất (tốt ba)', 'Khắc xuất (xấu nhì)', 'Khắc nhập (xấu nhất)'], rows: HANH_ORDER.map(relationRow), cap: 'Cách đọc: hành Thổ gặp Hỏa là được sinh nhập (tốt nhất), gặp Mộc là bị khắc nhập (xấu nhất).' },
    { t: 'fig', d: 'relation', o: { a: 'thuy', b: 'kim', labelA: 'Hành của ta', labelB: 'Hành đối phương' }, title: 'Thử: so hai hành bất kỳ' },
    { t: 'p', x: 'Bảng này sẽ dùng lại nhiều lần: so Cục với Mệnh ([bài #](#/hoc/nhap-mon/doc-hieu-la-so)), chấm Thiên Thời – Địa Lợi cho đại vận ([bài #](#/hoc/nhap-mon/dai-van-10-nam)).' },
    { t: 'h', x: '10 Thiên Can', i: 'layers' },
    { t: 'p', x: '10 [[Thiên can|Can]] theo thứ tự: **Giáp, Ất, Bính, Đinh, Mậu, Kỷ, Canh, Tân, Nhâm, Quý**. Giáp là số 1 nên là dương, Ất là âm, cứ thế xen kẽ. Hành của Can đi **theo từng cặp**, bắt đầu từ Mộc rồi theo vòng tương sinh: Mộc → Hỏa → Thổ → Kim → Thủy.' },
    { t: 'h', x: '12 Địa Chi', i: 'grid' },
    { t: 'p', x: '12 [[Địa chi|Chi]] chính là 12 con giáp: **Tý, Sửu, Dần, Mão (Mẹo), Thìn, Tỵ, Ngọ, Mùi, Thân, Dậu, Tuất, Hợi**. Hành của Chi nhớ theo vị trí trên lá số:' },
    { t: 'note', tone: 'key', title: 'Mẹo nhớ hành của 12 Chi', items: ['**Thìn, Tuất, Sửu, Mùi** (bốn ô giữa các cạnh của lá số) là **Thổ**.', 'Còn lại, bắt đầu từ **Thân** (góc trên bên phải) đi theo chiều kim đồng hồ, cứ **2 cung liền nhau chung một hành** theo thứ tự Kim → Thủy → Mộc → Hỏa: Thân Dậu Kim, Hợi Tý Thủy, Dần Mão Mộc, Tỵ Ngọ Hỏa (Tuất, Sửu, Thìn, Mùi xen giữa là Thổ).'] },
    { t: 'table', head: ['Hành', 'Can', 'Chi'], rows: [
      [hanhName('kim'), 'Canh, Tân', 'Thân, Dậu'], [hanhName('thuy'), 'Nhâm, Quý', 'Hợi, Tý'], [hanhName('moc'), 'Giáp, Ất', 'Dần, Mão'],
      [hanhName('hoa'), 'Bính, Đinh', 'Tỵ, Ngọ'], [hanhName('tho'), 'Mậu, Kỷ', 'Thìn, Tuất, Sửu, Mùi']
    ] },
    { t: 'fig', d: 'chiWheel', o: { mode: 'hanh' }, title: 'Hành của 12 Chi trên vòng tròn' },
    { t: 'h', x: 'Can Chi năm sinh và bản mệnh nạp âm', i: 'cycle' },
    { t: 'p', x: 'Ghép Can với Chi được 60 cặp — gọi là **Lục thập hoa giáp** (Giáp Tý, Ất Sửu… Quý Hợi), 60 năm lặp lại một lần. Cứ hai năm liền nhau chung một **[[Nạp âm]]** — đây là “bản mệnh” ghi ở ô giữa lá số, ví dụ Hải Trung Kim, Tích Lịch Hỏa.' },
    { t: 'fig', d: 'canChi', title: 'Tra Can Chi – nạp âm của năm sinh', cap: 'Chọn năm sinh **dương lịch**. Người sinh tháng 1, tháng 2 cần xem mình sinh trước hay sau Tết: trước Tết thì năm âm lịch lùi một năm.' }
  ],
  remember: ['Tý = 1; số lẻ là Dương, số chẵn là Âm.', 'Kim → Thủy → Mộc → Hỏa → Thổ: liền kề thì sinh, cách một thì khắc.', 'Thứ hạng: sinh nhập > tương hòa > sinh xuất > khắc xuất > khắc nhập.', 'Thìn Tuất Sửu Mùi là Thổ; Thân Dậu Kim, Hợi Tý Thủy, Dần Mão Mộc, Tỵ Ngọ Hỏa.', 'Can đi theo cặp: Giáp Ất Mộc, Bính Đinh Hỏa, Mậu Kỷ Thổ, Canh Tân Kim, Nhâm Quý Thủy.']
}

export default lesson
