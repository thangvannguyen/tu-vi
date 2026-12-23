import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'ba-vong-nang-cao',
  title: 'Ba vòng sao: Trời, Đất và Người', sub: 'Thái Tuế, Tràng Sinh, Lộc Tồn ở Mệnh và Thân', i: 'cycle', min: 15,
  goals: ['Đọc 12 sao vòng Thái Tuế ở Mệnh, Thân.', 'Biết 12 sao Tràng Sinh khi đóng Mệnh.', 'Thuộc nghĩa 12 sao vòng Bác Sĩ.'],
  blocks: [
    { t: 'lead', x: 'Cung nào cũng có ba sao của ba vòng này, nên chúng là phần cốt lõi của mỗi cung.' },
    { t: 'cards', cols: 3, items: [
      { t: 'Lộc Tồn (Bác Sĩ): Trời', i: 'sun', tone: 'gold', x: 'An theo **Can** năm. Mức thụ hưởng trời định, như phần cha cho.' },
      { t: 'Thái Tuế: Đất', i: 'moon', tone: 'jade', x: 'An theo **Chi** năm. Tư cách, tính tình, giá trị thật của mình, như phần mẹ nuôi dưỡng.' },
      { t: 'Tràng Sinh: Người', i: 'user', tone: 'blue', x: 'An theo **Cục**, từ nạp âm của cung Mệnh. Phần do chính mình hành động.' }
    ] },
    { t: 'p', x: 'Tử Vi thuộc Dịch, gốc là âm dương ngũ hành, sao không có 2 vòng hay 5 vòng mà lại có 3? Vì đây là **Tam Tài** Thiên, Địa, Nhân: kết quả cuối cùng là trời định cộng với người làm.' },
    { t: 'h', x: 'Vòng Thái Tuế: quan trọng nhất', i: 'users' },
    { t: 'p', x: 'Cho biết phẩm hạnh và chu kỳ thăng trầm. Khi xem đại hạn, vòng này là [[thiên thời]], chiếm khoảng 60%. Đây cũng là vòng duy nhất **luôn an thuận**, không kể nam nữ âm dương.' },
    { t: 'fig', d: 'ring', o: { ring: 'thaiTue' }, title: 'Bấm để xem từng sao' },
    { t: 'table', head: ['Nhóm', 'Ba sao', 'Con người'], rows: [
      ['**Chính phái**', 'Thái Tuế, Quan Phù, Bạch Hổ', 'Tốt nhất. Chính trực, muốn giúp người, thường thuận lợi và làm nên việc, mức độ còn tùy Mệnh Thân Phúc và hạn.'],
      ['**Tả phái**', 'Tuế Phá, Điếu Khách, Tang Môn', 'Hay bất mãn, hay gặp chuyện không vừa lòng.'],
      ['**Thiên hữu**', 'Thiếu Âm, Long Đức, Trực Phù', 'Thua thiệt, nhu nhược, hay bị lợi dụng.'],
      ['**Thiên tả**', 'Thiếu Dương, Tử Phù, Phúc Đức', 'Khôn vặt, hay lấn lướt người khác. Vì vậy luôn có Thiên Không kèm Thiếu Dương: lấn quá rồi cũng hoàn không. Giữ bổn phận, tích đức thì còn.']
    ] },
    { t: 'note', tone: 'quote', title: 'Tác giả thuộc nhóm thiên hữu', x: 'Có Long Đức ở Mệnh, tôi thấy “nhu nhược” chưa đúng, đúng hơn là không muốn hơn thua, sẵn sàng nhường. “Bị lợi dụng” nên sửa là “nhường người một bước”. Bon chen cũng chẳng bằng ai, chịu tu tâm dưỡng tính thì mọi chuyện lại thuận.' },
    { t: 'table', head: ['Sao ở Mệnh', 'Tính người'], rows: [
      ['Thái Tuế', 'Đầy tự hào, thấy mình có sứ mệnh. Cô độc, ít tri kỷ.'],
      ['Quan Phù', 'Làm việc chính đáng, thận trọng, khôn khéo, biết tiến thoái, giỏi lý luận, thuyết phục bằng tư tưởng chính phái.'],
      ['Bạch Hổ', 'Gắng làm điều chính đáng bằng mọi giá, nói thật nói thẳng. Hổ đắc thì lời nói có uy.'],
      ['Thiếu Dương', 'Sáng suốt hơn người nhưng dễ sa hố, cần nghị lực lớn. Có Hồng Loan thì quên mình vì đời. Có Đào Hoa thì ích kỷ. Cùng Thiên Không ở Tứ Mộ thì hay ít dở nhiều.'],
      ['Tử Phù', 'Hơn người mà hay kẹt vì thiếu đạo đức.'],
      ['Phúc Đức', 'Sáng suốt mà giữ được chữ đức. Phải có đức mới đạt ý nguyện.'],
      ['Tuế Phá', 'Bất mãn, muốn quật ngược. Có thể làm nên việc phi thường nếu Thân có vài yếu tố tốt.'],
      ['Điếu Khách', 'Bất mãn, hay phân trần, dùng lời lẽ thuyết phục.'],
      ['Tang Môn', 'Bất mãn mà lo toan, tính toán, không thích đùa, đa nghi.'],
      ['Trực Phù', 'Chịu nhiều thiệt thòi, không được trả công xứng đáng.'],
      ['Thiếu Âm', 'Quá hiền, quá rộng rãi, dễ nhầm, cả tin, nhiều khi tự lừa mình.'],
      ['Long Đức', 'Thua thiệt mà biết tu, hiền hậu, an phận.']
    ] },
    { t: 'h', x: 'So tuổi, Mệnh và Thân', i: 'scale' },
    { t: 'kv', items: [
      ['Tam hợp tuổi (vòng Thái Tuế)', 'Chính mình.'], ['Tam hợp cung Mệnh', 'Tư tưởng, và người khác đối với mình.'], ['Tam hợp cung Thân', 'Hành động của mình.']
    ] },
    { t: 'table', head: ['Mệnh ở', 'Thân ở', 'Đọc là'], rows: [
      ['Thái Tuế, Quan Phù, Bạch Hổ', 'Tang Môn, Tuế Phá, Điếu Khách', 'Nói hay làm dở, dễ thành ngụy quân tử: tư tưởng cao mà việc làm vấp nhiều bất mãn.'],
      ['Tang Môn, Tuế Phá, Điếu Khách', 'Thái Tuế, Quan Phù, Bạch Hổ', 'Hay phàn nàn nhưng hành động rất đàng hoàng.'],
      ['Tang Môn, Tuế Phá, Điếu Khách', '–', 'Tam hợp Mệnh khắc tam hợp tuổi: mình bị chèn ép, nhiều trở ngại.']
    ] },
    { t: 'note', tone: 'tip', x: 'Sinh **giờ dương** thì Mệnh và Thân tam hợp nhau: nghĩ và làm một hướng, không xung khắc.' },
    { t: 'h', x: 'Thái Tuế trong vận', i: 'calendar' },
    { t: 'table', head: ['Sao', 'Đại vận 10 năm', 'Tiểu vận 1 năm'], rows: [
      ['Thái Tuế', 'Đắc thời chính đáng', 'Phòng thiệt thòi'],
      ['Quan Phù', 'Đắc thời trong tính toán', 'Phòng thị phi'],
      ['Bạch Hổ', 'Đắc thời trong vất vả làm việc', 'Phòng ốm đau, tai nạn']
    ], cap: 'Cùng vòng Thái Tuế: đại vận gặp thì tốt, tiểu vận gặp lại không tốt.' },
    { t: 'h', x: 'Vòng Tràng Sinh ở Mệnh', i: 'seed' },
    { t: 'p', x: 'Nói về sức sống của mình. Chỉ xét **một sao** đóng ngay cung đang xem, không xét tam phương tứ chính. Xem hạn cũng vậy. Cụ Thiên Lương so hành của cung và của sao này với bản mệnh, nhưng gốc vẫn là tên sao.' },
    { t: 'fig', d: 'ring', o: { ring: 'truongSinh' }, title: '12 chặng, từ Tràng Sinh đến Dưỡng' },
    { t: 'table', head: ['Sao', 'Hành', 'Chặng', 'Ở Mệnh'], rows: [
      ['Tràng Sinh', 'Thủy', 'Khôn lớn', 'Khỏe, ít tai nạn, ra đời đã ở bậc khá.'],
      ['Mộc Dục', 'Thủy', 'Dậy thì', 'Nhiều hy vọng để tiến lên.'],
      ['Quan Đới', 'Kim', 'Sự nghiệp', 'Tốt, học hành đỗ đạt.'],
      ['Lâm Quan', 'Kim', 'Hãnh diện', 'Tốt, ra làm quan.'],
      ['Đế Vượng', 'Kim', 'Oanh liệt', 'Trạng thái tốt nhất đời.'],
      ['Suy', 'Thổ, Kim hay Thủy', 'Suy nhược', 'Giảm sau khi đã lên cao. Còn xét yếu tố khác.'],
      ['Bệnh', 'Thổ hay Hỏa', 'Tàn tạ', 'Suy kém hoặc bệnh hoạn.'],
      ['Tử', 'Thổ hay Thủy', 'Mãn kiếp', 'Thấy đời không nghĩa lý, suy kém nhiều.'],
      ['Mộ', 'Thổ', 'Chôn vùi', 'Ở yên không vùng dậy. Chọn ở ẩn, theo Đạo thì đó là hạnh phúc.'],
      ['Tuyệt', 'Hỏa hay Thổ', 'Đứt đoạn', 'Sống trong bóng tối, ít ai biết. Theo Đạo thì không xấu.'],
      ['Thai', 'Thổ', 'Tái sinh', 'Hé mầm. Nếu đóng trong tam hợp tuổi thì rất hay.'],
      ['Dưỡng', 'Mộc', 'Bồi đắp', 'Hợp tu tâm dưỡng tính. Không phải nghĩa là có cha nuôi.']
    ], cap: 'Chỗ ghi nhiều hành là do các cụ Thiên Lương, Việt Viêm Tử, Vân Đằng Thái Thứ Lang không thống nhất.' },
    { t: 'h', x: 'Vòng Bác Sĩ (Lộc Tồn)', i: 'c_quan' },
    { t: 'p', x: 'Bắt đầu từ Bác Sĩ, sao luôn đồng cung với Lộc Tồn. Dương nam âm nữ đi thuận, âm nam dương nữ đi nghịch, giống vòng Tràng Sinh.' },
    { t: 'quote', x: 'Bác Sĩ thông minh, Lực Sĩ quyền / Thanh Long hỉ khí, Tiểu Hao tiền / Tướng Quân uy vũ, Tấu Thư phúc / Phi Liêm khẩu thiệt, Hỷ Thần diên / Bệnh Phù bệnh tật, Hao phá sản / Phục Binh, Quan Phủ lắm chuyện phiền.' },
    { t: 'fig', d: 'ring', o: { ring: 'bacSi' }, title: '12 sao vòng Bác Sĩ' },
    { t: 'kv', items: [
      ['Bác Sĩ', 'Thông minh, có quyền, học cao.'], ['Lực Sĩ', 'Quyền thế, mạnh mẽ.'], ['Thanh Long', 'Vui mừng, có tài lộc, đổi hạn xấu thành tốt.'], ['Tiểu Hao', 'Hao tốn ít.'],
      ['Tướng Quân', 'Võ tướng, oai quyền.'], ['Tấu Thư', 'Hay chữ, việc văn phòng.'], ['Phi Liêm', 'Hình sát, cô đơn.'], ['Hỷ Thần', 'Vui mừng, lợi cưới hỏi. Chữ “diên” có tài liệu giải là lừng khừng, tác giả chưa kiểm chứng.'],
      ['Bệnh Phù', 'Bệnh tật, tai họa.'], ['Đại Hao', 'Hao tốn nhiều, tán gia bại sản.'], ['Phục Binh', 'Mắc mưu, bị làm hại.'], ['Quan Phủ', 'Hình thương, kiện cáo.']
    ] },
    { t: 'table', head: ['Thế tam hợp', 'Tư thế'], rows: [
      ['Lộc Tồn (Bác Sĩ), Tướng Quân, Bệnh Phù', 'Quang minh, nhân hậu, hiên ngang. Dù suy tàn vẫn giữ được danh dự hơn người.'],
      ['Kình Dương (Lực Sĩ), Tấu Thư, Đại Hao', 'Ăn no vác nặng, cố học hỏi cũng không đi đến đâu. Có sức mà kiêu căng, lạm dụng thì khó tránh suy sụp.'],
      ['Đà La (Quan Phủ), Hỷ Thần, Tiểu Hao', 'Lầm lì, ra vẻ hào phóng mà chỉ nhỏ nhoi, bị đàm tiếu. Chịu hy sinh trước thì được đền bù đúng mức.'],
      ['Thanh Long, Phi Liêm, Phục Binh', 'Gặp vận may, làm như vũ bão, nhưng chỉ nhất thời. Hưởng mà không xây thêm, không giúp đời thì sớm muộn cũng nguy.']
    ], cap: 'Áp dụng cho tam hợp Mệnh để biết tính tình, tam hợp Thân để biết hành động.' },
    { t: 'h', x: 'Phần của mình là chữ Đức', i: 'heart' },
    { t: 'p', x: 'Ba vòng này giống Mệnh và Thân, tóm lại bằng hai sao **Thiên Thọ, Thiên Tài**. Ví dụ Thiên Tài ở Phối, Thiên Thọ ở Phúc: tích phúc thì bạn đời được tốt đẹp, tiêu hao phúc thì bạn đời gặp chuyện xấu hoặc gây chuyện xấu cho mình.' },
    { t: 'p', x: 'Sống thuận Đạo thì **Thiên Quan, Thiên Phúc** phát huy, che chở. Sống nghịch thì **Thiên Thương, Thiên Sứ** ra tay dạy dỗ.' }
  ],
  remember: ['Lộc Tồn: Trời. Thái Tuế: Đất. Tràng Sinh: Người.', 'Mệnh là cách nghĩ, Thân là cách làm.', 'Đại vận Thái Tuế tốt, tiểu vận Thái Tuế phải phòng.', 'Tràng Sinh chỉ xét một sao tại cung.']
}

export default lesson
