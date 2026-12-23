import { saoBlocks } from '@/data/sao-o-cung/blocks'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cung-no-day-du',
  title: 'Cung Nô Bộc: đủ mọi sao', sub: 'So bộ sao của Mệnh với bộ sao của Nô', i: 'c_no', min: 12,
  goals: ['Tra được bảng Mệnh so với Nô.', 'Biết sao nào báo bạn tốt, sao nào báo bạn xấu.'],
  blocks: [
    { t: 'lead', x: 'Cung Nô nói về **người giúp việc, cấp dưới và bạn bè**. Cung này đọc khác các cung kia: phải đặt Mệnh và Nô cạnh nhau.' },
    { t: 'steps', items: [
      { t: 'Mệnh thuộc bộ nào, sáng hay tối?', x: 'Ba bảng dưới ứng với ba bộ sao ở Mệnh.' },
      { t: 'Nô thuộc bộ nào, sáng hay tối?', x: 'Tìm đúng hàng và cột.' },
      { t: 'Xem thêm trung tinh', x: 'Tả Hữu, Phục Binh, Đào Hoa có tiếng nói lớn ở cung này.' }
    ] },
    { t: 'note', tone: 'info', x: 'Để gọn, **nhóm Tử Phủ** trong bảng gồm Tử Phủ, Cự Nhật và Cơ Nguyệt Đồng Lương. **Giúp việc** là cấp dưới, người làm.' },
    { t: 'h', x: 'Mệnh có nhóm Tử Phủ, Cự Nhật, Cơ Nguyệt Đồng Lương' },
    { t: 'table', cap: 'Mệnh sáng', head: ['Cung Nô có', 'Nô sáng', 'Nô tối'], rows: [
      ['Sát Phá Liêm Tham', 'Giúp việc đắc lực, đông. Bạn khá giả.', 'Giúp việc kém, về sau ly tán. Ít bạn.'],
      ['Vũ Khúc, Thiên Tướng', 'Giúp việc rất giỏi. Bạn quý hiển, giàu có.', 'Giúp việc bất lực hay ly tán, đem lòng oán hận. Bạn cùng khốn.'],
      ['Sát tinh', 'Giỏi nhưng bất lương, hay làm hại, lừa phản. Trước quần tụ, sau ly tán.', 'Khó thuê người. Tất cả đều bất tài, bất nhân bất nghĩa.']
    ] },
    { t: 'table', cap: 'Mệnh tối', head: ['Cung Nô có', 'Nô sáng', 'Nô tối'], rows: [
      ['Sát Phá Liêm Tham', 'Giúp việc đắc lực nhưng hay lấn quyền. Bạn tài giỏi, biết nâng đỡ.', 'Giúp việc thưa thớt, kém. Bạn ly tán.'],
      ['Vũ Khúc, Thiên Tướng', 'Giúp việc đắc lực, trung thành. Bạn khá giả.', 'Giúp việc hèn kém. Ít bạn.'],
      ['Sát tinh', 'Rất đáng lo: phần nhiều bất lương, lui tới để trục lợi hay làm hại.', 'Giúp việc kém, không bền. Bạn thưa, thường bất nhân.']
    ] },
    { t: 'h', x: 'Mệnh có Sát Phá Liêm Tham' },
    { t: 'table', cap: 'Mệnh sáng', head: ['Cung Nô có', 'Nô sáng', 'Nô tối'], rows: [
      ['Nhóm Tử Phủ', 'Thuê người trước khó sau dễ. Bạn tốt, khá giả. Vẫn không hài lòng vì không hợp tính, trên dưới không nhất trí.', 'Giúp việc bất lực, ly tán dần, hay nói xấu người trên. Bạn lui tới để nhờ vả.'],
      ['Vũ Khúc, Thiên Tướng', 'Giúp việc và bạn bè đều có lòng tốt.', 'Đều kém cỏi.'],
      ['Sát tinh', 'Giúp việc đắc lực, ngày càng đông, cảm hóa được cả giặc cướp. Bạn tài giỏi, khá giả.', 'Giúp việc thưa thớt, bất lực. Bạn cùng khổ, ly tán.']
    ] },
    { t: 'table', cap: 'Mệnh tối', head: ['Cung Nô có', 'Nô sáng', 'Nô tối'], rows: [
      ['Nhóm Tử Phủ', 'Giúp việc đông, trung thành, đắc lực. Bạn khá giả và tốt. Lúc hoạn nạn có quý nhân.', 'Rất ít người giúp việc và bạn bè.'],
      ['Vũ Khúc, Thiên Tướng', 'Đều rất tài giỏi và tốt.', 'Rất ít người, lại hay bị người dưới oán trách.'],
      ['Sát tinh', 'Tài giỏi, khá giả nhưng tụ tán thất thường. Hay bị nói xấu.', 'Đều bất tài, bất lực, cùng khổ.']
    ] },
    { t: 'h', x: 'Mệnh có Vũ Khúc, Thiên Tướng' },
    { t: 'table', cap: 'Mệnh sáng', head: ['Cung Nô có', 'Nô sáng', 'Nô tối'], rows: [
      ['Nhóm Tử Phủ', 'Đều khá giả, có lòng tốt, có tài.', 'Giúp việc bất tài. Bạn tốt nhưng không khá giả.'],
      ['Sát Phá Liêm Tham, sát tinh', 'Được nhiều người tùng phục. Đều giỏi.', 'Bị người dưới oán thù, tìm cách lừa phản nhưng không thành. Ít bạn, bạn cũng bất nhân, giảo quyệt.']
    ] },
    { t: 'table', cap: 'Mệnh tối', head: ['Cung Nô có', 'Nô sáng', 'Nô tối'], rows: [
      ['Nhóm Tử Phủ', 'Đều khá giả, có tài, có lòng tốt.', 'Thưa thớt, kém cỏi.'],
      ['Sát Phá Liêm Tham, sát tinh', 'Giúp việc giỏi, trung thành. Bạn khá giả, có lòng tốt.', 'Đều kém cỏi, không khá giả.']
    ] },
    ...saoBlocks('no'),
    { t: 'link', href: '#/cong-cu/sao-o-cung', title: 'Tra nghĩa một sao ở từng cung', x: 'Chọn sao, chọn cung, đọc ngay', i: 'star' }
  ],
  remember: ['Cung Nô phải so với Mệnh.', 'Nô sáng: người tốt. Nô tối: người kém.', 'Tả Hữu gặp Không Kiếp: đề phòng người gần.', 'Linh cùng Hình Kỵ: phòng bị phản.']
}

export default lesson
