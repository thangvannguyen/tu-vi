import type { Lesson } from '@/types/content'

const ADVICE = [
  'Tích phúc, bớt khẩu nghiệp, chấp nhận và sống “ít muốn, biết đủ”. Tiền vận do Mệnh quyết định hết; **Thân** đẹp thì sau 3x tuổi sẽ khá hơn.',
  'Quan trọng nhất lúc nhỏ: tuổi thơ thiếu thốn, phải tự bươn chải. Lớn lên thì bớt ảnh hưởng, tự đứng trên chân mình. Báo hiếu theo sức, hằng ngày cầu cho cha mẹ khỏe mạnh.',
  'Phúc đời trước ít, họ hàng không giúp được nhau. Tích phúc ngay: việc ác không làm, việc thiện nhỏ cũng làm, chưa rõ chuyện thì đừng hùa theo, cho đi có trí tuệ. Giúp người nhà trước, nhưng gặp người lạ cần cũng giúp.',
  'Khó có nhà hoặc có muộn. Đừng theo nghề bất động sản; cẩn thận giấy tờ, cháy nổ. Có thể để người thân có cung Điền tốt hơn đứng tên.',
  'Đường công danh nhọc nhằn. Xem nhẹ công danh, gặp thị phi thì cứ bước tới, mệt thì nghỉ, hoặc tự doanh, làm nghề tự do.',
  'Chọn bạn mà chơi, thà ít còn hơn cả đống. **Đừng hùn hạp**, bớt giao du, bớt thị phi. Bị thiệt thì bình thản rút kinh nghiệm; ai làm xấu tự nhận quả.',
  'Hay ở quê, ít tiếng tăm, ít đi xa hoặc đi không thuận. Chưa hẳn là thiệt: phố lớn cũng nhiều áp lực. Cho gì nhận nấy, tích thêm phúc.',
  '**Quan trọng.** Dễ tai nạn, bệnh nặng. Một là tích phúc; hai là để ý cơ thể, thấy lạ phải khám ngay, ăn thực dưỡng, uống nước ép, tập thể dục; ba là đeo thạch anh tím (theo tác giả).',
  'Đừng liều: không cho vay, chơi hụi, hùn hạp; chia trứng ra nhiều giỏ, gửi tiết kiệm. Điền đẹp thì để tiền vào nhà đất, hoặc nhờ người thân tin được giữ. Có Hao chưa chắc phá sản, có khi chỉ là tiêu thoải mái.',
  'Có thể không con, muộn, con bệnh hoặc khó dạy. Con là duyên: gieo duyên với người già, trẻ nhỏ, tích đức, cầu nguyện với tâm nhẹ nhàng. Con yếu thì chăm kỹ, cầu phúc cho con.',
  'Chậm, lận đận, dễ chia ly. Chưa cưới thì đừng quá mong cầu; cưới rồi thì vun đắp, đừng đòi hỏi cao. Hết cách thì buông, không tiếc nuối. Hạnh phúc phải tìm từ bên trong.',
  'Không anh em, có như không, hoặc bị phiền. Cung này không quá quan trọng: tốt là phúc thêm, xấu thì tự lập. Phải lo cho anh em thì rộng lòng mà lo.'
]

