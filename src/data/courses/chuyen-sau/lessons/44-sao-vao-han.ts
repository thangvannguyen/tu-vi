import { saoBlocks } from '@/data/sao-o-cung/blocks'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'sao-vao-han',
  title: 'Sao vào hạn: đủ mọi sao', sub: 'Đại hạn, tiểu hạn gặp sao nào thì sao', i: 'c_menh', min: 24,
  goals: ['Hiểu đúng hai chữ “lâm hạn”.', 'Biết sao chiếm mấy phần khi xét hạn.', 'Tra được nghĩa của từng sao khi vào hạn.'],
  blocks: [
    { t: 'lead', x: 'Ngoài 12 cung, người xem số còn hỏi: **hạn này gặp sao gì?** Bài này ghi đủ nghĩa của các sao khi hạn đi tới.' },
    { t: 'note', tone: 'key', title: '“Lâm hạn” không phải là gặp xui', x: 'Lâm hạn chỉ có nghĩa là **đi đến cung hạn**. Nhiều người nghe tưởng điều xấu đang tới, hiểu vậy là sai.' },
    { t: 'h', x: 'Sao chiếm mấy phần?' },
    { t: 'fig', d: 'bars', o: { max: 100, rows: [['Thiên thời', 60, 'gold', '60%'], ['Nhân hòa (các sao)', 30, 'jade', '30%'], ['Địa lợi', 10, 'blue', '10%']] }, title: 'Khi xét một đại hạn' },
    { t: 'fig', d: 'bars', o: { max: 100, rows: [['Đại hạn', 90, 'gold', '90%'], ['Tiểu hạn năm đó', 10, 'jade', '10%']] }, title: 'Khi xét một năm' },
    { t: 'p', x: 'Vì vậy phải xét **đại hạn trước**. Xét một năm thì xem đủ ba thứ: lưu niên đại hạn, tiểu hạn và sao lưu.' },
    { t: 'note', tone: 'tip', title: '“Gốc đại hạn”', x: 'Nhiều dòng ghi “gốc đại hạn xấu thì nguy”. Nghĩa là chỉ đáng lo khi **cả đại hạn mười năm đó** cũng xấu. Đại hạn tốt thì một năm xấu chỉ là trục trặc nhỏ.' },
    ...saoBlocks('han'),
    { t: 'link', href: '#/cong-cu/tieu-han', title: 'Tìm cung tiểu hạn của năm nay', x: 'Rồi quay lại đây tra sao', i: 'calendar' }
  ],
  remember: ['Lâm hạn chỉ là đến cung hạn.', 'Đại hạn quyết định 90% một năm.', 'Tuần Triệt đưa hạn về mức trung bình.', 'Giải Thần chỉ cứu họa nhỏ.']
}

export default lesson
