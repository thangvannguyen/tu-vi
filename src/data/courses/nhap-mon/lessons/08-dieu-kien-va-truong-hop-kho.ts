import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'dieu-kien-va-truong-hop-kho',
  title: 'Điều kiện để xem, trường hợp khó & học có khó không?', sub: 'Và học Tử Vi để làm gì, lợi và hại', i: 'alert', min: 10,
  goals: ['Biết cần chuẩn bị thông tin gì cho chính xác.', 'Nhận ra các trường hợp khó xem.', 'Hiểu mục đích “Tri – Thuận – Chế” và những cái hại cần tránh khi học Tử Vi.'],
  blocks: [
    { t: 'h', x: 'Cần những thông tin gì?', i: 'checkc' },
    { t: 'cards', cols: 3, items: [
      { i: 'calendar', t: 'Ngày tháng năm sinh', x: 'Âm hay dương lịch đều được. Biết cả hai càng tốt để kiểm tra chéo khi an sao.' },
      { i: 'clock', t: 'Giờ sinh', x: 'Càng chính xác càng tốt. Nếu chỉ nhớ đại khái (“lúc gà gáy”), hãy lập 2–3 lá số quanh khoảng đó rồi đối chiếu. Các lá khác nhau rõ thì dễ nhận ra, còn na ná nhau thì khó. Nhớ **sai** giờ thì chịu.' },
      { i: 'users', t: 'Giới tính', x: 'Giới tính của cơ thể lúc ra đời. Về sau thích người cùng giới hay chuyển giới thì lá số vẫn lập theo giới tính lúc sinh.' }
    ] },
    { t: 'note', tone: 'warn', title: 'Sinh gần giờ lẻ', x: 'Ví dụ sinh lúc 7h15: đồng hồ của con người không luôn khớp với giờ tự nhiên (mùa hè trời tối muộn, mùa đông tối sớm). Nên xem cả 2 lá số (5–7h và 7–9h) để chọn lá đúng hơn.' },
    { t: 'ul', items: ['Sinh ở đâu thì **dùng giờ ở đó**.', 'Tử Vi chỉ áp dụng cho người sinh ở **Bắc bán cầu**, vì âm dương ngũ hành ở Nam bán cầu khác đi.', 'Người sinh trước **13/06/1975** có thể cần **đổi giờ** ([bài #](#/hoc/nhap-mon/an-sao-lap-la-so)).'] },
    { t: 'h', x: 'Những trường hợp khó xem', i: 'alert' },
    { t: 'compare', cols: [
      { t: 'Sinh đôi, sinh ba', i: 'users', tone: 'gold', items: ['Các sách không thống nhất. Tác giả cứ lập lá số bình thường rồi để ý đúng sai; sai nhiều thì coi như không xem được.', 'Sinh ở **2 canh giờ khác nhau** thì 2 lá số khác nhau, xem bình thường. Tác giả từng xem cho một cặp như vậy, rất đúng.', '**Cùng canh giờ** thì chung lá số: đời có khi giống, có khi khác, chưa có cách giải dứt khoát.'] },
      { t: 'Sinh tháng nhuận', i: 'moon', tone: 'blue', items: ['Cách 1: tính như tháng thường. Tác giả nghiêng về cách này nhưng chưa đủ ca để xác nhận.', 'Cách 2: ngày 15 trở về trước tính tháng đó, từ ngày 16 tính sang tháng sau. Ví dụ nhuận tháng 6: sinh 14/6 giữ 14/6, sinh 17/6 thành 17/7.', 'Thử cả hai rồi đối chiếu tính cách, quá khứ. Có khi cả hai đều không đúng, đành chịu.'] },
      { t: 'Không rõ giới tính lúc sinh', i: 'ban', tone: 'red', items: ['Không chọn được giới tính thì không an sao được, nên không có lá số.'] }
    ] },
    { t: 'h', x: 'Học luận lá số có khó không?', i: 'course' },
    { t: 'p', x: 'Tử Vi phức tạp nhưng **có quy luật, có công thức**. Không dễ, nhưng cũng không quá khó. Đã là công thức thì đầu óc bình thường cũng làm được, ai nhanh trí hơn thì làm nhanh hơn:' },
    { t: 'ul', items: ['Cần **nhớ**: 14 chính tinh và các phụ tinh quan trọng.', 'Có thể **tra cứu**: các phụ tinh ít quan trọng (dùng mục [Tra cứu sao](#/tra-cuu)).', 'Học theo một lộ trình thống nhất, tránh đọc lan man nhiều nguồn khi chưa vững nền.', '“Cần cù bù thông minh”: thực hành nhiều thì tính chất các sao tự ngấm vào đầu.', 'Làm gì cũng cần chút **duyên**. Không thử thì sao biết có duyên hay không, nên cứ mạnh dạn thử.'] },
    { t: 'h', x: 'Tử Vi có chỉ ta cách cải số không?', i: 'seed' },
    { t: 'p', x: 'Phần lớn sách Tử Vi chỉ dạy cách **xem**, ít nói hoặc chỉ nói sơ về cách **sửa**. Ban đầu tác giả cũng tin Tử Vi cho thấy “định mệnh” không đổi được. Sau khi tìm hiểu đạo Phật và Dịch, quan điểm đổi thành: Tử Vi cho thấy phần [[Thiên định]], ta quyết định phần [[Nhân định]], và kết quả thật là Nhân định diễn ra trong bối cảnh Thiên định.' },
    { t: 'p', x: 'Vì vậy khóa học có hẳn [phần cải số](#/hoc/nhap-mon/giai-phap-cai-so-toan-dien), gồm cả cách làm chân chính lẫn [những cách lừa](#/hoc/nhap-mon/nhan-dien-giai-phap-lua) để tránh. Tiền cúng cho thầy lừa, thà đem bố thí, phóng sinh còn tích được phúc.' },
    { t: 'h', x: 'Học Tử Vi để làm gì?', i: 'compass' },
    { t: 'p', x: 'Xem để **biết**: khỏi thắc mắc, khỏi quá kỳ vọng rồi thất vọng, hay buồn chán quá mức. Nhất là biết lúc nào mình thuận, lúc nào không.' },
    { t: 'quote', x: 'Không có gì trong cuộc sống đáng sợ, chỉ có những điều cần được hiểu. Hiểu càng nhiều thì càng bớt sợ.', by: 'Marie Curie' },
    { t: 'fig', d: 'triThuanChe', title: 'Tri mệnh – Thuận mệnh – Chế mệnh' },
    { t: 'compare', cols: [
      { t: 'Lợi ích', i: 'checkc', tone: 'jade', items: ['Hiểu tính cách vợ/chồng để thông cảm, trân trọng nhau và biết lúc nào ai nên tiến, ai nên lùi.', 'Hiểu con cái để dạy dỗ phù hợp.', 'Hiểu cộng sự: người thế nào, khi nào họ thuận vận.', 'Chấp nhận được cái chưa tốt của nhau.', 'Có thể thành một nghề, miễn là làm tận tâm, chân chính, không gian dối.'] },
      { t: 'Cái hại cần tránh', i: 'alert', tone: 'red', items: ['Tử Vi là công thức nhưng lâu nay mang màu huyền bí nên rất dễ lừa. Không giữ được mình sẽ sa vào đường hù dọa, lừa tiền người khác.', 'Học chưa tới đã vội phán, gây khẩu nghiệp.', 'Lệ thuộc vào lá số, quên vai trò của chính mình (Nhân định).'] }
    ] },
    { t: 'note', tone: 'key', x: 'Những cái hại ấy không nằm ở môn Tử Vi, mà ở chính con người dùng nó.' }
  ],
  remember: ['Cần đúng ngày, giờ, giới tính; sinh gần giờ lẻ thì xem 2 lá số.', 'Chỉ áp dụng cho người sinh ở Bắc bán cầu; sinh ở đâu dùng giờ ở đó.', 'Khó xem: sinh nhiều con cùng canh giờ, sinh tháng nhuận, không rõ giới tính.', 'Mục đích: Tri mệnh – Thuận mệnh – Chế mệnh. Tránh lệ thuộc và tránh dùng để lừa người.']
}

export default lesson
