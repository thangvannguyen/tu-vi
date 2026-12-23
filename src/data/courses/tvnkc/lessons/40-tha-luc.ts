import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tha-luc',
  title: 'Tha lực: đá, phong thủy, bùa chú, cầu nguyện', sub: 'Những thứ hỗ trợ từ bên ngoài, theo trải nghiệm của tác giả', i: 'users', min: 12,
  goals: ['Biết tác giả nói gì về từng loại tha lực.', 'Biết cách cầu nguyện cho phải đạo.', 'Hiểu vì sao tha lực đứng sau tự lực.'],
  blocks: [
    { t: 'lead', x: '**Tự lực** là sức của mình, **tha lực** là sức của người, của vật bên ngoài. Tác giả ước tự lực ảnh hưởng 70%, tha lực 30%. Ta muốn đủ 100% nên vẫn nhờ tha lực, nhưng xếp sau.' },
    { t: 'note', tone: 'info', x: 'Bài này ghi lại niềm tin và trải nghiệm riêng của tác giả, người có kinh doanh đá phong thủy. Phần công dụng chữa bệnh chưa có kiểm chứng y khoa.' },
    { t: 'h', x: 'Đá phong thủy', i: 'sparkle' },
    { t: 'p', x: 'Tác giả đến với đá từ năm 2014, ban đầu cũng khó tin, sau tự dùng và nghe người dùng kể lại nên tin. Theo tác giả, đá nâng năng lượng, bảo vệ, xua khí xấu và làm thông chỗ năng lượng bị nghẽn.' },
    { t: 'table', head: ['Đá', 'Công dụng sách ghi', 'Hợp mạng'], rows: [
      ['Thạch anh tím', 'Số 1 về năng lượng, bảo vệ, bình an', ''],
      ['Thạch anh trắng', 'Khử từ trường xấu từ thiết bị điện tử; đi cùng thạch anh tím thì tăng sức', ''],
      ['Thạch anh hồng', 'Dễ ngủ, dịu nhẹ, tốt cho tim; tình cảm, nhân duyên; giúp trẻ nhỏ ngủ ngoan', ''],
      ['Thạch anh vàng', 'Chiêu tài lộc, như “nhớt bôi trơn”, **không đổi được vận mệnh**', 'Kim, Thủy, Hỏa'],
      ['Đá mắt hổ', 'Năng lượng khá cao, chiêu tài', 'Thổ, Kim, Mộc'],
      ['Hematite', 'Ổn định các vấn đề về máu, huyết áp', '']
    ], cap: 'Tác giả cũng khuyên tắt wifi và để điện thoại cách xa 2 mét khi ngủ.' },
    { t: 'note', tone: 'warn', title: 'Đừng bỏ thuốc', x: 'Sách kể có người huyết áp bất ổn đeo hematite rồi bỏ thuốc. Đừng làm theo: tự ngưng thuốc huyết áp có thể gây đột quỵ. Muốn đeo thì cứ đeo, còn thuốc thì hỏi bác sĩ.' },
    { t: 'h', x: 'Phong thủy', i: 'home' },
    { t: 'p', x: 'Phong là gió, thủy là nước, ý nói **khí**, tức năng lượng. Cốt lõi chỉ có ba chữ: **cân bằng, thông suốt, tươi sạch**.' },
    { t: 'ul', items: [
      'Nhà thoáng, đủ nắng gió ở mức vừa phải, mát, sáng, sạch.',
      'Có chút cây xanh tự nhiên, ví dụ ở ban công.',
      'Nhà vệ sinh khô, thoáng, không mùi.'
    ] },
    { t: 'p', x: 'Mệnh và Vận là nền tảng, phong thủy chỉ hỗ trợ. Vận tốt, tâm tốt, phúc tốt thì tự nhiên những thứ tốt sẽ đến, kể cả căn nhà tốt.' },
    { t: 'h', x: 'Chú', i: 'mouth' },
    { t: 'p', x: 'Trì chú là dùng âm thanh thiêng liêng để cầu xin điều gì đó. Tác giả từng trì chú Đại Bi (bản 84 câu tiếng Phạn), Lục Tự Đại Minh “Om mani padme hum” và Ngũ Bộ Chú.' },
    { t: 'ul', items: [
      'Lòng thành là chính; đọc càng gần âm gốc càng tốt.',
      'Lục Tự Đại Minh ngắn, sáu âm, hợp lúc khẩn cấp; tác giả thấy đuổi âm khí tốt.',
      'Tìm hiểu kỹ câu chú trước khi đọc, kẻo theo nhầm thứ không lành.',
      'Đồ “đã được thầy trì chú”: năng lượng tùy tâm đức người trì và **phai nhanh, chừng một tháng**. Đừng vì thế mà trả giá cao; giữ tâm tốt hoặc tự trì là được.'
    ] },
    { t: 'h', x: 'Bùa', i: 'pen' },
    { t: 'p', x: 'Người vẽ bùa “nạp” năng lượng vào tờ giấy hay đồ vật; tốt xấu tùy người vẽ và bài chú. Tác giả từng mang một lá bùa bình an trong những năm vận xấu nhất, kể rằng đêm đầu người co giật rồi yên, và có lần tránh được xe buýt trong gang tấc.' },
    { t: 'note', tone: 'warn', title: 'Tránh hẳn', x: 'Bùa nói, bùa yêu, bùa yểm hại người. Gieo nhân gì gặt quả nấy, hại người thì cuối cùng mình bị hại lại.' },
    { t: 'quote', x: 'Đức trọng quỷ thần kinh.', by: 'Đức dày thì quỷ thần cũng phải nể. Với tác giả, tâm thiện và phúc đức mới là lá bùa bình an' },
    { t: 'h', x: 'Cầu nguyện', i: 'lotus' },
    { t: 'p', x: 'Theo **luật hấp dẫn**, tha thiết cầu điều gì là tỏa ra năng lượng ấy và hút thứ tương tự về. Nhưng được hay không còn tùy phúc và vận: không phải cứ khao khát trúng số là trúng.' },
    { t: 'cards', cols: 2, items: [
      { i: 'heart', t: 'Cầu cho người khác', x: 'Dễ thành hơn cầu cho mình.', tone: 'jade' },
      { i: 'hand', t: 'Hứa cho đi', x: 'Được như ý thì làm việc thiện tương xứng. Được cái này phải cho cái khác mới công bằng.', tone: 'gold' },
      { i: 'scale', t: 'Muốn vừa đủ', x: 'Có vị sư giảng rằng điều ta được là “mượn trước” từ kho phúc, muốn hoài thì tổn phúc. Tác giả trích 5–20% thu nhập để cho đi, kho phúc nhờ vậy không cạn.', tone: 'blue' },
      { i: 'lotus', t: 'Lễ vật đơn giản', x: 'Nhang, đèn, hoa quả ở nhà hoặc trên chùa, vài trăm nghìn là đủ. Đừng “hối lộ” chư Phật.', tone: 'gold' }
    ] },
    { t: 'note', tone: 'key', x: 'Chỉ cầu khi thật cần: cầu bình an, tai qua nạn khỏi, cầu cho người khác. Muốn nhiều là khổ nhiều.' }
  ],
  remember: ['Tự lực 70% đi trước, tha lực 30% theo sau.', 'Đá chỉ hỗ trợ, không đổi vận mệnh, không thay thuốc.', 'Phong thủy cốt ở cân bằng, thông suốt, tươi sạch.', 'Tránh bùa yêu, bùa hại người.', 'Cầu khi thật cần và hứa cho đi.']
}

export default lesson
