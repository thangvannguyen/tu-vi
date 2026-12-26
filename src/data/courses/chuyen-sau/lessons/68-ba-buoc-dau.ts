import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'ba-buoc-dau',
  title: 'Bước 1 đến 3: nền, đất và ba vòng sao', sub: 'Những điều nhìn ra trước khi đọc sao', i: 'layers', min: 17,
  goals: ['Chấm nhanh âm dương, Cục, Mệnh, tứ trụ.', 'Tra được Mệnh ở Sinh, Vượng, Bại hay Tuyệt địa.', 'Đọc Mệnh qua ba vòng Thái Tuế, Tràng Sinh, Lộc Tồn.'],
  blocks: [
    { t: 'h', x: 'Bước 1: âm dương, ngũ hành', i: 'yinyang' },
    { t: 'p', x: '**Âm dương thuận lý** là tuổi và cung Mệnh cùng âm hoặc cùng dương. Khi ấy phần lớn sao tốt rơi vào cường cung, trời cho sẵn thuận lợi. **Nghịch lý** không hẳn xấu, nhưng khó lên tột đỉnh và gặp nhiều trở ngại. Biết đủ, buông xả thì đời vẫn ổn.' },
    { t: 'fig', d: 'cucMenh', title: 'Cục với bản mệnh' },
    { t: 'table', head: ['Cục và Mệnh', 'Trạng thái của Mệnh', 'Đánh giá'], rows: [['Cùng hành', 'Vượng', 'Tốt'], ['Cục sinh Mệnh', 'Tướng', 'Tốt'], ['Mệnh sinh Cục', 'Hưu, suy yếu', 'Không tốt'], ['Mệnh khắc Cục', 'Tù, bị bó tay', 'Trung bình'], ['Cục khắc Mệnh', 'Tử', 'Xấu nhất']] },
    { t: 'note', tone: 'info', title: 'Thật ra đang so cái gì?', x: 'Hành bản mệnh là hành của **năm**. Hành của Cục là hành của **tháng** mà cung Mệnh đóng (Mệnh ở Dậu là tháng 8). Năm là chủ nên lấy Mệnh làm gốc.' },
    { t: 'h3', x: 'Bốn trụ: năm, tháng, ngày, giờ' },
    { t: 'ul', items: ['Năm với tháng, ngày với giờ cùng âm hoặc cùng dương thì thuận. Cả bốn trụ cùng dấu là tốt.', 'Nạp âm nối tiếp nhau, năm sinh tháng, tháng sinh ngày, ngày sinh giờ, là rất tốt. Vân Đằng Thái Thứ Lang cho quý nhất là năm Hỏa, tháng Thổ, ngày Kim, giờ Thủy.', 'Mỗi điều tốt cộng 1, xấu trừ 1, trung bình không tính. Tổng càng cao càng thuận.'] },
    { t: 'h', x: 'Bước 2: Mệnh ở đất nào', i: 'c_dien' },
    { t: 'table', head: ['Mạng', 'Sinh địa', 'Vượng địa', 'Bại địa', 'Tuyệt địa'], rows: [
      ['Mộc', 'Hợi (nước lạnh)', 'Dần, Mão', 'Tý (nước nóng)', 'Thân (kim cứng)'], ['Hỏa', 'Dần (cây to khô)', 'Tỵ, Ngọ', 'Mão (cây nhỏ ướt)', 'Hợi (nước lạnh)'], ['Thổ', 'Tỵ (lửa ấm)', 'Thìn Tuất Sửu Mùi', 'Ngọ (lửa nóng)', 'Dần (cây to lớn)'],
      ['Kim', 'Thìn Tuất (đất nóng)', 'Thân, Dậu', 'Sửu Mùi (đất lạnh)', 'Ngọ (lửa nóng)'], ['Thủy', 'Dậu (kim lỏng)', 'Hợi, Tý', 'Thân (kim đặc)', 'Thìn, Tuất']
    ], cap: 'Không thấy cung Mệnh trong dòng của mình thì bỏ qua bước này. Ô Kim ở Ngọ, bản in ghi “đất nóng”, nhưng Ngọ là Hỏa nên đọc là lửa nóng.' },
    { t: 'kv', items: [['Sinh địa', 'Rất tốt.'], ['Vượng địa', 'Nhiều lợi ích.'], ['Bại địa', 'Gặp vận tốt cũng khó bền, trừ khi có chính tinh sinh bản mệnh. Như cành hoa mong manh mà lâu tàn.'], ['Tuyệt địa', 'Đáng lo, cần chính tinh sáng **sinh được bản mệnh**, hoặc Tam Hóa.']] },
    { t: 'table', head: ['Mệnh ở', 'Nghĩa'], rows: [
      ['**Tứ Sinh**: Dần Thân Tỵ Hợi', 'Đất của Thiên Mã, lao nhọc, hay đổi. Dễ bị hoàn cảnh tác động, thường xuyên thay đổi mới phát tài. Nam ở Hợi, nữ ở Dần thì phú quý song toàn. Gặp Mã, Cơ, Nhật, Nguyệt thì càng bận.'],
      ['**Tứ Chính**: Tý Ngọ Mão Dậu', 'Đất của Đào Hoa. Đa đoan, thích giao du, phiêu bạt, tình duyên phức tạp, coi đời như trò chơi.'],
      ['**Tứ Mộ**: Thìn Tuất Sửu Mùi', 'Đất của Cô Quả. Bảo thủ, thẳng, trung thành, vất vả, cô độc, xa quê. Ở Thìn Tuất là La Võng nên hay tìm cách bứt phá, độc đoán, thích đổi mới, biết đi tắt.']
    ] },
    { t: 'h', x: 'Bước 3a: vòng Thái Tuế, thái độ sống', i: 'cycle' },
    { t: 'table', head: ['Tam hợp', 'Từng sao ở Mệnh', 'Nét chung'], rows: [
      ['Thái Tuế, Quan Phù, Bạch Hổ', '**Tuế**: tự hào, thấy mình có sứ mệnh. **Quan Phù**: việc chính đáng, nghĩ kỹ. **Hổ**: gắng làm bằng mọi giá', 'Hào hiệp, gánh việc người khác. Không cần Tam Hóa vẫn phong lưu, bị ghét mà vẫn được nể, đôi khi tự kiêu'],
      ['Thiếu Dương, Tử Phù, Phúc Đức', '**Thiếu Dương**: sáng hơn người. **Tử Phù**: hơn người mà hay bị kẹt. **Phúc Đức**: có đức mới được ý', 'Khôn ngoan, có Thiên Không đi cùng'],
      ['Tuế Phá, Điếu Khách, Tang Môn', '**Tuế Phá**: muốn quật ngược. **Điếu**: hay phân trần, thuyết phục. **Tang**: bất mãn mà vẫn lo toan', 'Hay than, nhiều nghịch cảnh. Có Thiên Mã **cùng hành bản mệnh** thì đủ nghị lực vượt qua'],
      ['Trực Phù, Thiếu Âm, Long Đức', '**Trực Phù**: chịu thiệt, không được trả xứng. **Thiếu Âm**: cả tin. **Long Đức**: vì thua thiệt mà tu', 'Hiền, nhường, làm cho người khác hưởng. Bù lại có Lộc Tồn nhỏ giọt, Hồng Loan tô điểm']
    ] },
    { t: 'ul', items: [
      'Mệnh có Thái Tuế thì Phụ Mẫu có Thiên Không: từ khi sinh mình, cha mẹ làm ăn xuống.', 'Trong tam hợp Thái Tuế mà có **Không Kiếp**, đắc hay hãm đều phá: có tài mà không có thời.', 'Đắc vòng Thái Tuế, **Kình ở Tứ Mộ, Đà ở Tứ Sinh** thì không gây họa mà phát võ. Nữ thì lợi chồng con.', '**Hỏa Linh** trong vòng Thái Tuế: thất bại rất anh hùng, vẫn được kính phục.'
    ] },
    { t: 'h3', x: 'Khi Mệnh có Thiếu Dương, Thiên Không' },
    { t: 'table', head: ['Thiên Không ở', 'Nghĩa'], rows: [['Tứ Chính', 'Khôn, sắc sảo, phải hơn người mới chịu. Ở Mệnh là lấn lướt trong ý nghĩ, ở Thân là bằng hành động'], ['Tứ Mộ', 'Phá tán nhất, thích đạp đổ làm lại theo ý mình. Nhiều hung tinh thì nguy hiểm'], ['Tứ Sinh', 'Có Hồng Loan đi cùng. Khéo tu thì tránh được phiền não']], cap: 'Bản in ghi Tứ Chính là “Tỵ Ngọ Mão Dậu”, đúng ra là Tý Ngọ Mão Dậu.' },
    { t: 'note', tone: 'heart', title: 'Hai điều để ổn với Thiên Không', items: ['**Sống và làm ăn thiện**: sản phẩm không hại người, vật, và tập tu tâm.', '**Có vào thì trích ra cho đi**: Thiên Không là mất mát, cho người khó là cách mất nhẹ nhàng nhất.'] },
    { t: 'p', x: 'Với nhóm Tang Tuế Điếu, tác giả nhắc: cứ bất mãn, tiêu cực thì người bị hại đầu tiên là mình. Với nhóm Trực Phù, chính tác giả thuộc nhóm này và thấy nhường nhịn không phải là thua: “Người nợ ta, Trời trả cho ta”. Xét cung **Thân** cũng vậy, chỉ khác Mệnh là tư tưởng, Thân là hành động.' },
    { t: 'h', x: 'Bước 3b: vòng Tràng Sinh, nhịp sống', i: 'seed' },
    { t: 'table', head: ['Tam hợp ở Mệnh', 'Nghĩa'], rows: [['Tràng Sinh, Đế Vượng, Mộ', 'Sống đàng hoàng ngay thẳng, mồ yên mả đẹp'], ['Mộc Dục, Suy, Tuyệt', 'Sống vội, chạy theo cái bả ở đời, ít để lại dấu tích'], ['Quan Đới, Bệnh, Thai', 'Trải mọi cảnh, lên cao rồi bệnh, thịnh suy như giấc mộng'], ['Lâm Quan, Tử, Dưỡng', 'Đời lên xuống mà vẫn giữ uy tín, giấy rách giữ lề']] },
    { t: 'p', x: 'Mười hai chặng: khôn lớn, dậy thì, sự nghiệp, hãnh diện, oanh liệt, suy nhược, tàn tạ, mãn kiếp, chôn vùi, đứt đoạn, tái sinh, bồi đắp. Năm sao từ Tràng Sinh đến Đế Vượng là **đang lên**. Suy đến Tuyệt là **đang xuống**. Thai, Dưỡng là khá, vì sắp sinh.' },
    { t: 'table', head: ['Mệnh ở', 'Hạn được coi là hạn cuối'], rows: [['Sinh Vượng Mộ', 'Dục Suy Tuyệt'], ['Dục Suy Tuyệt', 'Đới Bệnh Thai'], ['Đới Bệnh Thai', 'Dục Suy Tuyệt'], ['Lâm Tử Dưỡng', 'Gian nan ở Dục Suy Tuyệt, cuối ở Đới Bệnh Thai']], cap: 'Theo Thiên Lương. Tác giả đã kiểm chứng vài trường hợp thấy **sai**, chỉ để tham khảo.' },
    { t: 'h', x: 'Bước 3c: vòng Lộc Tồn, cách hưởng', i: 'c_tai' },
    { t: 'table', head: ['Tam hợp ở Mệnh', 'Nghĩa'], rows: [
      ['Bác Sĩ, Tướng Quân, Bệnh Phù', 'Quang minh, nhân hậu, hiên ngang. Dẫu suy tàn vẫn giữ danh dự hơn người'], ['Lực Sĩ, Tấu Thư, Đại Hao', 'Có Kình Dương. Sức hơn người, cố học mà khó tới đâu. Kiêu căng thì suy sụp'],
      ['Quan Phủ, Hỷ Thần, Tiểu Hao', 'Có Đà La. Lầm lì, ra vẻ hào phóng, hay bị đàm tiếu. Chịu hy sinh trước thì được đền bù'], ['Thanh Long, Phi Liêm, Phục Binh', 'Gặp vận may, làm như vũ bão, nhưng nhất thời. Hưởng mà không xây thêm, không giúp đời thì sớm muộn cũng khốn']
    ] },
    { t: 'note', tone: 'tip', x: 'Sinh **giờ dương** thì Mệnh Thân tam hợp, nghĩ và làm nhất quán. Mệnh đẹp thì Thân cũng đẹp. Mặt trái là Mệnh xấu thì Thân cũng xấu.' }
  ],
  remember: ['Cục khắc Mệnh là xấu nhất.', 'Tuyệt địa cần sao sinh bản mệnh.', 'Thái Tuế: thái độ. Tràng Sinh: nhịp. Lộc Tồn: cách hưởng.', 'Thiên Không: sống thiện và biết cho.']
}

export default lesson
