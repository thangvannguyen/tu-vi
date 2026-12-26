import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'van-menh-co-that-khong',
  title: 'Vận mệnh có thật không? Từ đâu mà có?', sub: 'Linh hồn, luân hồi và luật Nhân Quả', i: 'cycle', min: 8,
  goals: ['Hiểu vì sao Tử Vi xem vận mệnh là có thật.', 'Biết vận mệnh hình thành từ [[Nhân quả]] tích lũy qua nhiều đời.', 'Giải thích được câu hỏi “Vì sao người ác vẫn giàu, người hiền lại khổ?”'],
  blocks: [
    { t: 'lead', x: 'Ai cũng từng nghe các chữ *số mệnh*, *định mệnh*, *vận mệnh*. Trước khi học cách đọc lá số, ta cần trả lời câu hỏi gốc: vận mệnh có thật không, và nó từ đâu ra?' },
    { t: 'h', x: 'Linh hồn là chủ thể, mỗi đời là một phiên bản', i: 'user' },
    { t: 'p', x: 'Theo sách, chủ thể của mỗi người là **linh hồn**. Một linh hồn phải luân hồi rất nhiều đời để tiến hóa: đời này là bạn X, chết rồi đầu thai làm người Y, đời sau nữa làm người Z. Mỗi đời như thế, sách gọi là một “phiên bản một đời” của linh hồn.' },
    { t: 'p', x: 'Con đường ấy nhìn chung là đi lên, nhưng thỉnh thoảng có bước **thụt lùi**. Lùi ít hay nhiều rồi cũng phải đi lên tiếp, vì đích đến là hoàn thiện linh hồn để hòa nhập với Vũ trụ, hay Thượng Đế, còn gọi là “quay về”.' },
    { t: 'fig', d: 'linhHon', title: 'Một linh hồn đi qua nhiều đời', cap: 'Mỗi chấm là một đời. Bấm vào một đời để xem đời ấy nhận gì và để lại gì.' },
    { t: 'p', x: 'Trong mỗi đời, ta gieo vô số **nhân** bằng việc làm, lời nói và ý nghĩ ([[Thân – Khẩu – Ý]]). Mọi nhân đều được đưa vào **kho chứa**, gọi là [[Tàng thức]] hay Thức thứ 8. Khi đủ **duyên** thì quả xuất hiện. Vì vậy đời thứ N+1 phải trả hoặc được hưởng những quả do đời N, N−1, N−2… đã gieo.' },
    { t: 'note', tone: 'key', title: 'Điểm mấu chốt', x: 'Nhân Quả tính **tổng cộng xuyên suốt mọi đời** của một linh hồn, không tính riêng từng đời.' },
    { t: 'example', i: 'scale', title: '“Ông A ác thế mà sao giàu? Bà B hiền thế mà sao khổ?”', x: ['Chỉ nhìn một đời thì thấy bất công. Nhưng ông A có thể đang hưởng quả lành gieo từ trước, bà B có thể đang trả quả cũ. Những gì họ làm hôm nay sẽ tiếp tục cộng vào tổng và trổ quả về sau.'] },
    { t: 'h', x: 'Nhân Quả vận hành thế nào?', i: 'seed' },
    { t: 'fig', d: 'causeCycle', title: 'Vòng Nhân – Quả', cap: 'Gieo nhân bằng Thân – Khẩu – Ý, hạt giống được cất vào tàng thức, đủ duyên thì trổ quả. Quả tạo ra hoàn cảnh, và cách ta phản ứng lại gieo nhân mới.' },
    { t: 'p', x: 'Sách giải thích bằng hai cách nhìn:' },
    { t: 'compare', cols: [
      { t: 'Duy thức học của đạo Phật', i: 'brain', tone: 'gold', items: ['Mỗi giây ta tạo ra rất nhiều hạt giống: thấy đẹp hay xấu, nóng hay lạnh, thích hay ghét.', 'Hạt giống được chuyển vào kho và chờ ngày nảy mầm.', 'Kho nhiều hạt tốt thì quả tốt đến nhiều, và ngược lại.', 'Tính cho **nhiều đời**.'] },
      { t: 'Luật hấp dẫn của phương Tây', i: 'sparkle', tone: 'blue', items: ['Hành động, lời nói, cảm xúc, suy nghĩ của mỗi người đều tỏa ra năng lượng.', 'Năng lượng ở mức nào thì hút cái tương tự về mức đó: “gió tầng nào gặp mây tầng đó”.', 'Thường chỉ nói trong **một đời**, nên chưa đủ.'] }
    ] },
    { t: 'link', href: '#/hoc/nhap-mon/tam-thuc-nhan-qua', i: 'brain', title: 'Xem kỹ: 8 thức và kho hạt giống', x: 'Bài sau đi vào cách một ý nghĩ trở thành hạt giống, và vì sao hạt xấu vẫn có thể hư đi.' },
    { t: 'h', x: 'Trả lời câu hỏi đầu bài', i: 'checkc' },
    { t: 'kv', items: [
      ['Vận mệnh có hay không?', 'Có.'],
      ['Từ đâu ra?', 'Từ Nhân Quả nhiều đời của linh hồn.'],
      ['Có tránh được luật này không?', 'Không. Nhân Quả là luật tự nhiên sẵn có của Vũ trụ, tác động lên mọi thứ, không ai né được. Nhưng ai cũng gieo được nhân mới.']
    ] }
  ],
  remember: ['Linh hồn là chủ thể; mỗi đời là một “phiên bản”.', 'Thân – Khẩu – Ý gieo nhân; nhân được cất vào tàng thức; đủ duyên thì trổ quả.', 'Nhân Quả tính tổng qua nhiều đời, nên không thể chỉ nhìn một đời để phán xét.', 'Đường tiến hóa có lúc thụt lùi nhưng đích đến vẫn là đi lên.']
}

export default lesson
