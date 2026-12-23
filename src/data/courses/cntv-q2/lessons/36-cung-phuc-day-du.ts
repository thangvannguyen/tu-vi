import { saoBlocks } from '@/data/sao-o-cung/blocks'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cung-phuc-day-du',
  title: 'Cung Phúc Đức: đủ mọi sao', sub: 'Phúc của mình và của dòng họ', i: 'c_phuc', min: 18,
  goals: ['Hiểu cung Phúc nói về hai điều.', 'Tra được nghĩa của từng sao ở cung Phúc.', 'Đọc đúng Nhật Nguyệt theo giờ sinh ngày hay đêm.'],
  blocks: [
    { t: 'lead', x: 'Cung Phúc nói hai chuyện cùng lúc: **phúc của mình** tích từ những đời trước, và **họ hàng** thịnh hay suy, tụ hay tán, thọ hay yểu.' },
    { t: 'note', tone: 'tip', title: 'Đọc mỗi dòng làm hai nửa', x: 'Câu đầu nói về bản thân: hưởng phúc, thọ, có nên xa quê không. Câu bắt đầu bằng “Họ” nói về dòng họ.' },
    { t: 'h', x: 'Nhìn nhanh 14 chính tinh' },
    { t: 'fig', d: 'saoMap', o: { cung: 'phuc' }, title: 'Chính tinh nào đẹp ở cung Phúc?', cap: 'Bấm một ô để đọc nghĩa của sao ở vị trí đó.' },
    ...saoBlocks('phuc'),
    { t: 'note', tone: 'heart', x: '“Giảm thọ” trong sách là so với chính số của người đó, không phải con số tuổi. Muốn đoán nặng phải thấy cả Mệnh, Thân, Ách và đại hạn cùng xấu.' },
    { t: 'link', href: '#/cong-cu/sao-o-cung', title: 'Tra nghĩa một sao ở từng cung', x: 'Chọn sao, chọn cung, đọc ngay', i: 'star' }
  ],
  remember: ['Cung Phúc: phúc của mình và họ hàng.', 'Thiên Lương ở Phúc là đúng chỗ.', 'Phá, Sát, Tuần Triệt: nên lập nghiệp xa quê.', 'Phúc xấu gặp Tuần Triệt lại đỡ.']
}

export default lesson
