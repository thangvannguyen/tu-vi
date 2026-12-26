import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tre-nho-gio-ky',
  title: 'Lá số trẻ nhỏ và chuyện phạm giờ', sub: 'Cách tính năm giờ kỵ, và cách để cha mẹ yên lòng', i: 'heart', min: 14,
  goals: ['Biết trẻ dưới 13 tuổi xem gì, không xem gì.', 'Tính được năm giờ kỵ.', 'Biết khi nào phải đi bác sĩ.'],
  blocks: [
    { t: 'lead', x: 'Tác giả vốn **không xem lá số cho trẻ con** và cũng không tin lắm chuyện kỵ giờ. Phần này có mặt vì nhiều cha mẹ cần biết.' },
    { t: 'h', x: 'Từ 1 đến 12 tuổi: mỗi tuổi một cung', i: 'user' },
    { t: 'fig', d: 'auNhi', title: 'Tuổi nào xem cung nào' },
    { t: 'p', x: 'Xem cả tam phương tứ chính của cung ấy. Chỉ để nói **sức khỏe, tai ách**, không nói tiền tài công danh. Cung rất xấu mà Mệnh, Phúc cũng xấu thì sách coi là năm khó nuôi.' },
    { t: 'h', x: 'Năm giờ kỵ', i: 'clock' },
    { t: 'table', head: ['Giờ', 'Sách nói', 'Mức'], rows: [
      ['Kim sà thiết tỏa', 'Khó nuôi, đau yếu, dễ mất trước 13 tuổi. Càng khó nếu mạng con bị mạng cha mẹ khắc, mẹ khắc nặng hơn cha', 'Đáng để ý'], ['Quan sát', 'Hay đau yếu, tai nạn bất ngờ trước 13 tuổi', 'Đáng để ý'],
      ['Tướng quân', 'Hay bệnh, khóc dai', 'Nhẹ'], ['Diêm vương', 'Giật mình, hốt hoảng, trợn mắt', 'Nhẹ'], ['Dạ đề', 'Khóc đêm', 'Nhẹ nhất']
    ] },
    { t: 'h3', x: 'Tính giờ Kim sà' },
    { t: 'steps', items: [
      { t: 'Từ Tuất, đếm thuận đến năm sinh', x: 'Tuất là năm Tý.' }, { t: 'Từ đó, đếm nghịch đến tháng sinh', x: 'Cung vừa tới là tháng 1.' }, { t: 'Rồi đếm thuận đến ngày sinh', x: 'Cung vừa tới là mùng 1.' }, { t: 'Rồi đếm nghịch đến giờ sinh', x: 'Cung vừa tới là giờ Tý. Dừng ở đâu là cung kết quả.' }
    ] },
    { t: 'table', head: ['Cung kết quả', 'Con trai', 'Con gái'], rows: [['Thìn, Tuất', 'Phạm Kim sà', 'Bàng giờ'], ['Sửu, Mùi', 'Bàng giờ', 'Phạm Kim sà'], ['Cung khác', 'Không phạm', 'Không phạm']], cap: 'Bàng giờ là phạm nhẹ: khó nuôi nhưng qua được.' },
    { t: 'h3', x: 'Tính giờ Quan sát' },
    { t: 'table', head: ['Tháng sinh', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], rows: [['Giờ kỵ', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi', 'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn']], cap: 'Mẹo nhớ: tháng 8 là giờ Tý, rồi đếm tới.' },
    { t: 'h3', x: 'Ba giờ còn lại, theo mùa sinh' },
    { t: 'table', head: ['Mùa', 'Tướng quân', 'Diêm vương', 'Dạ đề'], rows: [['Xuân, tháng 1–3', 'Thìn, Tuất, Dậu', 'Sửu, Mùi', 'Ngọ'], ['Hạ, tháng 4–6', 'Tý, Mão, Mùi', 'Thìn, Tuất', 'Dậu'], ['Thu, tháng 7–9', 'Dần, Ngọ, Sửu', 'Tý, Ngọ', 'Tý'], ['Đông, tháng 10–12', 'Thân, Tỵ, Hợi', 'Mão, Dậu', 'Mão']] },
    { t: 'link', href: '#/cong-cu/pham-gio', title: 'Để công cụ tính giúp', x: 'Kèm lời giải thích ngắn.', i: 'clock' },
    { t: 'h', x: 'Phạm Kim sà, Quan sát thì xem thêm gì?', i: 'checkc' },
    { t: 'p', x: 'Sách ghi rõ: **không kết luận chỉ từ việc phạm giờ**. Kiểm tra đủ năm điều:' },
    { t: 'table', head: ['Điều kiểm tra', 'Tốt', 'Đáng ngại'], rows: [
      ['Tuổi và cung Mệnh', 'Cùng âm hoặc cùng dương', 'Nghịch lý, như tuổi Hợi mà Mệnh ở Tuất'], ['Cục và mạng', 'Cục sinh mạng, hoặc cùng hành', 'Cục khắc mạng. Mạng sinh hay khắc Cục thì trung bình'], ['Cung, chính tinh, mạng', 'Cung sinh sao, sao sinh mạng', 'Sao khắc mạng'],
      ['Mệnh, Phúc', 'Sáng, có phúc tinh', 'Hung tinh hãm, nhiều sát tinh hãm'], ['Mạng cha mẹ', 'Không khắc con', 'Mẹ khắc nặng nhất, rồi cha, cả hai thì càng nặng']
    ] },
    { t: 'example', i: 'pen', title: 'Bé sinh năm Tân Sửu, mạng Thổ', x: ['Hỏa Lục Cục: Cục sinh mạng, tốt. Thổ Ngũ Cục: cùng hành, tốt.', 'Kim Tứ Cục hay Thủy Nhị Cục: trung bình.', 'Mộc Tam Cục: Cục khắc mạng, đáng ngại nhất.'] },
    { t: 'note', tone: 'info', title: 'Quy tắc này đến từ thời nào?', x: 'Từ lúc nhiều trẻ mất sớm vì bệnh mà nay đã có vắc xin và thuốc. Chính tác giả cũng nói ba giờ sau không còn quan trọng nhờ y học.' },
    { t: 'h', x: 'Lời khuyên của tác giả', i: 'heart' },
    { t: 'ul', items: ['Đừng bỏ tiền chạy thầy chạy bà. Hãy tìm cách chữa cho con, chăm kỹ hơn.', 'Làm việc phúc: giúp người nghèo, người bệnh, người già không nơi nương tựa, và cầu mong cho con với lòng thành.', 'Cúng thì cần thành tâm, thanh đạm. Phật, Bồ Tát không cần tiền của bạn, đừng “hối lộ”.', 'Tận nhân lực, tri thiên mạng: đã làm hết sức thì đừng tự trách.'] },
    { t: 'note', tone: 'warn', title: 'Về đá phong thủy cho trẻ', x: 'Sách có gợi ý đặt thạch anh cạnh bé, đeo hematite khi thiếu máu, thiếu tiểu cầu. **Không có bằng chứng** đá chữa được các bệnh này, và trẻ nhỏ có thể hóc, ngạt vì vật nhỏ, vòng cổ. Thiếu máu, thiếu tiểu cầu phải theo bác sĩ, không được ngừng điều trị.' },
    { t: 'note', tone: 'warn', title: 'Đi khám ngay, đừng tra lá số', items: ['Trẻ dưới 3 tháng sốt từ 38 độ.', 'Khóc không dỗ được, bỏ bú, lừ đừ.', 'Thở nhanh, tím tái, co giật.', 'Nôn liên tục hoặc tiểu rất ít.'] }
  ],
  remember: ['Dưới 13 tuổi chỉ xem sức khỏe.', 'Kim sà, Quan sát đáng để ý, ba giờ kia nhẹ.', 'Phạm giờ không phải là kết luận.', 'Có dấu hiệu bệnh thì đi khám.']
}

export default lesson
