import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'xau-dep-thay-doi-duoc-khong',
  title: 'Vận mệnh xấu, đẹp do đâu? Có thay đổi được không?', sub: 'Ví dụ “hồ nước mặn” và sự khác nhau giữa Vận và Mệnh', i: 'thuy', min: 7,
  goals: ['Hiểu vì sao lá số đẹp hay xấu ngay từ lúc sinh ra.', 'Thấy rõ cách việc thiện làm thay đổi vận mệnh qua mô phỏng.', 'Phân biệt được **Mệnh** và **Vận**.'],
  blocks: [
    { t: 'lead', x: 'Một em bé mới chào đời chưa làm gì cả mà lá số đã đẹp hoặc xấu. Vậy có bất công không — và ta có phải “chịu trận” cả đời?' },
    { t: 'h', x: 'Lá số là “quả” mang theo khi chào đời', i: 'star' },
    { t: 'p', x: 'Lá số đẹp hay xấu là **quả sẽ trổ trong đời này** của những nhân đã gieo ở các đời trước. Nghe có vẻ bất công nếu chỉ nhìn từng “phiên bản một đời”. Nhưng chủ nhân thực sự là linh hồn: khi một đời kết thúc, linh hồn tiếp tục hành trình để học bài học, trả món nợ và nhận phần mình đáng nhận.' },
    { t: 'example', i: 'users', title: '“Người khác” gieo sao tôi phải trả?', x: 'Anh A, chị B đời này đâu có làm gì. Nhưng hỏi thế là đang tách riêng từng phiên bản. Khi ta chết, phiên bản một đời xong việc và tan rã, chỉ linh hồn còn lại. Người gieo và người trả vẫn là **một**.' },
    { t: 'note', tone: 'tip', title: 'Tin vui', x: 'Ta **không phải bó tay** trước số mệnh. Vì Nhân Quả tính tổng đến tận giây phút hiện tại, mỗi việc ta làm hôm nay đều góp vào tổng đó. Thay đổi nhiều hay ít, tốt lên **hay xấu đi**, là do chính ta.' },
    { t: 'h', x: 'Thử nghiệm: hồ nước mặn và những ký đường', i: 'thuy' },
    { t: 'p', x: 'Hãy hình dung khi sinh ra, mỗi người được trao một **hồ nước 1000m³** với độ mặn khác nhau (càng mặn càng xấu). Mỗi việc thiện như **bỏ 1 ký đường** vào hồ. Kéo thanh trượt và chọn tần suất bên dưới để xem điều gì xảy ra.' },
    { t: 'fig', d: 'lake', title: 'Mô phỏng: làm thiện thường xuyên đến đâu thì hồ bớt mặn?', cap: 'Thỉnh thoảng làm một việc tốt thì gần như không thay đổi gì; nhưng làm đều đặn mỗi ngày thì hồ ngọt dần lên.' },
    { t: 'h', x: 'Mệnh và Vận khác nhau thế nào?', i: 'layers' },
    { t: 'compare', cols: [
      { t: 'Mệnh (Số mệnh, Mạng)', i: 'star', tone: 'gold', items: ['Là “quả” phải trả hoặc được hưởng trong đời này.', 'Gồm quả của nhân từ nhiều đời trước, và cả nhân của đời này tính đến phút hiện tại.', 'Tổng quát cho cả cuộc đời.', 'Đọc qua cung Mệnh, Thân và 12 cung.'] },
      { t: 'Vận (Hạn)', i: 'timeline', tone: 'jade', items: ['Là từng **khoảng thời gian** trong đời: tốt hay xấu, thuận hay nghịch.', 'Chữ “hạn” chỉ là một khoảng thời gian, **không mang nghĩa xấu**.', 'Đại vận 10 năm, tiểu vận 1 năm, nguyệt vận 1 tháng, nhật vận 1 ngày, thời vận 1 canh giờ (120 phút).'] }
    ] },
    { t: 'fig', d: 'vanLayers', title: 'Các tầng vận trong Tử Vi' },
    { t: 'h', x: 'Biết vận để chọn đúng việc', i: 'compass' },
    { t: 'p', x: 'Lúc nào vận tốt, lúc nào vận xấu đã được sắp xếp sẵn và có thể xem được qua lá số. Ta không chọn được thời điểm, nhưng **chọn được cách hành động** cho phù hợp:' },
    { t: 'cards', cols: 2, items: [
      { i: 'sun', t: 'Vận đẹp → xông pha', x: 'Mở rộng công việc, gặp gỡ, nắm cơ hội, làm những việc lớn.', tone: 'gold' },
      { i: 'moon', t: 'Vận xấu → thu mình', x: 'Giữ gìn, học hỏi, rèn “nội công”, chăm lo sức khỏe và nội tâm. Đây cũng là việc cần thiết.', tone: 'blue' }
    ] }
  ],
  remember: ['Lá số là quả của nhân nhiều đời — nhưng có thể thay đổi.', 'Làm thiện ít thì như bỏ chút đường vào hồ lớn; phải đều đặn, bền bỉ mới thấy khác.', 'Mệnh là tổng quát cả đời; Vận là từng giai đoạn. “Hạn” chỉ là khoảng thời gian.', 'Biết vận để chọn đúng việc: vận đẹp tiến, vận xấu giữ.']
}

export default lesson
