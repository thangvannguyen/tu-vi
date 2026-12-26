import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cai-so',
  title: 'Cải số được không?', sub: 'Tri mệnh, thuận mệnh, chế mệnh', i: 'seed', min: 12,
  goals: ['Hiểu vì sao tác giả tin là đổi được.', 'Biết năm việc của giải pháp toàn diện.', 'Phân biệt cải số với mê tín.'],
  blocks: [
    { t: 'lead', x: 'Năm 2009, khi mới học, tác giả nghĩ “số rồi, chịu thôi”. Học thêm Phật, Lão, vũ trụ học, suy nghĩ ấy đổi thành: **biết mệnh, thuận mệnh, rồi chế mệnh**. Chế mệnh là phần quan trọng nhất.' },
    { t: 'h', x: 'Vì sao đổi được?', i: 'cycle' },
    { t: 'fig', d: 'causeCycle', title: 'Nhân đổi thì quả đổi' },
    { t: 'ul', items: ['Sinh ra đúng giờ ấy là do vũ trụ vận hành, cũng là do nghiệp quả nhiều đời dẫn tới. Hai cách nói bổ sung nhau.', 'Đã là nghiệp quả thì **không cố định**. Mỗi ngày ta vẫn tạo nhân mới, tổng nhân đổi thì quả phải đổi.', 'Nhưng cần thời gian. Quả đã chín muồi thì không còn kịp. Không ai biết mình còn bao lâu nên đừng chần chừ, cũng đừng ngồi hối tiếc.', 'Lá số cố định từ lúc sinh, nên **không ghi** những gì bạn làm ở đời này.'] },
    { t: 'compare', cols: [
      { t: 'Tử Vi nói được', i: 'compass', tone: 'blue', items: ['Ảnh hưởng của môi trường: âm dương, ngũ hành, vận khí.', 'Phần nghiệp quả đã qua.', 'Khoảng 50%, theo ước lượng của tác giả.'] },
      { t: 'Tử Vi không nói được', i: 'heart', tone: 'jade', items: ['Bạn chọn gì, phấn đấu ra sao.', 'Phúc bạn tạo ở đời này.', 'Khoảng 50%, và có thể lớn dần nếu bạn làm nhiều.'] }
    ] },
    { t: 'h', x: 'Năm việc của giải pháp toàn diện', i: 'steps' },
    { t: 'steps', items: [
      { t: 'Tích phúc, sống thiện', x: 'Cốt lõi của mọi cách. Việc bất thiện không làm, việc thiện nhỏ cũng làm, gặp gì giúp nấy trong khả năng. Đằng Sơn ví cung Phúc như **sổ tiết kiệm**.' },
      { t: 'Sửa thái độ', x: 'Biết đủ thường vui. Giảm dần nghĩ và làm tiêu cực. Mình tỏa ra gì thì hút về cái tương tự.' },
      { t: 'Tri mệnh, thuận mệnh, chế mệnh', x: 'Biết lĩnh vực nào tốt, vận nào thuận. Nương theo mà làm. Luôn nhớ mình cải thiện được.' },
      { t: 'Làm tốt năng lượng quanh mình', x: 'Phần từ tâm mình thì hoàn toàn chủ động. Phần từ chỗ ở thì thông thoáng, có nắng gió, cây xanh, và chọn bạn mà chơi.' },
      { t: 'Nỗ lực, học hỏi', x: 'Cờ đến tay mà không có “nội công” thì phất sao được?' }
    ] },
    { t: 'h', x: 'Lo và lo lắng', i: 'brain' },
    { t: 'compare', cols: [
      { t: 'Lo: nên', i: 'check', tone: 'jade', items: ['Nhìn tổng quát, dự trù tình huống.', 'Lên kế hoạch, làm hết sức.', 'Xong rồi thì để ông Trời quyết.'] }, { t: 'Lo lắng: đừng', i: 'ban', tone: 'red', items: ['Không làm gì, chỉ ngồi nghĩ, sợ, buồn.', 'Tự hại sức khỏe của mình.'] }
    ] },
    { t: 'h', x: 'Nhất mệnh, nhì vận, tam phong thủy, tứ tích âm đức, ngũ độc thư', i: 'layers' },
    { t: 'table', head: ['Thứ', 'Là gì', 'Mình làm được gì'], rows: [['1. Mệnh', 'Số lúc sinh, bao trùm nhất', 'Chỉ có thể biết'], ['2. Vận', 'Đại vận 10 năm, tiểu vận 1 năm', 'Nương theo'], ['3. Phong thủy', 'Năng lượng quanh mình và của chính mình', 'Làm được nhiều'], ['4. Tích âm đức', 'Gieo nhân lành', '**Làm được, và quan trọng hơn phong thủy**'], ['5. Đọc sách', 'Tri thức, kỹ năng, bản lĩnh', 'Làm được hoàn toàn']] },
    { t: 'h', x: 'Mẹo và mê tín', i: 'alert' },
    { t: 'p', x: 'Có những **mẹo** hỗ trợ. Cung Điền của mình xấu thì xem cung Điền của vợ chồng, con cái, ai đẹp thì để người ấy đứng ra lo việc mua, xây nhà. Cách cải thiện từng cung có ở [quyển Căn Bản](#/khoa-hoc/can-ban).' },
    { t: 'note', tone: 'warn', title: 'Mấy chục triệu để di cung hoán số?', x: 'Lễ giải hạn, cắt duyên âm, kích sao tài lộc, kích đào hoa chỉ là mất tiền vào túi thầy. Thần Phật cũng không can thiệp vào nhân quả của ai, trừ khi người ấy còn phúc. Đem số tiền đó giúp người nghèo khổ bệnh tật thì mới thật có thêm phúc.' },
    { t: 'note', tone: 'info', x: 'Tác giả làm nghề đá phong thủy nên có khuyên đeo thạch anh tím để thêm năng lượng tốt. Đây là niềm tin và trải nghiệm riêng, không phải điều được kiểm chứng, và không thay thuốc men.' }
  ],
  remember: ['Nghiệp quả không cố định.', 'Phúc đức là cốt lõi.', 'Lo liệu, đừng lo lắng.', 'Không ai bán được số mới.']
}

export default lesson
