import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'menh-sat-pha-liem-tham',
  title: 'Cung Mệnh: Sát Phá Liêm Tham', sub: 'Mạnh, nhanh và thăng trầm', i: 'shield', min: 12,
  goals: ['Phân biệt người Sát Phá Liêm Tham khi sáng và khi hãm.', 'Biết những tuổi và vị trí ngoại lệ.', 'Hiểu cách Tử Tham ở Mão Dậu.'],
  blocks: [
    { t: 'lead', x: 'Bốn hung sát tinh trong 14 chính tinh. Sáng thì gan góc, làm nên việc lớn nhưng lên xuống mạnh. Hãm thì cần kỷ luật, cần đi xa lập nghiệp.' },
    { t: 'compare', cols: [
      { t: 'Hợp với', i: 'check', tone: 'jade', items: ['Lục sát tinh **đắc**: cùng phe, phát mạnh', 'Tả Hữu, Khoa Quyền Lộc', 'Quân đội, kỹ nghệ, kinh doanh'] },
      { t: 'Ngại gặp', i: 'alert', tone: 'red', items: ['Sát tinh **hãm**, Hình, Kỵ, Song Hao', 'Xương Khúc, Đào Hồng', 'Cưới sớm: sách khuyên cưới muộn'] }
    ] },
    { t: 'h', x: 'Bốn sao', i: 'star' },
    { t: 'sao', cung: 'menh', nhom: 1 }
  ],
  remember: ['Thất Sát Dần Thân Tý Ngọ là rất tốt.', 'Tham Lang miếu: càng già càng khá.', 'Hãm thì nên xa quê lập nghiệp.', 'Phát nhanh thì phải biết giữ.']
}

export default lesson
