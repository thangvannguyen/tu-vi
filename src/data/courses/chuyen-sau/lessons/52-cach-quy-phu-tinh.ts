import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cach-quy-phu-tinh',
  title: 'Cách quý: phụ tinh trong công danh', sub: 'Sao cho quyền, cho tài, cho thời, cho người giúp, và sao phá', i: 'stars', min: 18,
  goals: ['Xếp phụ tinh vào năm vai trò trong sự nghiệp.', 'Biết sát tinh đắc giúp gì, hãm hại gì.', 'Đọc được cung Quan có nhiều phụ tinh.'],
  blocks: [
    { t: 'lead', x: 'Công danh cần năm thứ: **quyền, tài, thời, người giúp**, và đừng gặp kẻ phá. Phụ tinh chia đúng theo năm vai ấy.' },
    { t: 'h', x: '1. Sao cho quyền, chức', i: 'crown' },
    { t: 'kv', items: [
      ['Hóa Quyền', 'Quyền hành, mạnh nhất ở Thìn Tuất Sửu Mùi. Hãm (Tý Ngọ Thân Dậu Hợi) thì quyền nhỏ, hư quyền, hoặc có thế lực mà không có quyền. Cùng Hóa Kỵ trong cung Quan đẹp: có quyền và mưu, khôn khéo, bị người ta e ngại. Cùng Không Kiếp ở Tỵ Hợi: phát nhanh, phát lớn nhờ thời thế nhưng khó bền. Tính hay kiêu, cần sao đức hạnh mới hướng thiện. Gặp hung tinh, vận xấu thì gây họa ngay. Đẹp nhất khi có Khoa, Lộc.'],
      ['Quốc Ấn', 'Có chức chính thức, được thăng thưởng, huy chương. Như Hóa Quyền nhưng nhẹ hơn. Cùng Binh Hình Tướng: võ nghiệp vinh hiển. Ở các cung ban đêm có khi chỉ là lời khen, hoặc truy tặng sau khi mất.'],
      ['Tứ Linh: Long Phượng Hổ Cái', 'Quý cách khá cao.'], ['Thanh Long, Long Đức ở Thìn', 'Quyền tước, tài năng được dùng đúng chỗ.'], ['Phong Cáo, Thai Phụ, Đường Phù', 'Bằng sắc, công trạng. Yếu hơn Quốc Ấn, Đường Phù kém nhất.'],
      ['Tiền Cái hậu Mã', 'Cung Quan trước có Hoa Cái, sau có Thiên Mã: lọng và ngựa theo chầu. Nên ở cung ban ngày.'], ['Quan Đới', 'Cái đai của người có chức. Chức có thể cao.'],
      ['Tướng Quân', 'Võ, cầm quân cấp nhỏ. Cùng hoặc chiếu Thiên Tướng thì là võ quan cao cấp. Can đảm, xung phong, nhiều sáng kiến, có khi quá nhiều nên lệch đường lối. Tự phụ, gặp sao xấu dễ nguy.']
    ] },
    { t: 'h3', x: 'Bạch Hổ và những bạn đồng hành' },
    { t: 'table', head: ['Bộ', 'Nghĩa'], rows: [
      ['Hổ, Tấu Thư', 'Hổ đội hòm sắt: được tín nhiệm, nhất là ở Dần. Hùng biện, giỏi vận động quần chúng.'], ['Hổ, Phi Liêm ở Dần', 'Thăng tiến dễ, nhất là ngành võ. Tháo vát như Thiên Mã.'],
      ['Tang, Hổ đắc ở Dần', 'Giỏi, quyền biến, lý luận. Hợp chính trị, ngoại giao, tư pháp, sư phạm. Có khí phách chỉ huy.'], ['Hổ, Kình hay Hình', 'Chí khí, mưu lược cả văn lẫn võ.'], ['Hổ, Long Phượng Cái', 'Hiển đạt về danh, sự nghiệp, khoa giáp.']
    ] },
    { t: 'h', x: '2. Sao cho tài năng', i: 'brain' },
    { t: 'kv', items: [
      ['Thiên Mã', 'Tháo vát, đa năng, từng trải, rất cần cho công danh và việc lưu động. Đẹp khi đi cùng Tử Phủ, Nhật Nguyệt, Lộc Tồn, Hỏa Linh, Thiên Tướng, Khốc Khách. Phải **hợp mạng**: Mã ở Dần với mạng Mộc, ở Tỵ với mạng Hỏa, ở Thân với mạng Kim, ở Hợi với mạng Thủy. Khắc mạng thì kém.'],
      ['Lộc Tồn', 'Tài tổ chức, thích ứng, lúc cương lúc nhu. Cùng Thiên Mã: người khai sơn phá thạch, dựng cơ sở. Hợp kinh doanh, quản trị ngân sách vì tiết kiệm, có quy tắc. Cùng Hóa Lộc: chuyên đoán, độc quyền. Gặp Tuần Triệt hay sát tinh: mất cơ hội, bị dùng không đúng chỗ.'],
      ['Khôi, Việt', 'Tài xuất chúng, uy tín, nhờ học vấn và tính cao thượng. Miễn không gặp Tuần Triệt, Hóa Kỵ.'], ['Khốc, Hư ở Tý Ngọ', 'Chí lớn, hùng biện, khiếu chính trị, đặc biệt về hậu vận. Khốc Hình Mã: hiển đạt võ nghiệp, nhất là ở Dần, Tỵ. Khốc Hư cùng Sát hay Phá đắc: quyền cao, uy danh lừng lẫy.']
    ] },
    { t: 'h', x: '3. Sao cho thời thế', i: 'clock' },
    { t: 'kv', items: [
      ['Ân Quang, Thiên Quý', 'Được tín nhiệm, nâng đỡ, và xứng đáng với sự tín nhiệm ấy. Gặp thời, làm đúng khiếu, vui trong nghề. Tốt ở Mệnh, Quan, Thân, Di.'], ['Thanh Long cùng Lưu Hà hay Hóa Kỵ', 'Vận may lớn, không cần cầu cạnh. Thanh Long gặp Long Đức ở Thìn: hai rồng ở cung rồng.'],
      ['Tràng Sinh, Đế Vượng', 'Công danh dồi dào, nhiều sáng kiến, được giao nhiều việc.'], ['Thiên Mã, Tràng Sinh', 'Gặp vận hội, có lợi về tiền. Ở Hợi thì kém hay.'], ['Đào Hoa, Hồng Loan', 'Ở Quan rất hợp: tuổi trẻ tài cao, nhẹ bước thang mây.']
    ] },
    { t: 'h', x: '4. Sao cho người giúp', i: 'users' },
    { t: 'kv', items: [
      ['Tả Phù, Hữu Bật', 'Đồng sự giúp, khéo giao tế, được lòng người trên. Tả là văn tinh nên hợp Tử Phủ. Hữu chiếu Tử Phủ tốt hơn cùng cung. Không nên đi với sát tinh.'], ['Thiên Quan, Thiên Phúc', 'Ân nhân, bạn bè, người ủng hộ.'],
      ['Tướng Quân, Phá Quân, Phục Binh', 'Gặp Thiên Tướng ở Quan: tướng có quân.'], ['Binh Hình Tướng Ấn', 'Cộng sự đắc lực, trợ uy cho võ cách.']
    ] },
    { t: 'h', x: '5. Sát tinh trong võ cách', i: 'shield' },
    { t: 'table', head: ['Sát tinh', 'Gặp chính tinh', 'Kết quả'], rows: [
      ['Đắc', 'Sát Phá Liêm Tham đắc', 'Hiển đạt thời loạn, có danh có lợi, phát nhanh tàn nhanh'], ['Đắc', 'Vũ Tướng đắc', 'Toàn mỹ, bền suốt đời'], ['Đắc', 'Chính tinh hãm', 'Vẫn chức nhỏ, lên xuống thất thường'],
      ['Hãm', 'Chính tinh hãm', 'Khó tiến, càng tung hoành càng gặp họa'], ['Hãm', 'Sát Phá Liêm Tham sáng', 'Chức khá cao, thiếu người dưới giỏi'], ['Hãm', 'Vũ Tướng đắc', 'Có uy danh, khắc phục được trở ngại, mưu gian']
    ] },
    { t: 'h3', x: 'Địa Không, Địa Kiếp' },
    { t: 'p', x: 'Chỉ lợi khi **đắc** và trong võ cách: bộc phát rất nhanh thời loạn, nhưng cực nhọc, nguy hiểm, hiển đạt một thời. Cần Tướng Quân, Thiên Mã, Binh Hình Tướng Ấn trợ lực, thiếu thì là tài năng cô độc. Hoạnh phát rồi khó tránh hoạnh tán, trừ khi đi với Vũ Tướng đắc, rất hiếm. Hãm thì gian truân, nguy đến tính mạng, bệnh nặng, tai họa binh lửa. Có ba ngoại lệ khi hãm:' },
    { t: 'ul', items: ['Cùng **Vũ Tướng đắc**: nhiều trở lực nhưng vượt được, sự nghiệp lớn.', 'Cùng **Tử Phủ sáng, Cự Nhật hay Cơ Nguyệt Đồng Lương đắc**: tài quan lớn mà bất trắc, có người trên đỡ, thiếu người dưới giúp.', 'Cùng **Sát Phá Liêm Tham đắc**: công danh cao mà bất đắc chí, thuộc hạ bất tài, tham nhũng.'] },
    { t: 'h3', x: 'Kình Dương, Đà La' },
    { t: 'p', x: 'Hay khi miếu ở Thìn Tuất Sửu Mùi (Đà còn đắc thêm ở Hợi): cương nghị, quả cảm, có tài và được dùng. Thêm Hỏa Linh đắc thì khét tiếng binh nghiệp. Thêm Tướng Quân, Thiên Mã, Khoa Quyền Lộc thì bách chiến bách thắng. Gặp Không Kiếp Hình Kỵ thì tài giỏi mà nhiều hung họa. Hãm thì bướng, liều, làm mà không được hưởng, dễ tù, thương tật.' },
    { t: 'ul', items: ['**Kình ở Ngọ** rất hiểm, phải có Tướng, Mã, Khoa Quyền Lộc mới hiển đạt.', '**Đà La ở Dần Thân**, khi Mệnh hay Quan vô chính diệu, là cách quý hiển cả văn lẫn võ. Gặp Tuần Triệt thì mất hết.'] },
    { t: 'note', tone: 'info', x: 'Về chỗ đắc thêm của Đà La, trang này in là Tý và Hợi. Bảng đắc hãm ở trang 73–74 ghi Tỵ và Hợi, nên “Tý” có lẽ in nhầm.' },
    { t: 'h3', x: 'Hỏa Tinh, Linh Tinh' },
    { t: 'p', x: 'Đắc ở các cung ban ngày, nhất là cùng Tham miếu: tài năng, uy danh, hợp binh nghiệp. Hãm thì công danh chậm, hay tai nạn, bôn ba. Hai ngoại lệ khi hãm: ở **Sửu Mùi cùng Tham Vũ Việt** thì võ cách hiển hách, nhất là hậu vận (kỵ Không Kiếp). Ở **Hợi cùng Tuyệt, có Tham Hình chiếu** cũng vang danh.' },
    { t: 'h', x: 'Những sao phá công danh', i: 'alert' },
    { t: 'kv', items: [
      ['Kiếp Sát', 'Xuống tay mạnh, cực đoan, nóng, không chịu được bất công. Ở Quan dễ gặp họa, nhiều kẻ thù. Thêm hung tinh thì dễ thành phiến loạn, cướp bóc.'],
      ['Thiên Không', '**Rất kỵ** ở Quan. Khó thăng, lên chậm xuống nhanh, bị ganh ghét, hay làm hỏng việc, và chính mình cũng dễ ganh ghét, đâm thọt.'], ['Phục Binh', 'Bị hại ngầm, hoặc mình hại ngầm người khác, hoặc cả hai.'],
      ['Hóa Kỵ', 'Ganh tỵ, gièm pha, vạ miệng. Hãm thì nông nổi, xu thời, ai mạnh thì theo. Đắc ở Thìn Tuất Sửu Mùi thì muốn thay cũ đổi mới, dễ thành công nếu có cát tinh.'],
      ['Thiên Hình', 'Đắc ở Dần Thân Mão Dậu: giỏi quân sự, hoặc là thẩm phán, luật sư công minh. Thêm Thiên Y là bác sĩ mổ, châm cứu. Nguyên tắc, liêm chính, kỹ lưỡng. Cùng Binh, Tướng, Ấn: võ cách tham mưu. Hãm thì hay bị tố cáo, điều tra. Gặp Tuần Triệt có thể bị giáng, cách chức, kiện tụng.']
    ] },
    { t: 'h', x: 'Sát tinh trong văn cách', i: 'pen' },
    { t: 'p', x: 'Tử Phủ, Cự Nhật, Cơ Nguyệt Đồng Lương phải **né sát tinh** mới hiển đạt. Gặp thì phải cạnh tranh, đấu trí, gian nan, có khi nguy hiểm. Chính tinh phải đắc trở lên mới thắng nổi. Nếu cũng hãm thì công danh không ra gì mà còn nguy đến thân.' }
  ],
  remember: ['Quyền, tài, thời, người giúp, kẻ phá.', 'Thiên Mã phải hợp mạng.', 'Sát tinh đắc hợp võ, kỵ văn.', 'Thiên Không, Kiếp Sát rất kỵ ở Quan.']
}

export default lesson
