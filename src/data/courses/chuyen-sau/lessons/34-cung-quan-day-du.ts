import { saoBlocks } from '@/data/sao-o-cung/blocks'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cung-quan-day-du',
  title: 'Cung Quan Lộc: đủ mọi sao', sub: 'Hợp nghề gì, lên xuống ra sao', i: 'c_quan', min: 17,
  goals: ['Tra được nghĩa của từng sao ở cung Quan.', 'Nhận ra nghề hợp với bộ sao.', 'Biết khi nào công danh nhanh mà không bền.'],
  blocks: [
    { t: 'lead', x: 'Cung Quan nói về **nghề nghiệp, chức vị**. Đọc hai điều: hợp nghề gì, và đường đi êm hay gập ghềnh.' },
    { t: 'h', x: 'Nhìn nhanh 14 chính tinh' },
    { t: 'fig', d: 'saoMap', o: { cung: 'quan' }, title: 'Chính tinh nào đẹp ở cung Quan?', cap: 'Bấm một ô để đọc nghĩa của sao ở vị trí đó.' },
    { t: 'table', cap: 'Nghề mà sách hay nhắc', head: ['Bộ sao ở Quan', 'Nghề'], rows: [['Sát Phá Liêm Tham', 'Quân sự, kỹ nghệ, kinh doanh'], ['Cơ Nguyệt Đồng Lương', 'Dạy học, y dược'], ['Cự Nhật', 'Luật, chính trị, dạy học'], ['Thiên Đồng, Thiên Lương ở Tỵ Hợi', 'Việc lưu động'], ['Hồng Đào, Riêu, Tấu Thư', 'Múa hát, tuồng kịch'], ['Thiên Hình', 'Cơ khí, hoặc võ nghiệp khi đắc']] },
    { t: 'note', tone: 'info', x: '“Võ nghiệp”, “trấn biên thùy”, “chiến công” là lời thời xưa. Ngày nay hiểu là quân đội, công an, hoặc nhận nhiệm vụ khó ở nơi xa.' },
    ...saoBlocks('quan'),
    { t: 'link', href: '#/cong-cu/sao-o-cung', title: 'Tra nghĩa một sao ở từng cung', x: 'Chọn sao, chọn cung, đọc ngay', i: 'star' }
  ],
  remember: ['Sát Phá Tham: lên nhanh, xuống nhanh.', 'Cơ Nguyệt Đồng Lương: thầy giáo, thầy thuốc.', 'Nhật Nguyệt cùng cung cần Tuần hay Kỵ.', 'Quan trống: cần Tuần Triệt hoặc Nhật Nguyệt chiếu.']
}

export default lesson
