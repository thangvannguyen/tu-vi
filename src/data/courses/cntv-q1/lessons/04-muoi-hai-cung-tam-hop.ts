import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'muoi-hai-cung-tam-hop',
  title: 'Thuộc 12 cung và 4 bộ tam hợp cung', sub: 'Ý nghĩa từng cung và cung phải xem kèm', i: 'grid', min: 10,
  goals: ['Đọc thuộc thứ tự 12 cung.', 'Biết 4 bộ tam hợp cung cố định.', 'Biết xem một việc thì phải mở những cung nào.'],
  blocks: [
    { t: 'lead', x: 'Vị trí cung Mệnh thay đổi theo từng người, nhưng **thứ tự 12 cung thì không bao giờ đổi**. Thuộc thứ tự này là bạn tự suy ra được mọi quan hệ chiếu và tam hợp.' },
    { t: 'fig', d: 'cungPlacer', title: 'Đặt cung Mệnh, xem 11 cung còn lại', cap: 'Từ Mệnh đi thuận chiều kim đồng hồ: Mệnh, Phụ, Phúc, Điền, Quan, Nô, Di, Ách, Tài, Tử, Phối, Bào.' },
    { t: 'h', x: 'Bốn bộ tam hợp cung', i: 'layers' },
    { t: 'cards', cols: 4, items: [
      { t: 'Mệnh – Tài – Quan', x: 'Bản thân, tiền bạc, công việc.', i: 'c_menh', tone: 'gold' },
      { t: 'Phụ – Nô – Tử', x: 'Cha mẹ, bạn bè cấp dưới, con cái.', i: 'c_phumau', tone: 'blue' },
      { t: 'Phúc – Di – Phối', x: 'Phúc đức, xã hội, vợ chồng.', i: 'c_phuc', tone: 'jade' },
      { t: 'Điền – Ách – Bào', x: 'Nhà đất, sức khỏe, anh em.', i: 'c_dien', tone: 'red' }
    ] },
    { t: 'fig', d: 'tamPhuong', o: { start: 10, menh: 10 }, title: 'Tam phương tứ chính', cap: 'Bấm một ô: 4 ô sáng lên là 4 cung cần xem.' },

    { t: 'example', i: 'calc', title: 'Cách đếm tam hợp', x: 'Coi cung đang đứng là 0, đếm tới 4 là cung tam hợp thứ nhất, đếm thêm 4 là cung thứ hai. Từ Tý: Sửu 1, Dần 2, Mão 3, **Thìn 4**, rồi Tỵ, Ngọ, Mùi, **Thân 8**. Vậy Thân, Tý, Thìn là một bộ. Đếm xuôi hay ngược đều ra như nhau.' },
    { t: 'h', x: 'Mỗi cung nói điều gì?', i: 'info' },
    { t: 'table', head: ['Cung', 'Nói về', 'Nhớ thêm'], rows: [
      ['Mệnh', 'Tính cách, diện mạo, mức tốt xấu chung của cả đời.', 'Sau 3x tuổi phải xét thêm Thân.'],
      ['Phụ Mẫu', 'Cha mẹ có hòa thuận, đủ đầy, thọ không; mình được nhờ hay phải lo.', 'Người trưởng thành chỉ cần xem ở mức cơ bản.'],
      ['Phúc Đức', 'Phúc được hưởng từ tổ tiên, từ đời trước; dòng họ mạnh hay yếu.', 'Đứng thứ ba về mức quan trọng, sau Mệnh và Thân.'],
      ['Điền Trạch', 'Nhà đất; cả sự nghiệp, cơ sở kinh doanh.', 'Luôn đọc cùng cung Tài.'],
      ['Quan Lộc', 'Công danh, nghề nghiệp, làm việc thuận hay trắc trở.', 'Tam hợp với Mệnh và Tài.'],
      ['Nô Bộc', 'Mọi mối quan hệ: vợ chồng, anh em, bạn bè, cộng sự, cấp trên, cấp dưới, người yêu, nhân tình.', 'Cho biết mình được nhờ hay bị thiệt vì người.'],
      ['Thiên Di', 'Môi trường xã hội, việc đi lại, đi xa.', 'Có hai trường phái, xem bên dưới.'],
      ['Tật Ách', 'Bệnh tật và tai nạn, nặng hay nhẹ, có qua được không.', 'Phải kết hợp Mệnh, Thân, Phúc.'],
      ['Tài Bạch', 'Kiếm tiền, giữ tiền, rủi ro mất tiền.', 'Tài xấu mà Điền đẹp: ít tiền mặt nhưng nhiều tài sản, chưa thể gọi là nghèo.'],
      ['Tử Tức', 'Có con dễ hay khó, nhiều hay ít, trai hay gái, nuôi vất vả hay nhẹ nhàng.', 'Xét kèm Mệnh, Thân, Phúc như mọi cung khác.'],
      ['Phu Thê', 'Tình duyên, cuộc sống sau cưới, có chia ly hay nhiều lần kết hôn không.', 'Còn gọi là cung Phối.'],
      ['Huynh Đệ', 'Anh chị em nhiều ít, có tương trợ nhau không.', 'Còn gọi là cung Bào.']
    ] },
    { t: 'h', x: 'Cung Thiên Di: hai cách hiểu', i: 'door' },
    { t: 'compare', cols: [
      { t: 'Di là môi trường xã hội', i: 'check', tone: 'jade', items: ['Di đẹp: ra ngoài gặp thuận lợi, đi xa dễ dàng, được nể trọng.', '**Tác giả theo cách này**, khóa học cũng vậy.'] },
      { t: 'Di là lực đối kháng với mình', i: 'shield', tone: 'gold', items: ['Quan điểm của cụ Thiên Lương.', 'Khi đó Di quá đẹp lại không có lợi cho Mệnh.'] }
    ] },
    { t: 'note', tone: 'tip', title: 'Đừng luận một việc bằng một cung', x: 'Hỏi về sức khỏe thì xem Ách, nhưng phải kèm Mệnh, Thân, Phúc. Hỏi về tiền thì xem Tài kèm Điền, Quan. Cung chuyên trách trả lời “việc gì”, bộ Mệnh – Thân – Phúc trả lời “nặng nhẹ ra sao”.' }
  ],
  remember: ['Thứ tự: Mệnh, Phụ, Phúc, Điền, Quan, Nô, Di, Ách, Tài, Tử, Phối, Bào.', 'Bốn bộ: Mệnh Tài Quan; Phụ Nô Tử; Phúc Di Phối; Điền Ách Bào.', 'Tài và Điền phải đọc cùng nhau.', 'Di được hiểu là môi trường xã hội.']
}

export default lesson
