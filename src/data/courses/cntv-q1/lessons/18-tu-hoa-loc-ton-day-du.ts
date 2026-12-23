import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tu-hoa-loc-ton-day-du',
  title: 'Tứ Hóa và Lộc Tồn: tra đầy đủ', sub: 'Lộc, Quyền, Khoa, Kỵ và lộc trời cho', i: 'cycle', min: 19,
  goals: ['Tra được bốn Hóa ở mọi cung.', 'Phân biệt Hóa Lộc với Lộc Tồn.', 'Biết khi nào Hóa Kỵ lại có ích.'],
  blocks: [
    { t: 'lead', x: 'Đây là năm phụ tinh có sức nặng lớn. Ba Hóa đầu cho **của, quyền, danh**. Hóa Kỵ cho chuyện bận lòng.' },
    { t: 'compare', cols: [{ t: 'Hóa Lộc', i: 'hand', tone: 'gold', items: ['Hành Mộc, lộc do mình làm ra', 'Sợ Tuần, Triệt, Không Kiếp'] }, { t: 'Lộc Tồn', i: 'c_tai', tone: 'jade', items: ['Hành Thổ, lộc trời cho, của thừa hưởng', 'Ở cung con cái, vợ chồng thì mang ý chậm và ít'] }] },
    { t: 'note', tone: 'info', title: 'Vì sao hai Lộc không nên chung cung?', x: 'Sách nêu hai cách hiểu: dư quá thì không tốt, hoặc Hóa Lộc (Mộc) khắc Lộc Tồn (Thổ). Khi chung cung, tác giả ước chừng chỉ còn 7 phần 10 so với một ở, một chiếu.' },
    { t: 'h', x: 'Hóa Lộc', i: 'c_tai' },
    { t: 'saoNm', star: 'Hóa Lộc' },
    { t: 'h', x: 'Hóa Quyền', i: 'crown' },
    { t: 'saoNm', star: 'Hóa Quyền' },
    { t: 'h', x: 'Hóa Khoa', i: 'cap' },
    { t: 'saoNm', star: 'Hóa Khoa' },
    { t: 'h', x: 'Hóa Kỵ', i: 'eye' },
    { t: 'saoNm', star: 'Hóa Kỵ' },
    { t: 'h', x: 'Lộc Tồn', i: 'hand' },
    { t: 'saoNm', star: 'Lộc Tồn' }
  ],
  remember: ['Hóa Lộc do mình làm ra, Lộc Tồn là trời cho.', 'Hai Lộc nên một ở, một chiếu.', 'Hóa Khoa giải được Thiên Không khi đồng cung.', 'Hóa Kỵ hợp ở Sửu Mùi khi có Nhật Nguyệt.']
}

export default lesson
