import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tham-vu-dong-hanh',
  title: 'Tham Vũ đồng hành: giàu từ thương trường', sub: 'Một người thích đông vui, một người thích một mình', i: 'kim', min: 4,
  goals: ['Biết điều kiện đủ của cách Tham Vũ.', 'So sánh Mệnh ở Sửu Mùi với Thìn Tuất.', 'Biết vì sao cách này nên đợi hậu vận.'],
  blocks: [
    { t: 'lead', x: 'Mệnh ở **Thìn, Tuất, Sửu, Mùi** có Tham Lang và Vũ Khúc, gặp thêm Hỏa hoặc Linh, là cách giàu sang **không từ quan trường mà từ thương trường**.' },
    { t: 'h', x: 'Hai con người trái ngược', i: 'users' },
    { t: 'compare', cols: [{ t: 'Tham Lang', i: 'star', tone: 'blue', items: ['Bắc đẩu tinh, hành Thủy, có sách nói Hỏa hoặc Mộc', 'Trọng vật chất, thích đông vui, hội hè', 'Năng động, háo danh, háo thắng, nhiều tham vọng', 'Mau nản, dễ bỏ giữa chừng'] }, { t: 'Vũ Khúc', i: 'kim', tone: 'gold', items: ['Bắc đẩu tinh, hành Kim', 'Thích một mình, làm gì cũng muốn đi riêng', 'Gan dạ, táo bạo, chủ uy quyền, giàu sang'] }] },
    { t: 'p', x: 'Điểm chung là **óc kinh doanh và tài tổ chức**. Vì vậy bộ này là của những tay kinh doanh có hạng, không phải buôn bán lặt vặt.' },
    { t: 'h', x: 'Điều kiện đủ', i: 'check' },
    { t: 'steps', items: [{ t: 'Mệnh ở Tứ Mộ', x: 'Bốn cung này thuộc Thổ, là chỗ Tham Vũ miếu, vượng.' }, { t: 'Có cả Tham lẫn Vũ', x: 'Ở Sửu, Mùi thì đồng cung. Ở Thìn, Tuất thì xung chiếu.' }, { t: 'Gặp Hỏa hoặc Linh', x: 'Một hay cả hai, đồng cung, xung chiếu hay tam hợp đều được.' }] },
    { t: 'quote', x: 'Tham Vũ đồng hành cư tứ mộ, ngộ Linh Hỏa hào phú gia tư, hầu bá chi quý.', by: 'Câu phú trong sách' },
    { t: 'fig', d: 'nguHanh', title: 'Vòng sinh của cách Tham Vũ', cap: 'Hỏa của Hỏa Linh sinh Thổ của cung, Thổ sinh Kim của Vũ, Kim sinh Thủy, Thủy nuôi Mộc của Tham, Mộc lại làm củi cho lửa.' },
    { t: 'h', x: 'Mệnh ở đâu thì khác thế nào?', i: 'compass' },
    { t: 'table', head: ['Mệnh ở', 'Thế', 'Đặc điểm'], rows: [['**Sửu, Mùi**', 'Đồng cung', 'Hai sao khắc chế nhau mạnh lúc trẻ, bao lần thấm mệt. Qua trung vận, vào hậu vận mới ổn, và bền đến cuối đời'], ['**Thìn, Tuất**', 'Xung chiếu', 'Khắc chế nhẹ hơn nên thành sớm hơn, nhưng mức thành công không bằng Sửu Mùi']] },
    { t: 'example', i: 'yinyang', title: 'Hai con người ở Thìn, Tuất', x: 'Khi ở một mình, Vũ làm họ cô độc, tự nghĩ tự quyết. Ra ngoài, Tham làm họ thành người khác: biết nói, biết làm vui lòng người, dù trong lòng không thích vậy. Có lẽ chính điều này giúp họ thành công khi buôn bán.' },
    { t: 'h', x: 'Phát nhanh, tàn nhanh', i: 'hoa' },
    { t: 'p', x: 'Hỏa và Linh giúp phát rất nhanh. Nhưng phát không đúng vận thì chỉ như **lửa rơm**.' },
    { t: 'kv', items: [['Tham Hỏa tương phùng', 'Mệnh ở Tứ Mộ, Tham đồng cung Hỏa Tinh.'], ['Tham Linh tịnh thủ', 'Mệnh ở Tứ Mộ, Tham đồng cung Linh Tinh.']] },
    { t: 'p', x: 'Hai cách này cũng thuộc Tham Vũ đồng hành. Mộc sinh Hỏa ngay trong một ô nên đến thời là phát rất nhanh, nhưng khó giữ lâu: bạo phát bạo tàn.' },
    { t: 'note', tone: 'key', title: 'Đừng vội', x: 'Do ảnh hưởng của Vũ, người này lận đận lúc trẻ, sớm lắm cũng qua trung vận, đa số đến hậu vận mới thành như ý và bền. Bôn ba quá sớm chỉ thêm phiền não.' }
  ],
  remember: ['Mệnh ở Tứ Mộ, Tham Vũ đồng cung hoặc xung chiếu.', 'Phải gặp Hỏa hoặc Linh.', 'Sửu Mùi thành muộn mà lớn, Thìn Tuất sớm mà nhỏ hơn.', 'Tham Hỏa, Tham Linh phát nhanh khó bền.']
}

export default lesson
