import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'phuc-tinh-day-du',
  title: 'Phúc tinh và sao giải: tra đầy đủ', sub: 'Quang Quý, Quan Phúc, Tam Giải, Tứ Đức và các sao lành', i: 'heart', min: 13,
  goals: ['Tra được các sao che chở.', 'Phân biệt trời giúp với người giúp.', 'Biết các sao này nặng bao nhiêu khi xem hạn.'],
  blocks: [
    { t: 'lead', x: 'Đây là những sao làm cho chuyện xấu **đến nhẹ hơn**, và cho thấy phúc phần của người ấy.' },
    { t: 'note', tone: 'warn', title: 'Đừng trông cậy quá', x: 'Quang Quý ở hạn là tốt, nhưng vẫn chỉ là phụ tinh, nằm trong phần Nhân hòa vốn chiếm khoảng 30% của hạn. Thiên thời xấu thì cặp sao này không đủ sức đổi lại.' },
    { t: 'example', i: 'hand', title: 'Thiên Trù, chuyện của tác giả', x: 'Thiên Trù là lộc ăn, sành ăn. Tác giả có sao này và từng rất thích món ngon, nay ăn theo thực dưỡng. Nhân định đổi được cả thói quen mà lá số gợi ra.' },
    { t: 'h', x: 'Ân Quang, Thiên Quý', i: 'sun' },
    { t: 'saoNm', star: 'Ân Quang' },
    { t: 'h', x: 'Thiên Quan, Thiên Phúc', i: 'star' },
    { t: 'saoNm', star: 'Thiên Quan' },
    { t: 'h', x: 'Thiên Giải, Địa Giải, Giải Thần', i: 'shield' },
    { t: 'saoNm', star: 'Giải Thần' },
    { t: 'h', x: 'Thiên Đức, Nguyệt Đức, Long Đức, Phúc Đức', i: 'heart' },
    { t: 'saoNm', star: 'Thiên Đức' },
    { t: 'h', x: 'Thiên Thọ', i: 'seed' },
    { t: 'saoNm', star: 'Thiên Thọ' },
    { t: 'h', x: 'Thiên Tài', i: 'scale' },
    { t: 'saoNm', star: 'Thiên Tài' },
    { t: 'h', x: 'Thiên Trù', i: 'hand' },
    { t: 'saoNm', star: 'Thiên Trù' },
    { t: 'h', x: 'Thiên Y', i: 'shield' },
    { t: 'saoNm', star: 'Thiên Y' },
    { t: 'h', x: 'Thiên Hỷ', i: 'sparkle' },
    { t: 'saoNm', star: 'Thiên Hỷ' },
    { t: 'h', x: 'Hỷ Thần', i: 'sparkle' },
    { t: 'saoNm', star: 'Hỷ Thần' }
  ],
  remember: ['Thiên Giải, Địa Giải: che chở linh thiêng.', 'Giải Thần: có người giúp.', 'Tứ Đức kìm được tính buông thả.', 'Trong hạn, các sao này chỉ thuộc phần Nhân hòa.']
}

export default lesson
