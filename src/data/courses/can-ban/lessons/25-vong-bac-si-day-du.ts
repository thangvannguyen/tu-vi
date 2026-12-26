import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'vong-bac-si-day-du',
  title: 'Vòng Bác Sĩ (Lộc Tồn): tra đầy đủ', sub: 'Các sao đi cùng Lộc Tồn theo Can năm sinh', i: 'cycle', min: 8,
  goals: ['Tra được các sao trong vòng Bác Sĩ.', 'Biết chiều đi của vòng này.'],
  blocks: [
    { t: 'lead', x: 'Bác Sĩ luôn đóng cùng cung với Lộc Tồn, rồi 11 sao còn lại đi lần lượt: Lực Sĩ, Thanh Long, Tiểu Hao, Tướng Quân, Tấu Thư, Phi Liêm, Hỷ Thần, Bệnh Phù, Đại Hao, Phục Binh, Quan Phủ.' },
    { t: 'fig', d: 'ring', o: { ring: 'bacSi' }, title: 'Vòng Bác Sĩ' },
    { t: 'note', tone: 'info', title: 'Đã học ở bài khác', x: 'Song Hao và Phục Binh ở [bài #](#/hoc/can-ban/bai-tinh-am-tinh). Hỷ Thần ở [bài #](#/hoc/can-ban/phuc-tinh-day-du). Quan Phủ ở [bài #](#/hoc/can-ban/vong-thai-tue-day-du).' },
    { t: 'h', x: 'Bác Sĩ', i: 'shield' },
    { t: 'saoNm', star: 'Bác Sĩ' },
    { t: 'h', x: 'Lực Sĩ', i: 'hand' },
    { t: 'saoNm', star: 'Lực Sĩ' },
    { t: 'h', x: 'Thanh Long', i: 'sparkle' },
    { t: 'saoNm', star: 'Thanh Long' },
    { t: 'h', x: 'Tướng Quân', i: 'crown' },
    { t: 'saoNm', star: 'Tướng Quân' },
    { t: 'h', x: 'Tấu Thư', i: 'pen' },
    { t: 'saoNm', star: 'Tấu Thư' },
    { t: 'h', x: 'Phi Liêm', i: 'compass' },
    { t: 'saoNm', star: 'Phi Liêm' },
    { t: 'h', x: 'Bệnh, Bệnh Phù', i: 'c_tat' },
    { t: 'saoNm', star: 'Bệnh Phù' }
  ],
  remember: ['Bắt đầu từ cung có Lộc Tồn.', 'Dương nam, âm nữ đi thuận. Âm nam, dương nữ đi nghịch.', 'Nói về lộc và may rủi.']
}

export default lesson