const lesson: Lesson = {
  id: 'cung-xau-thi-lam-gi',
  title: 'Cung xấu thì làm gì để “chế”?', sub: 'Lời khuyên cho từng cung', i: 'shield', min: 10,
  goals: ['Biết hướng cải thiện cụ thể cho từng cung xấu.', 'Hiểu vì sao “cúng di cung hoán số” không phải là giải pháp.', 'Thấy được vai trò trung tâm của phúc đức và thái độ.'],
  blocks: [
    { t: 'lead', x: 'Thấy một cung xấu trên lá số, phản ứng đầu tiên thường là lo. Buồn một chút thôi — **buồn chán, hận đời chỉ tạo thêm năng lượng tiêu cực** và tự làm hại mình thêm. Rồi hãy thực tế lên: mỗi cung đều có cách để sống tốt hơn với nó.' },
    { t: 'note', tone: 'warn', title: 'Trước hết: đừng bỏ tiền “di cung hoán số”', x: 'Tác giả khẳng định không tin vào việc cúng bái để đổi cung đổi số, và khuyên **đừng bỏ ra hàng chục, hàng trăm triệu** cho những việc như vậy. Xưa có người công lực cao làm được, nhưng chỉ để xin thêm chút tuổi thọ làm nốt việc lớn cho nhiều người, và cũng không chắc thành. Chỉ có chính bạn mới cải thiện được số mệnh của mình (xem [bài #](#/hoc/nhap-mon/nhan-dien-giai-phap-lua)).' },
    { t: 'h', x: 'Hai việc chung cho mọi cung', i: 'heart' },
    { t: 'cards', cols: 2, items: [
      { i: 'seed', t: '1. Cải thiện Phúc', x: 'Việc bất thiện nhất định không làm; việc thiện dù nhỏ cũng làm; “ngậm” bớt miệng để tránh khẩu nghiệp.', tone: 'jade' },
      { i: 'lotus', t: '2. Chấp nhận và biết đủ', x: '“Thiểu dục tri túc, tri túc thường lạc” — ít muốn, biết đủ thì thường vui. Bớt được một chút tham, sân, si là an lạc thêm một chút.', tone: 'gold' }
    ] },
    { t: 'h', x: 'Lời khuyên cho từng cung', i: 'grid' },
    { t: 'fig', d: 'cungGrid', o: { text: ADVICE }, title: 'Cung xấu → nên làm gì?', wide: true },
    { t: 'note', tone: 'info', title: 'Còn cung Thân?', x: 'Thân ảnh hưởng ở hậu vận (sau 3x tuổi). Thân xấu hơn Mệnh thì sau mốc đó mức tốt chung giảm — nhưng còn tùy đại vận. Cách cải thiện giống cung Mệnh.' },
    { t: 'h', x: 'Mệnh, Thân, Phúc cùng xấu?', i: 'alert' },
    { t: 'p', x: 'Nếu Mệnh, Thân đều xấu (hoặc Thân Mệnh đồng cung cùng xấu) thì đời dễ trắc trở. Lúc này xem tiếp cung Phúc: Phúc đẹp thì cũng không đến nỗi; Phúc cũng xấu thì có thể hiểu đời này là để **trả nghiệp cũ** — và chính vì vậy, gieo nhân lành ngay bây giờ lại càng quan trọng.' },
    { t: 'example', i: 'c_tai', title: 'Một mẹo hay với cung Tài có Thiên Không, Không Kiếp', x: 'Những sao này báo hiệu tiền “phải ra”. Thay vì để tiền mất vì bị lừa, hao hụt, hãy **chủ động cho ra theo cách tốt nhất**: làm từ thiện thiết thực, đúng người cần. Tiền vẫn hao đúng “số”, nhưng bạn lại tích được phúc.' },
    { t: 'quote', x: 'Chỉ có Phúc và Tội theo linh hồn ta qua nhiều đời. Sinh ra không mang gì theo, chết đi cũng vậy.', by: 'Diễn ý lời tác giả' },
    { t: 'note', tone: 'heart', x: 'Phúc dày thì dù chuyện xấu phải đến, nó cũng nhẹ đi rất nhiều và kết cục thường không tệ.' }
  ],
  remember: ['Không ai “di cung hoán số” thay bạn được.', 'Hai việc chung: tích phúc và chấp nhận – biết đủ.', 'Tài xấu: đừng liều, chia rủi ro, chủ động cho đi đúng chỗ.', 'Tật Ách xấu: tích phúc, giữ sức khỏe, đi khám khi có dấu hiệu bất thường.', 'Phối, Nô, Quan xấu: thái độ là chìa khóa — bớt kỳ vọng, chọn lọc quan hệ, xem nhẹ danh vọng.']
}

export default lesson
