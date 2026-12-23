import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'vong-thai-tue-day-du',
  title: 'Vòng Thái Tuế: tra đầy đủ', sub: 'Các sao an theo năm sinh', i: 'cycle', min: 9,
  goals: ['Tra được các sao trong vòng Thái Tuế.', 'Đọc được cách sống của một người qua vòng này.'],
  blocks: [
    { t: 'lead', x: 'Mười hai sao theo Chi năm sinh, luôn đi thuận: Thái Tuế, Thiếu Dương, Tang Môn, Thiếu Âm, Quan Phù, Tử Phù, Tuế Phá, Long Đức, Bạch Hổ, Phúc Đức, Điếu Khách, Trực Phù.' },
    { t: 'fig', d: 'ring', o: { ring: 'thaiTue' }, title: 'Vòng Thái Tuế' },
    { t: 'note', tone: 'info', title: 'Đã học ở bài khác', x: 'Tang Môn, Bạch Hổ nằm ở [bài #](#/hoc/cntv-q1/bai-tinh-am-tinh). Long Đức, Phúc Đức nằm ở [bài #](#/hoc/cntv-q1/phuc-tinh-day-du).' },
    { t: 'h', x: 'Thái Tuế', i: 'mouth' },
    { t: 'saoNm', star: 'Thái Tuế' },
    { t: 'h', x: 'Thiếu Dương, Thiếu Âm', i: 'sun' },
    { t: 'saoNm', star: 'Thiếu Dương' },
    { t: 'h', x: 'Quan Phù, Quan Phủ', i: 'scale' },
    { t: 'saoNm', star: 'Quan Phù' },
    { t: 'h', x: 'Tử Phù', i: 'hourglass' },
    { t: 'saoNm', star: 'Tử Phù' },
    { t: 'h', x: 'Tuế Phá', i: 'ban' },
    { t: 'saoNm', star: 'Tuế Phá' },
    { t: 'h', x: 'Điếu Khách', i: 'mouth' },
    { t: 'saoNm', star: 'Điếu Khách' },
    { t: 'h', x: 'Trực Phù', i: 'hourglass' },
    { t: 'saoNm', star: 'Trực Phù' }
  ],
  remember: ['An theo Chi năm sinh, luôn đi thuận.', 'Nói về cách sống và thái độ.', 'Bốn nhóm tam hợp cho bốn kiểu người.']
}

export default lesson
