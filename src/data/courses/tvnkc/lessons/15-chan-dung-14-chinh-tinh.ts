import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'chan-dung-14-chinh-tinh',
  title: 'Chân dung 14 chính tinh', sub: 'Mỗi sao chủ về gì, khi sáng khi tối ra sao, là nhân vật nào', i: 'users', min: 16,
  goals: ['Nói được nét chính của từng sao khi sáng và khi hãm.', 'Nhớ mỗi sao qua một “nhân vật” trong bộ máy quốc gia.', 'Biết nhóm sao dương hợp “võ”, nhóm sao âm hợp “văn”.'],
  blocks: [
    { t: 'lead', x: 'Bảng tóm tắt trong bài này nên **học thuộc dần**: chỉ vài chữ mỗi sao nhưng cô đọng tính chất cơ bản nhất. Phần chi tiết đã có ở [Từ điển sao](#/tra-cuu).' },
    { t: 'note', tone: 'key', x: 'Sao càng sáng càng tốt. Theo thứ tự: miếu, vượng, đắc, bình hòa, hãm. Riêng hãm thì chỉ giảm tốt hay thành xấu là **tùy sao**.' },

    { t: 'h', x: 'Tử Phủ Vũ Tướng', i: 'crown' },
    { t: 'table', head: ['Sao', 'Chủ về', 'Sáng', 'Tối hoặc bị phá'], rows: [
      ['**Tử Vi** (âm Thổ)', 'Vua. Chủ quan lộc. Tôn quý, phúc, lộc, thọ, giải ách.', 'Chính trực, tốt bụng. Đóng ở đâu tốt cho ở đó.', 'Không có hãm. Đắc hay bình hòa thì kém tốt, không xấu.'],
      ['**Thiên Phủ** (dương Thổ)', 'Kho tiền. Chủ tài bạch, điền trạch, quan lộc. Phú, quý, thọ.', 'Khoan hòa, nhân hậu, mưu trí. Kho tiền đầy.', 'Không có hãm. Kỵ Tuần, Triệt, Không, Kiếp: gặp thì hầu như chẳng còn gì tốt, nhưng không thành hung.'],
      ['**Vũ Khúc** (âm Kim)', 'Tiền. Chủ tài bạch, hợp nhất là ở hoặc chiếu cung Tài.', 'Giàu có, sung túc. Ở Mệnh: đầu óc kinh doanh giỏi nhưng cô độc, không tin ai.', 'Ít tiền, khắc nghiệt, cô độc, không hợp người thân.'],
      ['**Thiên Tướng** (dương Thủy)', 'Vị tướng. Chủ quan lộc.', 'Thông minh, chính trực, bất khuất, có lòng trắc ẩn, khí tiết. Thích hưởng thụ, háo danh.', 'Kém tốt, có thể hơi xấu. Kỵ **Triệt** (tướng rơi đầu). Kỵ **Thiên Hình hãm** đồng cung: tai ách thảm khốc.']
    ] },
    { t: 'h3', x: 'Họ là ai?' },
    { t: 'ul', items: [
      '**Tử Vi, Tổng thống**: chỉ ban phúc, không gây họa. Có Tử Vi ở Mệnh hay trong tam phương tứ chính thì không có gì đáng lo.',
      '**Thiên Phủ, Phó Tổng thống kiêm Bộ trưởng Tài chính**: phúc tinh thứ hai sau Tử Vi, cần phối hợp chặt với Tử Vi thì quốc gia mới yên. Sáng, không gặp hung sát tinh mạnh, không phạm Tuần Triệt thì kho mới đầy.',
      '**Thiên Tướng, Thừa tướng kiêm Ngoại giao**: phụ tá Thiên Phủ, tiếp xúc và dò tình hình phe đối địch. Cao quý nhưng “cứng” quá, thiếu khéo léo nên dễ gặp trở ngại, dễ chịu oan. Bù lại, gần với tu hành, giác ngộ hơn các sao khác.',
      '**Vũ Khúc, võ quan lo Ngoại vụ và Quốc phòng**: âm Kim nên nặng sát khí, bất lợi cho tình thân. Phú có câu “Vũ Khúc vi quả tú”: ở cung nào dính đến con người thì cung đó cô độc. Ở Bào thì ít anh em, không gần gũi; ở Phối thì vợ chồng không chia sẻ; ở Tử thì hiếm con.'
    ] },

    { t: 'h', x: 'Sát Phá Liêm Tham', i: 'shield' },
    { t: 'table', head: ['Sao', 'Chủ về', 'Sáng', 'Hãm'], rows: [
      ['**Thất Sát** (dương Kim đới Hỏa)', 'Tướng, quyền.', 'Dũng mãnh, cương trực, thẳng thắn, dám nghĩ dám làm.', 'Gian hiểm, xấu, hoặc chịu nhiều sóng gió.'],
      ['**Phá Quân** (âm Thủy)', 'Hao tinh: hao tán, thành bại thất thường.', 'Tốt nhưng thất thường. Không sợ trời không sợ đất như Trương Phi, dám làm dám chịu.', 'Rất xấu: phá, hao.'],
      ['**Liêm Trinh** (âm Hỏa)', 'Quan văn, quyền lực.', 'Ngay thẳng, thanh cao, liêm khiết, can đảm, bộc trực, ruột để ngoài da.', 'Gian hiểm, bay bướm, đào hoa.'],
      ['**Tham Lang** (âm Thủy, có sách ghi âm Mộc đới Thủy)', 'Đào hoa tinh. Chủ họa phúc, dục vọng.', 'Đào hoa, nhiều ham thích, có tham nhưng không đến nỗi xấu.', 'Đào hoa và dục vọng cao, mang tính xấu, dễ nghiện một thứ gì đó.']
    ] },
    { t: 'note', tone: 'info', title: 'Phá Quân ở Mệnh nữ', x: 'Sách xưa cho là không hợp, vì không muốn phụ nữ mạnh mẽ như nam. Ngày nay phụ nữ bản lĩnh mới làm nên việc, nhưng hôn nhân thường không hạnh phúc.' },
    { t: 'h3', x: 'Họ là ai?' },
    { t: 'ul', items: [
      '**Phá Quân, thủ lĩnh phe đối kháng**: cực đoan, quyết liệt, muốn đạp đổ cái cũ rồi xây lại theo ý mình. Không hẳn là phản loạn: thời nay cần sáng tạo, đột phá, Phá Quân sáng lại rất hợp.',
      '**Tham Lang, thuyết khách phe đối kháng**: ứng với giao tế, huyền thuật, tu hành. Sáng thì “tham” theo nghĩa tốt; hãm thì chỉ biết mình không biết người, nghiện ngập.',
      '**Thất Sát, tướng của phe đối kháng**: luôn xung chiếu với Thiên Phủ nên hành động nghiêng về chính phái. Quyết liệt, nóng nảy.',
      '**Liêm Trinh, Tổng trưởng Nội vụ, cận thần của Tử Vi**: trọng quyền lực, cực đoan, **không có con đường giữa**: hoặc thành tựu, hoặc khốn đốn. Sáng vẫn hay mất lòng người.'
    ] },

    { t: 'h', x: 'Cơ Nguyệt Đồng Lương', i: 'lotus' },
    { t: 'table', head: ['Sao', 'Chủ về', 'Sáng', 'Hãm'], rows: [
      ['**Thiên Cơ** (âm Mộc, Đằng Sơn: dương Mộc đới Hỏa)', 'Trí tuệ. Thiện.', 'Thông minh, biết tính toán, mưu trí, quyền biến.', 'Kém tốt, không xấu. Sức suy nghĩ, tính toán giảm.'],
      ['**Thái Âm** (âm Thủy)', 'Giàu có. Chủ tài bạch, điền trạch.', 'Giàu hoặc sung túc. Ở Mệnh thì rất nữ tính: ôn nhu, hòa nhã, kiên trì.', 'Kém tốt: kém sáng suốt, nhu nhược, dễ bị lừa hay dẫn dắt.'],
      ['**Thiên Đồng** (dương Thủy)', 'Thọ, phúc, giải ách.', 'Nhân hậu, ôn hòa, được lòng người, nhiều may mắn. Vẫn hay thay đổi.', 'Thiếu kiên quyết, hay đổi ý, làm không đến nơi đến chốn, dễ thua thiệt.'],
      ['**Thiên Lương** (âm Thổ đới Mộc)', 'Thọ, quý, phúc, giải ách.', 'Hiền lành, nhẫn, mềm mỏng, từ bi. Đóng ở đâu ban phúc cho cung đó.', 'Kém tốt nhưng vẫn còn tốt ít.']
    ] },
    { t: 'h3', x: 'Họ là ai?' },
    { t: 'ul', items: [
      '**Thái Âm, tư lệnh vùng**: thiếu kinh nghiệm, tùy hoàn cảnh mà thể hiện.',
      '**Thiên Lương, quân sư của Thái Âm**: nơi nào có Thiên Lương thì nơi ấy **dễ có họa, nhưng họa đến rồi lại dễ thoát**. Càng sáng càng giải giỏi.',
      '**Thiên Cơ, người cơ mưu cần chỗ dụng võ**: ứng với đổi thay. Xưa cho là hợp nam hơn nữ; nay nam nữ gì có Thiên Cơ sáng cũng tốt vì muốn thành công phải biết nghĩ kỹ và linh động.',
      '**Thiên Đồng, kẻ ngao du bất chấp thời cơ**: dễ gây thiện cảm, nhiều nhân duyên.'
    ] },

    { t: 'h', x: 'Cự Nhật', i: 'mouth' },
    { t: 'table', head: ['Sao', 'Chủ về', 'Sáng', 'Hãm'], rows: [
      ['**Cự Môn** (âm Thủy, Đằng Sơn: âm Thổ đới Thủy)', 'Ám tinh. Cái miệng: thị phi, đa nghi.', 'Có tài ăn nói, hay lý sự mà đúng nên ít ai cãi lại; thông minh, nhận xét tinh vi.', 'Ăn nói vô duyên, cái miệng hại cái thân, hay nhầm, điêu ngoa, đố kỵ, đa nghi.'],
      ['**Thái Dương** (dương Hỏa)', 'Chủ quan lộc. Quý. Còn chỉ con mắt và thần kinh.', 'Chính trực, công bằng, bác ái, nhưng nóng nảy.', 'Kém tốt, không hung; hơi hại cho mắt, tinh thần, dễ nóng trong người.']
    ] },
    { t: 'h3', x: 'Họ là ai?' },
    { t: 'ul', items: [
      '**Cự Môn, kẻ bất mãn với trung ương**: cực đoan, rất cần may mắn mới phát. Dù sáng, thấy chuyện bất bình không dính đến mình cũng lên tiếng, nói đúng mà vẫn mất lòng.',
      '**Thái Dương, trùm địa phương**: nóng, thiếu kiên nhẫn, “cứng quá hóa gãy”. Hãm thì lực bất tòng tâm: muốn nhiều, nghĩ nhiều mà làm chẳng được bao nhiêu nên tự dằn vặt mình.'
    ] },
    { t: 'fig', d: 'orgChart', title: 'Nhớ lại: ai ở phe nào?', wide: true },

    { t: 'h', x: 'Nhóm dương hợp “võ”, nhóm âm hợp “văn”', i: 'yinyang' },
    { t: 'compare', cols: [
      { t: '8 sao dương: Tử Phủ Vũ Tướng, Sát Phá Liêm Tham', i: 'sun', tone: 'red', items: ['Giỏi **thực hành**, mạnh mẽ, nhanh, cương quyết.', 'Hình dung: Trương Phi. Nóng, ào ào, không nói nhiều mà cứ làm, ruột để ngoài da.'] },
      { t: '6 sao âm: Cơ Nguyệt Đồng Lương, Cự Nhật', i: 'moon', tone: 'blue', items: ['Giỏi **lý thuyết**, nói giỏi hơn làm, mềm mỏng, nghĩ cẩn trọng.', 'Hình dung: liễu yếu đào tơ. Lưỡng lự, chậm rãi, từ từ.'] }
    ] },
    { t: 'p', x: 'Trên lá số, sao của hai nhóm **xen kẽ** nhau qua các cung và không bao giờ đứng chung một cung. Tính theo bộ: Sát Phá Tham 100% dương, Tử Phủ Vũ Tướng 60% dương, Cự Nhật 40% dương, Cơ Nguyệt Đồng Lương 100% âm.' },
    { t: 'note', tone: 'info', x: 'Cách chia dương, âm theo nhóm này khác với âm dương ngũ hành riêng của từng sao. Hành của vài sao cũng không thống nhất giữa các sách, nhưng không quá quan trọng vì cách xem ở đây ít dùng đến.' }
  ],
  remember: ['Tử Phủ là phúc, không có hãm; Vũ Khúc là tiền và cô độc; Thiên Tướng kỵ Triệt.', 'Sát Phá Liêm Tham sáng thì dũng, hãm thì hại.', 'Cơ Nguyệt Đồng Lương hãm chỉ mất tốt; Thiên Lương hãm vẫn còn tốt ít.', 'Cự Môn là cái miệng; Thái Dương là con mắt và thần kinh.', '8 sao dương hợp võ, 6 sao âm hợp văn.']
}

export default lesson
