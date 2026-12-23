import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'doc-cau-phu',
  title: 'Đọc câu phú mà không bị câu phú dắt', sub: 'Tách sao, tìm điều kiện, rồi mới tin', i: 'quote', min: 16,
  goals: ['Tách một câu phú thành sao, cung và điều kiện.', 'Hiểu bốn câu nổi tiếng đã bị hiểu sai ra sao.', 'Biết khi nào phải bỏ một câu phú.'],
  blocks: [
    { t: 'lead', x: 'Câu phú là câu vè để nhớ. Vì ngắn nên nó **bỏ bớt điều kiện**. Hiểu cái lý phía sau thì dùng được, thuộc suông thì dễ dọa mình.' },
    { t: 'h', x: 'Ba câu hỏi cho mỗi câu phú', i: 'steps' },
    { t: 'steps', items: [
      { t: 'Sao nào, ở cung nào?', x: 'Nhật là Thái Dương, Đế là Tử Vi, Ấm là Thiên Lương, Ám là Cự Môn, Nhẫn là Kình Dương.' },
      { t: 'Vì sao lại thế?', x: 'Tìm lý: hành sinh khắc, sáng tối, tính chất sao.' },
      { t: 'Lá số này có đủ điều kiện không?', x: 'Độ sáng, Tuần Triệt, đủ bộ, tuổi hợp.' }
    ] },
    { t: 'example', i: 'pen', title: 'Tập với một câu', x: ['“Thiên Đồng nhập Mệnh, hoán cải vô thường.”', 'Sao: Thiên Đồng ở Mệnh. Lý: Đồng thuộc Thủy, nước chảy không đứng yên.', 'Đọc: hay đổi ý, đổi việc. Sáng thì là linh hoạt, hãm thì là thiếu bền.'] },
    { t: 'h', x: 'Những câu nói điều tốt', i: 'check' },
    { t: 'table', head: ['Câu phú', 'Nghĩa'], rows: [
      ['Phụ Bật giáp Đế, phúc lai lâm', 'Tử Vi ở Mệnh, Tả Hữu hai bên: có người đỡ.'],
      ['Tả Hữu đồng cung, tôn cư vạn thừa', 'Tả Hữu cùng cung ở Mệnh: được nhiều người giúp mà lên.'],
      ['Văn Xương, Vũ Khúc ư Mệnh Thân, văn vũ kiêm bị', 'Có cả văn lẫn võ, làm được nhiều việc.'],
      ['Dần Thân tối hỷ Đồng Lương hội', 'Đồng Lương ở Dần, Thân là đẹp.'],
      ['Khoa minh Lộc ám, liệt vị tam thai', 'Hóa Khoa thủ, Lộc nhị hợp: có danh lại có chỗ dựa.'],
      ['Quyền Lộc trùng phùng, tài quan song mỹ', 'Quyền và Lộc gặp nhau: tiền và việc cùng tốt.'],
      ['Sao Mộ, Hóa Lộc một nơi, thật là tiền của chào mời tận tay', 'Lộc được cất trong kho.'],
      ['Việt thường nhờ bạn, Khôi thường gặp sang', 'Ở cung Di: Việt nhờ bạn bè, Khôi gặp người có vị trí.']
    ] },
    { t: 'h', x: 'Những câu nhắc cẩn thận', i: 'alert' },
    { t: 'table', head: ['Câu phú', 'Đọc cho đúng'], rows: [
      ['Đế lạc nhàn cung, gia Xương Khúc đa ngôn', 'Tử Vi bình hòa thêm Xương Khúc: hay nói quá. Giữ lời.'],
      ['Thiên Phủ tối kỵ Không tinh', 'Kho sợ trống. Có Thanh Long thì đỡ.'],
      ['Lộc phùng xung phá, cát xứ tàng hung', 'Lộc gặp sát tinh: trong cái được có cái mất.'],
      ['Quyền Lộc trùng trùng, sát tấu hữu hư dự', 'Nhiều sát tinh thì danh to mà thực nhỏ.'],
      ['Văn Khúc, Cự Môn, táng chí', 'Nói giỏi mà làm ít. Chọn một việc rồi làm xong.']
    ] },
    { t: 'h', x: 'Khi nào nên bỏ một câu?', i: 'ban' },
    { t: 'ul', items: ['Câu chỉ nêu một sao mà kết luận cả đời.', 'Câu phán về chết chóc, tù tội, tàn tật.', 'Câu chê phẩm hạnh phụ nữ. Đó là quan niệm của một thời.', 'Câu mà chính bạn đã thấy nhiều người thật không đúng.'] },
    { t: 'h', x: 'Bốn câu phú, mổ ra từng câu', i: 'eye' },
    { t: 'h3', x: 'Tử Phá mộ cung, bất trung bất hiếu' },
    { t: 'p', x: 'Xưa, ai đi ngược truyền thống đều bị coi là bất trung bất hiếu. Tử Phá ở Sửu Mùi cho thấy **khuynh hướng đi ngược số đông**: thời ổn định khó đắc ý, thời loạn dễ đắc ý, đúng thì thành anh hùng, sai thì thành du đãng. Người này không ép mình làm điều không muốn, khó nghe lời ai, và tự chịu trách nhiệm. Nghiêng về tà hay chánh thì xem vòng Thái Tuế, các sao Đức, các sao chính trực.' },
    { t: 'p', x: 'Câu này cũng có thể áp vào Mệnh ở Tuất có Phá Quân, Tử Vi ở Thìn chiếu, và ngược lại, mà phú không nói rõ. Xét độ sáng: ở Sửu Mùi thì Tử đắc, Phá vượng, Phá thắng nên dễ nổi loạn. Ở Thìn Tuất thì Tử vượng, Phá đắc, Phá bị kìm.' },
    { t: 'h3', x: 'Trai bất nhân Phá Quân Thìn Tuất' },
    { t: 'p', x: 'Đằng Sơn giải thích: Quan có Tham Lang ở Dần Thân nên hay gặp trở ngại, Tài có Thất Sát miếu nên kiếm tiền ít nghĩ đến hậu quả cho người khác. Còn nữ thì cung Phu có Liêm Trinh miếu, chồng kiềm lại. Tác giả không thấy phần giải thích cho nữ thuyết phục: chính tác giả là nữ có Phá Quân ở Thìn Tuất, không chồng, mà không hề bất nhân. Có lẽ chữ ấy chỉ cái tính **cương quá dễ mất lòng**. Có nhiều sao Đức, đắc vòng Thái Tuế hay chính tinh sáng thì càng không bất nhân được.' },
    { t: 'h3', x: 'Gái bạc tình Tham Sát Dần Thân' },
    { t: 'table', head: ['Nữ Mệnh Dần Thân', 'Các cung khác', 'Vì sao bị nói vậy'], rows: [
      ['Tham Lang', 'Phu có Vũ Phủ, Phúc có Tử Tướng, Quan có Thất Sát miếu, Nô trống', 'Kiêu, vì tham vọng mà dám làm tất cả'], ['Thất Sát', 'Phu có Liêm Tướng yếu, Phúc có Vũ Khúc, Quan có Phá Quân, Tài có Tham Lang', 'Dứt khoát, ngoài hiền trong lạnh']
    ] },
    { t: 'h3', x: 'Hai câu cãi nhau về Lộc Tồn' },
    { t: 'compare', cols: [
      { t: 'Lộc Tồn hậu trọng đa y thực', i: 'check', tone: 'jade', items: ['Mệnh có Lộc Tồn thì không lo ăn mặc.'] }, { t: 'Giáp Kình giáp Đà vi khất cái', i: 'alert', tone: 'red', items: ['Mệnh bị Kình Đà kẹp thì làm ăn mày.', 'Nhưng Lộc Tồn **luôn** nằm giữa Kình và Đà.'] }
    ] },
    { t: 'p', x: 'Theo Đằng Sơn, mấu chốt là Lộc Tồn ấy tốt hay xấu: xét Mệnh, Thân, Phúc, Tài và ngũ hành của cung với hành Thổ của Lộc Tồn, với bản mệnh. Còn câu “**Kình Đà giáp Kỵ vi bại cục**” dễ hiểu hơn: Lộc Tồn vốn có tính kỵ, thêm Hóa Kỵ là quá đà.' },
    { t: 'p', x: 'Cũng vì lẽ thái quá, Song Lộc cùng cung không bằng một Lộc ở, một Lộc chiếu. Thuyết khác nói Hóa Lộc hành Mộc khắc Lộc Tồn hành Thổ nên bớt lộc.' },
    { t: 'quote', x: 'Con người có thể vượt thắng quy luật của Tử Vi, nên câu phú chính xác nhất cũng chỉ đúng cho đa số trường hợp.', by: 'Ý của Đằng Sơn' },
    { t: 'example', i: 'eye', title: 'Một câu nghe đáng sợ', x: ['“Tham cư Đoài Chấn, thoát tục vi tăng”: Tử Tham ở Mão Dậu thì đi tu.', 'Đời thật: phần lớn người có cách này vẫn sống bình thường, chỉ là thích yên tĩnh, quan tâm chuyện tinh thần.'] },
    { t: 'p', x: 'Sáu bài sau xếp gần như toàn bộ câu phú trong sách theo từng sao để bạn tra.' },
    { t: 'note', tone: 'tip', title: 'Tự làm sổ câu phú', x: 'Mỗi lần gặp một câu ứng với người thật, ghi lại cả điều kiện. Sau vài chục lá số, bạn có bộ câu phú đáng tin của riêng mình.' }
  ],
  remember: ['Câu phú bỏ bớt điều kiện.', 'Hỏi: sao nào, vì sao, đủ chưa.', 'Bỏ những câu phán bệnh, phán chết, chê người.', 'Tự kiểm bằng lá số thật.']
}

export default lesson
