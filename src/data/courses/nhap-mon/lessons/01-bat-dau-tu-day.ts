import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'bat-dau-tu-day',
  title: 'Học khóa này thế nào?', sub: 'Vì sao nên tự xem được, học để làm gì và cách học cho vào', i: 'door', min: 8,
  goals: ['Biết khóa học dành cho ai và cho bạn được gì.', 'Hiểu vì sao nên tự xem được lá số của mình.', 'Có cách học 3 lượt để không bị rối.'],
  blocks: [
    { t: 'lead', x: 'Khóa này dành cho người **không chuyên**: bạn không cần học vài tháng, vài năm, chỉ cần làm theo từng bước để “áp vào khuôn” là đọc được phần khung của một lá số.' },
    { t: 'h', x: 'Vì sao nên tự xem được?', i: 'eye' },
    { t: 'p', x: 'Tác giả đến với Tử Vi năm 2009 cũng vì đi xem mỗi thầy nói một kiểu. Thử học bằng chính lá số của mình, thấy đúng đến ngạc nhiên, rồi mê đến nay và đã xem cho hàng ngàn người. Theo tác giả, nếu cứ phải nhờ người khác xem thì bạn dễ gặp ba chuyện:' },
    { t: 'steps', items: [
      { t: 'Thầy này nói vậy, thầy kia nói khác', x: 'Nhờ nhầm người thiếu kiến thức hoặc hay hù dọa thì vừa tốn tiền vừa rước lo vào người, chẳng biết nghe ai.' },
      { t: 'Gặp thầy lừa', x: 'Họ dọa thật mạnh rồi bảo chi tiền làm lễ, cúng bái, di cung hoán số, trong khi lá số chẳng tệ như thế. Có người mất vài triệu, vài chục triệu, có người đến hàng trăm triệu; có người bị dọa đến khủng hoảng, khóc lóc ngày đêm mà lá số không hề dưới trung bình.' },
      { t: 'Năm nào cũng phải đi xem', x: 'Mỗi năm nên xem một lần để biết năm đó có gì tốt, xấu mà chuẩn bị. Không tự xem được thì năm nào cũng tốn tiền, và lại gặp hai nguy cơ trên.' }
    ] },
    { t: 'note', tone: 'key', x: 'Không ai làm lễ mà đổi được lá số của bạn. **Chỉ chính bạn mới thay đổi được số mệnh của mình.** Cách làm nằm ở [Phần VI](#/hoc/nhap-mon/giai-phap-cai-so-toan-dien).' },
    { t: 'h', x: 'Hai câu chuyện tác giả nhớ nhất', i: 'heart' },
    { t: 'cards', cols: 2, items: [
      { i: 'c_tat', t: 'Một người đang nguy kịch vì Covid-19', x: 'Lúc xem, tình thế là 5 phần sống 5 phần chết: năm cuối của đại vận xấu nhất đời, cung Tật Ách động nặng. Tác giả chỉ cách hóa giải. Người ấy qua được và khỏe lại, dù vẫn phải chịu thiệt hại.', tone: 'jade' },
      { i: 'shield', t: 'Một người định trả thù vợ', x: 'Đúng lúc quyết định giữa thiện và ác, anh được cho biết mọi chuyện xấu là do mình đang ở vận xấu, không phải do vợ tệ bạc. Anh tỉnh ra, bỏ ý định và tránh được tù tội.', tone: 'gold' }
    ] },
    { t: 'h', x: 'Khóa học dành cho ai?', i: 'users' },
    { t: 'ul', items: [
      'Người không có thời gian học sâu nhưng muốn biết số mình và người thân ở mức nào, vận từng 10 năm, từng năm thuận hay không, cùng chuyện tính cách, con cái, hôn nhân, nghề nghiệp, giàu nghèo.',
      'Người đã tốn tiền đi xem mà mỗi nơi nói một khác, hoặc bị chê số xấu rồi đòi cúng bái. Khóa học làm “người thầy” nói phần cốt lõi, không hù, không lừa.',
      'Người đã đọc quyển Căn Bản mà chưa hiểu nhiều. Học khóa này trước để có khuôn rồi quay lại sẽ dễ hơn.',
      'Tất cả mọi người, với riêng phần cải số và cách nhận ra chiêu lừa.'
    ] },
    { t: 'h', x: 'Học xong bạn được gì, và không được gì?', i: 'scale' },
    { t: 'compare', cols: [
      { t: 'Bạn sẽ có', i: 'checkc', tone: 'jade', items: ['Khung sườn của lá số, quy ra **điểm**: 12 cung tốt xấu đến đâu, từng đại vận 10 năm, từng năm, từng tháng.', 'Công thức gọn, tra cứu dễ, đỡ tiền đi xem mỗi năm.', 'Hiểu vợ chồng, con cái, bạn bè, cộng sự để cư xử hợp, chọn người hợp.', 'Bớt hoang mang vì đã biết; nhận ra chiêu lừa.', 'Cách đúng đắn để sống tốt hơn.'] },
      { t: 'Bạn phải chấp nhận', i: 'info', tone: 'gold', items: ['Chọn đơn giản thì hy sinh **chi tiết**. Khóa này là “mì ăn liền”: đủ dùng nhưng không sâu.', 'Không cần chi tiết hơn cũng được, vì chi tiết còn đổi theo phúc đức, hành động, lựa chọn, nỗ lực và thái độ của bạn.', 'Mê rồi, muốn sâu hơn thì học tiếp quyển Căn Bản, rồi quyển Chuyên Sâu.'] }
    ] },
    { t: 'h', x: 'Các phần của khóa', i: 'layers' },
    { t: 'fig', d: 'bars', o: { max: 60, rows: [['Phần III: xem nhanh lá số', 60, 'red', '60%'], ['Phần VI: cải số toàn diện', 25, 'jade', '25%'], ['Kiến thức chung cần biết', 15, 'gold', '15%']] }, title: 'Trọng tâm của khóa học', cap: 'Phần III là cốt lõi: đọc chậm và làm theo. Phần IV (tính chất sao) dùng để tra cứu, không cần học thuộc hết.' },
    { t: 'h', x: 'Cách học: ít nhất hai lượt', i: 'steps' },
    { t: 'steps', items: [
      { t: 'Lượt 1: đọc hết từ đầu đến cuối', x: 'Chưa cần hiểu. Xem mục lục trước, rồi đọc để có cái nhìn toàn cảnh.' },
      { t: 'Lượt 2, 3…: đọc chậm và làm theo', x: 'Đây mới là lúc bắt đầu học. Bài bảo lập lá số thì lập, chỗ nào ghi “thuộc lòng” thì học thuộc (không nhiều), chỗ nào cần luyện thì luyện.' },
      { t: 'Ghi lại thắc mắc', x: 'Ghi kèm tên bài và đoạn chưa hiểu để dễ tìm lại. Nhiều chỗ sẽ tự sáng ra ở lượt sau.' }
    ] },
    { t: 'p', x: 'Người tiếp thu nhanh có thể chỉ cần 2 lượt, thường thì 3 đến 4 lượt. **Đừng đọc lướt**: lướt thì kiến thức sẽ thủng chỗ này chỗ kia. Và chỉ học theo một nguồn cho đến khi vững nền.' },
    { t: 'note', tone: 'tip', title: 'Chuẩn bị', x: 'Một cuốn sổ, và lá số của chính bạn. Lập ngay được ở công cụ [An sao lập lá số](#/cong-cu/an-sao).' }
  ],
  remember: ['Tự xem được thì khỏi nghe mỗi người nói một kiểu và khó bị lừa.', 'Khóa học cho bạn khung sườn quy ra điểm, không đi vào chi tiết.', 'Phần III chiếm 60%, Phần VI chiếm 25%.', 'Lượt đầu đọc toàn cảnh, các lượt sau đọc chậm và làm theo.']
}

export default lesson
