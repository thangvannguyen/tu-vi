import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'bai-tinh-am-tinh',
  title: 'Bại tinh và ám tinh: tra đầy đủ', sub: 'Tang Hổ, Khốc Hư, Song Hao, Cô Quả và các sao buồn', i: 'hourglass', min: 24,
  goals: ['Tra được các sao hao, buồn, cô độc, thị phi.', 'Biết chỗ nào chúng lại có ích.', 'Biết khi nào được bỏ qua.'],
  blocks: [
    { t: 'lead', x: 'Các sao này cho biết **chỗ hao, chỗ buồn, chỗ cô đơn**. Đa số là phụ tinh nhỏ, chỉ đáng kể khi nhiều sao cùng tụ về một cung.' },
    { t: 'example', i: 'c_tai', title: 'Song Hao ở Tài, chuyện của tác giả', x: 'Tác giả có cả Đại Hao, Tiểu Hao ở cung Tài mà chưa từng phá sản. Chỉ là tiêu tiền thoải mái và coi nhẹ đồng tiền: có nhiều thì tiêu nhiều, có ít thì tiêu ít.' },
    { t: 'h', x: 'Bạch Hổ, Tang Môn', i: 'shield' },
    { t: 'saoNm', star: 'Bạch Hổ' },
    { t: 'h', x: 'Thiên Khốc, Thiên Hư', i: 'thuy' },
    { t: 'saoNm', star: 'Thiên Khốc' },
    { t: 'h', x: 'Đại Hao, Tiểu Hao', i: 'c_tai' },
    { t: 'saoNm', star: 'Đại Hao' },
    { t: 'h', x: 'Cô Thần, Quả Tú', i: 'user' },
    { t: 'saoNm', star: 'Cô Thần' },
    { t: 'h', x: 'Đẩu Quân', i: 'lock' },
    { t: 'saoNm', star: 'Đẩu Quân' },
    { t: 'h', x: 'Kiếp Sát', i: 'alert' },
    { t: 'saoNm', star: 'Kiếp Sát' },
    { t: 'h', x: 'Phá Toái', i: 'ban' },
    { t: 'saoNm', star: 'Phá Toái' },
    { t: 'h', x: 'Lưu Hà', i: 'mouth' },
    { t: 'saoNm', star: 'Lưu Hà' },
    { t: 'h', x: 'Phục Binh', i: 'eye' },
    { t: 'saoNm', star: 'Phục Binh' },
    { t: 'h', x: 'Thiên Thương, Thiên Sứ', i: 'alert' },
    { t: 'saoNm', star: 'Thiên Thương' },
    { t: 'h', x: 'Thiên La', i: 'filter' },
    { t: 'saoNm', star: 'Thiên La' },
    { t: 'h', x: 'Địa Võng', i: 'filter' },
    { t: 'saoNm', star: 'Địa Võng' }
  ],
  remember: ['Lục bại: Tang Hổ, Khốc Hư, Song Hao.', 'Cô Quả giữ của tốt ở Tài, Điền.', 'Song Hao là tiêu rộng, chưa phải phá sản.', 'Sao nhỏ xấu đứng lẻ thì bỏ qua được.']
}

export default lesson
