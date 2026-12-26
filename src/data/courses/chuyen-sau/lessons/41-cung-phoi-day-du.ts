import { saoBlocks } from '@/data/sao-o-cung/blocks'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cung-phoi-day-du',
  title: 'Cung Phu Thê: đủ mọi sao', sub: 'Người bạn đời và đời sống chung', i: 'c_phoi', min: 19,
  goals: ['Xem cung Phối cùng Mệnh, Thân, Phúc, Quan, Nô.', 'Tra được nghĩa của từng sao ở cung Phối.', 'Biết khi nào nên cưới muộn.'],
  blocks: [
    { t: 'lead', x: 'Cung Phối nói về **người mình lấy** và **cách hai người sống với nhau**. Xem thêm Mệnh, Thân, Phúc, Quan và Nô để cân lại tốt xấu.' },
    { t: 'h', x: 'Cung Phối xấu thì sao?' },
    { t: 'compare', cols: [
      { t: 'Nữ, cung Phu xấu', i: 'user', tone: 'red', items: ['Nên lập gia đình muộn, nếu không khó tránh chia ly.', 'Mệnh, Thân, Phúc cũng xấu: sách nói làm lẽ, làm kế mới đỡ buồn thương.'] },
      { t: 'Nam, cung Thê xấu', i: 'user', tone: 'blue', items: ['Sách cũ không nhắc, vì xưa trai năm thê bảy thiếp.', 'Tác giả bổ sung cho ngày nay: khó lấy vợ, lấy muộn, nhiều lần lập gia đình, hoặc không hạnh phúc.'] }
    ] },
    { t: 'h', x: 'Nhìn nhanh 14 chính tinh' },
    { t: 'fig', d: 'saoMap', o: { cung: 'phoi' }, title: 'Chính tinh nào đẹp ở cung Phối?', cap: 'Bấm một ô để đọc nghĩa của sao ở vị trí đó.' },
    { t: 'note', tone: 'tip', title: 'Lời khuyên lặp lại nhiều nhất: cưới muộn', x: 'Với các bộ xấu, sách gần như luôn khuyên lập gia đình muộn. Ngày nay hiểu là chín chắn rồi hãy cưới.' },
    ...saoBlocks('phoi'),
    { t: 'link', href: '#/cong-cu/sao-o-cung', title: 'Tra nghĩa một sao ở từng cung', x: 'Chọn sao, chọn cung, đọc ngay', i: 'star' }
  ],
  remember: ['Phối xấu: cưới muộn.', 'Đồng Lương, Cơ Lương: quen trước hoặc có họ.', 'Tả Hữu: tốt giúp tốt, xấu giúp xấu.', 'Thiên Tướng ở Thê: vợ đảm.']
}

export default lesson
