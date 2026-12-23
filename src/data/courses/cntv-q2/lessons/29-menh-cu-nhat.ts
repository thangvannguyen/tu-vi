import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'menh-cu-nhat',
  title: 'Cung Mệnh: Cự Môn, Thái Dương', sub: 'Lời nói và ánh sáng', i: 'sun', min: 14,
  goals: ['Biết Cự Môn ở đâu là ngọc trong đá.', 'Đọc Thái Dương theo giờ mặt trời.', 'Phân biệt Nhật Nguyệt thủ Mệnh và chiếu Mệnh.'],
  blocks: [
    { t: 'lead', x: 'Cự Môn là ám tinh, cần được soi sáng. Thái Dương là nguồn sáng ấy, và mạnh yếu theo đúng đường đi của mặt trời.' },
    { t: 'fig', d: 'cungGrid', o: { text: ['Hãm', 'Đắc', 'Vượng', 'Vượng: sấm mở', 'Vượng', 'Miếu', 'Miếu: đỉnh trời', 'Đắc', 'Hãm', 'Hãm', 'Hãm', 'Hãm'] }, title: 'Thái Dương ở 12 cung' },
    { t: 'h', x: 'Hai sao', i: 'star' },
    { t: 'sao', cung: 'menh', nhom: 3 }
  ],
  remember: ['Cự Môn Tý Ngọ: ngọc trong đá.', 'Cự Nhật ở Dần tốt hơn ở Thân.', 'Thái Dương sáng nhất ở Tỵ, Ngọ.', 'Nhật Nguyệt chiếu hay hơn thủ.']
}

export default lesson
