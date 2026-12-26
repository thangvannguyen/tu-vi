import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'menh-trung-tinh',
  title: 'Cung Mệnh: trung tinh tốt', sub: 'Tả Hữu, Xương Khúc, Khôi Việt, Tứ Hóa, Lộc Mã', i: 'stars', min: 16,
  goals: ['Đọc sáu cát tinh khi thủ Mệnh.', 'Biết những cách đẹp của Khoa Quyền Lộc và Song Lộc.', 'Biết Hóa Kỵ khi nào đẹp, khi nào nguy.'],
  blocks: [
    { t: 'lead', x: 'Chính tinh cho khung, trung tinh cho màu. Phần này nhiều câu phú, bạn đọc lướt rồi quay lại tra khi gặp trên lá số thật.' },
    { t: 'h', x: 'Tả Hữu, Xương Khúc, Khôi Việt', i: 'users' },
    { t: 'sao', cung: 'menh', nhom: 4 },
    { t: 'h', x: 'Tứ Hóa, Lộc Tồn, Thiên Mã', i: 'cycle' },
    { t: 'note', tone: 'tip', title: 'Một thủ một chiếu', x: 'Với Song Lộc và Lộc Mã, một sao ở Mệnh và một sao chiếu về **tốt hơn** hai sao cùng cung.' },
    { t: 'sao', cung: 'menh', nhom: 5 }
  ],
  remember: ['Tả Hữu đẹp nhất ở Tứ Mộ.', 'Khôi Việt ở Mệnh: vai con trưởng.', 'Tam Kỳ kỵ Hóa Kỵ, Kình Dương.', 'Lộc Mã kỵ Không Kiếp, Tuần Triệt.']
}

export default lesson
