import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'menh-co-nguyet-dong-luong',
  title: 'Cung Mệnh: Cơ Nguyệt Đồng Lương', sub: 'Bộ sao hiền lương', i: 'lotus', min: 14,
  goals: ['Đọc bốn sao khi sáng, khi hãm.', 'Biết Thái Âm hãm gặp Tuần Triệt thì đổi ra sao.', 'Hiểu cách Dương Lương Xương Lộc.'],
  blocks: [
    { t: 'lead', x: 'Người thuộc bộ này nghĩ kỹ, nhân hậu, hợp dạy học, y dược, chuyên môn. Hãm thì kém bền chí chứ ít khi gây hại cho ai.' },
    { t: 'note', tone: 'tip', title: 'Thái Âm và người sinh đêm', x: 'Thái Âm hợp người tuổi âm, sinh ban đêm, gần ngày rằm. Thái Dương thì ngược lại, hợp tuổi dương, sinh ban ngày.' },
    { t: 'h', x: 'Bốn sao', i: 'star' },
    { t: 'sao', cung: 'menh', nhom: 2 }
  ],
  remember: ['Thiên Cơ Thìn Tuất, Mão Dậu rất đẹp.', 'Thái Âm hãm gặp Tuần Triệt lại sáng.', 'Thiên Đồng hay đổi ý.', 'Thiên Lương che chở, giải tai ương.']
}

export default lesson
