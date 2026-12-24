import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tu-quyen-1-sang-quyen-2',
  title: 'Từ Căn Bản sang Chuyên Sâu', sub: 'Sách này thêm gì, nên đọc thế nào, tin đến đâu', i: 'compass', min: 14,
  goals: ['Biết quyển Chuyên Sâu bổ sung những phần nào.', 'Biết cách đọc sách ba lượt.', 'Hiểu Tử Vi định tính, và chỉ nói được một nửa cuộc đời.'],
  blocks: [
    { t: 'lead', x: 'Quyển Căn Bản cố ý bỏ bớt để người mới khỏi rối. Quyển Chuyên Sâu bù lại những phần đã bỏ. Tác giả ví: đọc kỹ quyển Căn Bản như xong **trung học**, học xong quyển Chuyên Sâu như xong **đại học**. Muốn “cao học, tiến sĩ” thì phải tự đọc và nghiên cứu thêm nhiều.' },
    { t: 'table', head: ['Việc', 'Căn Bản', 'Chuyên Sâu'], rows: [
      ['12 cung', 'Ý nghĩa, âm dương, ngũ hành, Can Chi', 'Thêm tháng, mùa, bát quái, ngũ môn, tứ địa'],
      ['Các sao', 'Tính chất 111 sao để tra', 'Các sao tác động lên nhau, nặng nhẹ ra sao, cho mấy điểm'],
      ['Tam hợp, nhị hợp, xung chiếu', 'Biết cung nào đi với cung nào', 'Cung nào sinh cho cung nào'],
      ['Ba vòng Thái Tuế, Tràng Sinh, Bác Sĩ', 'Nói sơ', 'Nói kỹ'],
      ['An sao', 'Không dạy, dùng phần mềm', 'Tự an được bằng tay'],
      ['Luận lá số', 'Các bước cơ bản, 5 lá số mẫu', 'Đầy đủ các bước, 2 lá số mẫu dài'],
      ['Cải số', 'Tri mệnh, thuận mệnh, chế mệnh', 'Bổ sung thêm']
    ] },
    { t: 'note', tone: 'info', title: 'Ai nên đọc quyển Căn Bản trước?', x: 'Người chưa biết gì về Tử Vi, và người đã tìm hiểu mà còn rối, chưa luận được lá số. Ai đã luận nhiều lá số thì sẽ thấy quyển Căn Bản dễ, nhưng vẫn nên giữ để tra 111 sao vì khó ai nhớ hết.' },
    { t: 'h', x: 'Quyển Chuyên Sâu không dạy phi tinh', i: 'info' },
    { t: 'p', x: 'Phi tinh là cách an Tứ Hóa theo lưu niên, chủ yếu của Tử Vi Đài Loan, vào Việt Nam qua sách dịch những năm gần đây. Phần này khá phức tạp. Tác giả chưa kiểm nghiệm đủ nên chưa dạy.' },
    { t: 'p', x: 'Thiếu phi tinh có sao không? Nhiều phái và nhiều nhà nghiên cứu xưa nay không dùng mà vẫn xem đúng. Sách của cụ Thiên Lương không nhắc đến phi tinh. Sách Tử Vi Việt Nam trước năm 2000, nhất là trước 1975, cũng hầu như không có. Muốn học thì hãy đợi xem lá số thành thạo đã: **đi từng bước cho chắc**.' },
    { t: 'h', x: 'Đọc sách ba lượt', i: 'course' },
    { t: 'steps', items: [
      { t: 'Lượt 1: đọc lướt từ đầu đến cuối', x: 'Để biết sách nói những gì. Chưa cần hiểu hết.' },
      { t: 'Lượt 2: đọc chậm', x: 'Ghi lại câu hỏi và chỗ thắc mắc.' },
      { t: 'Lượt 3 trở đi: đánh dấu', x: 'Ghi chú, tô màu để sau này tìm lại và tra cứu.' }
    ] },
    { t: 'h', x: 'Thiên định và nhân định, mỗi bên một nửa', i: 'scale' },
    { t: 'fig', d: 'split', title: 'Lá số chỉ ghi phần thiên định' },
    { t: 'p', x: 'Tác giả cho rằng **không cần xem Tử Vi quá chi tiết**, vì hai lẽ:' },
    { t: 'ol', items: [
      '**Xem trúng cũng chỉ được một nửa.** Thiên định khoảng 50%. Thân, khẩu, ý của mình quyết định 50% còn lại. Người sống bình thường thì lá số nói trúng nhiều. Người sống thiện, hướng Đạo thì phần xấu nhẹ đi nhiều. Vì vậy có câu Tử Vi không xem cho người tu.',
      '**Biết chi tiết để làm gì?** Càng soi chi tiết càng bám vào lá số mà quên vai trò làm chủ của mình.'
    ] },
    { t: 'example', i: 'calendar', title: 'Năm nay tháng mấy có tai ách?', x: 'Giả sử xem ra được tháng ấy, rồi làm gì? Thấy năm nay động tật ách thì cẩn thận cả năm, và quan trọng hơn là sống thiện, tích phúc để nạn đến cũng nhẹ.' },
    { t: 'h', x: 'Quan điểm của tác giả', i: 'pen' },
    { t: 'ul', items: [
      'Không ai đọc hết được tài liệu Tử Vi xưa nay. Đọc rồi **chiêm nghiệm, hiểu và dùng được** quan trọng hơn đọc quá nhiều rồi lạc lối.',
      'Chỉ xem **khung sườn** của từng mặt đời sống, từng đại hạn và tiểu hạn một năm. Không nhắm đến chi tiết sự việc và ngày giờ.',
      'Tử Vi rất hay, và Tử Vi không nằm ngoài Đạo.',
      'Người học Tử Vi có nhiều mục đích: nghiên cứu, đoán cho thật chính xác, xem cho mình, kiếm tiền chân chính hay bất chính. Tác giả học để xem số của chính mình, rồi để giúp người khác ba chữ **biết, hiểu, chế**.'
    ] },
    { t: 'cards', cols: 3, items: [
      { t: 'Biết số', i: 'eye', tone: 'blue', x: 'Để khỏi thắc mắc, khỏi kỳ vọng rồi thất vọng, bi quan.' },
      { t: 'Hiểu số', i: 'heart', tone: 'jade', x: 'Để an nhiên chấp nhận điều đến với mình.' },
      { t: 'Chế số', i: 'pen', tone: 'gold', x: 'Quan trọng nhất: ngưng gieo nhân xấu, gieo thêm nhân lành, tích phúc.' }
    ] },
    { t: 'p', x: 'Tác giả mỗi năm chỉ nhìn lá số của mình một lần, vì tin rằng sống tốt thì việc xấu có đến cũng nhẹ. Đời phải có tốt có xấu, quan trọng là thái độ đón nhận.' },
    { t: 'h', x: 'Định tính, không định lượng', i: 'scale' },
    { t: 'compare', cols: [
      { t: 'Nói được', i: 'check', tone: 'jade', items: ['Số này giàu, nghèo, trung bình hay sung túc.', 'Hạn này rất tốt, tốt vừa, xấu vừa hay xấu nặng.', 'Cung này khoảng 6–7 điểm trên 10.'] },
      { t: 'Không nói được', i: 'alert', tone: 'red', items: ['Người này có đúng bao nhiêu tỷ vào năm 46 tuổi.', 'Cung này chính xác 6,3 điểm.'] }
    ] },
    { t: 'p', x: 'Lý do: Tử Vi chỉ nói phần thiên định, tức môi trường, điều kiện, hên xui của từng thời kỳ. Trong bối cảnh ấy, nhân quả, nhận thức, thái độ và nỗ lực của mỗi người quyết định kết quả sau cùng.' },
    { t: 'note', tone: 'info', title: 'Vậy bảng điểm trong khóa này là gì?', x: 'Là phần tác giả tự nghĩ ra để dễ hình dung, sách xưa không có. Điểm chỉ tương đối. Ta không cần chính xác cao, mà có cần cũng không thể có.' },
    { t: 'h', x: 'Khi xem cho người khác', i: 'users' },
    { t: 'ul', items: [
      'Điều tốt thì vui vẻ báo. Điều xấu vẫn nói thẳng nhưng **lựa lời**, đừng đẩy người ta xuống vực.',
      'Luôn kèm giải pháp cải thiện. Người ta theo hay không là việc của người ta.',
      'Mình đang học, có thể xem chưa đúng. Cẩn thận kẻo tạo nghiệp xấu cho mình và hại người.',
      'Xem miễn phí hay lấy phí hợp với công sức đều được. **Đừng hù dọa, đừng lừa tiền.**',
      'Đừng mất tiền nhờ ai cúng, làm lễ, kích sao để cải vận. Bình tâm nghĩ một chút là thấy.'
    ] },
    { t: 'note', tone: 'key', title: 'Lỗi hay gặp khi tự xem cho mình', x: 'Chăm chăm lo vì một phụ tinh xấu trong khi các chính tinh đều đẹp. Trời không cho ai tất cả. Một cung **tốt 7 xấu 3** là đã đáng mừng.' },
    { t: 'link', href: '#/khoa-hoc/cntv-q1', title: 'Chưa học quyển Căn Bản?', x: 'Nên biết 12 cung và 14 chính tinh trước khi vào khóa này.', i: 'course' }
  ],
  remember: ['Đọc ba lượt: lướt, chậm, đánh dấu.', 'Thiên định một nửa, nhân định một nửa.', 'Xem khung sườn, đừng sa vào chi tiết.', 'Nói điều xấu phải lựa lời và kèm giải pháp.']
}

export default lesson
