import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tinh-duyen-phuc-tat-han',
  title: 'Tình duyên, phúc đức, sức khỏe và các hạn “động”', sub: 'Phối, Phúc, Tật Ách, Phụ Mẫu, Di, Quan, Điền', i: 'c_phoi', min: 15,
  goals: ['Đánh giá cung Phối và biết năm nào có chuyện tình duyên.', 'Hiểu vai trò của cung Phúc Đức.', 'Xem độ tốt xấu và hạn “động” của Tật Ách.', 'Áp cùng một quy trình cho hạn tang, đi xa, thi cử – công danh, nhà đất.'],
  blocks: [
    { t: 'lead', x: 'Tin vui: từ đây trở đi, mọi câu hỏi “năm nay có chuyện gì về…” đều dùng **cùng một quy trình 3 bước** đã học ở [bài #](#/hoc/nhap-mon/tieu-van-sao-luu). Chỉ cần biết hỏi cung nào.' },
    { t: 'fig', d: 'dongFlow', title: 'Quy trình chung: có động không – tốt hay xấu – tháng nào' },

    { t: 'h', x: 'Cung Phu Thê: tình duyên, hôn nhân', i: 'c_phoi' },
    { t: 'ul', items: [
      '**Tốt xấu của cung Phối**: chấm điểm chính tinh (và phụ tinh nếu muốn) trong tam phương tứ chính. Tử Phủ Vũ Tướng sáng → người hôn phối tài giỏi; nhiều phúc tinh sáng → người hôn phối tốt, hôn nhân êm ả. Hung sát tinh hãm hội hợp → xấu. Tuần Triệt đưa về trung bình.',
      '**Mẹo nhìn nhanh**: số đại vận ở cung Phối. Nếu là 2x – 3x (hai mươi mấy, ba mươi mấy) → duyên đến đúng độ tuổi. Nếu là số rất lớn (trên 100) → dấu hiệu **duyên muộn** (đại vận đi nghịch thì cung Phối mang số ngoài 100); nếu lập gia đình sớm thì có thể không chỉ một lần. “Muộn” có thể hiểu là sau mốc 3x tuổi (x là số Cục).',
      'Một số sách xem vợ/chồng thứ hai ở cung Quan; tác giả vẫn lấy cung Phối làm chính.'
    ] },
    { t: 'note', tone: 'info', x: 'Sách cũng nêu một dấu hiệu tham khảo về xu hướng giới tính: bộ sao ở Mệnh “quá dương” với nữ (hoặc quá âm với nam), hay bộ sao ở Phối quá dương với nam (quá âm với nữ). Đây chỉ là **khả năng**, không phải quy luật — và không có gì là “xấu”.' },
    { t: 'cards', cols: 2, items: [
      { i: 'heart', t: 'Năm có tình duyên, kết hôn', x: 'Tiểu hạn hoặc lưu niên đại hạn rơi vào Phối · Lưu Thái Tuế, Lưu Thiên Mã đến hoặc hội chiếu Phối (có cả hai càng chắc). Đang độc thân thì có thể có người yêu, kết hôn; đã có gia đình thì có chuyện phát sinh trong hôn nhân.', tone: 'red' },
      { i: 'alert', t: 'Tốt hay xấu?', x: 'Đếm sao lưu xấu đủ cặp hội vào Phối. Càng nhiều càng mệt mỏi. Khó đoán chi tiết là chuyện gì — chỉ nên biết năm đó có chuyện và tháng nào dễ xảy ra.', tone: 'gold' }
    ] },

    { t: 'h', x: 'Cung Phúc Đức: chiếc lu hứng lộc', i: 'c_phuc' },
    { t: 'p', x: 'Cung Phúc cho biết **quả của những nhân đời trước** — ảnh hưởng lớn đến mức thành tựu và sự an lành cả đời. Nó không nói được phúc mà ta tích thêm ở đời này. Tác giả có một hình ảnh rất dễ nhớ:' },
    { t: 'compare', cols: [
      { t: 'Mệnh, Tài, Quan = cơn mưa lộc', i: 'thuy', tone: 'blue', items: ['Đẹp: mưa ào ào.', 'Xấu: mưa lâm râm.'] },
      { t: 'Phúc = vật hứng nước', i: 'c_phuc', tone: 'jade', items: ['Phúc tốt: mang **cái lu to** ra hứng.', 'Phúc kém: mang **lon sữa bò thủng** ra hứng.', 'Tích phúc đời này = vá lại lon thủng, làm lu to thêm.'] }
    ] },
    { t: 'p', x: 'Xem cung Phúc: chấm điểm chính tinh trong tam phương tứ chính là đủ. Chính tinh sáng là tốt; hãm thì kém tốt (phúc tinh) hoặc xấu (Sát Phá Tham).' },

    { t: 'h', x: 'Cung Tật Ách: bệnh tật và tai ách', i: 'c_tat' },
    { t: 'ul', items: [
      'Chính tinh sáng là ổn; kém sáng thì không đẹp; Sát Phá Tham hãm là xấu. Tuần Triệt đưa về trung bình. Có Không Kiếp hãm hội hợp thì xấu.',
      'Ở đây **Thiên Không** lại tốt (không bệnh, hoặc mau hết), **Đại Tiểu Hao** cũng tốt (hao bệnh). Nhiều phúc tinh (chính và phụ) thì có nạn cũng được cứu giải.',
      '**Hạn động Tật Ách**: tiểu hạn / lưu niên đại hạn vào Tật Ách, hoặc Lưu Thái Tuế, Lưu Thiên Mã đến tam phương tứ chính của Tật Ách. Rồi đếm sao lưu xấu đủ cặp.',
      'Tật Ách và **Phụ Mẫu luôn chiếu nhau**: động Tật Ách có khi là bản thân, có khi là cha mẹ. So sánh số sao lưu xấu và nơi Lưu Thái Tuế/Lưu Thiên Mã đóng ở hai cung để phân biệt — sao đóng tại cung ảnh hưởng mạnh hơn sao chiếu.'
    ] },
    { t: 'note', tone: 'heart', title: 'Thái độ đúng', x: 'Không cần đoán là bệnh gì, nạn gì. Chỉ cần biết **tháng nào nên cẩn trọng** (tháng ghi ở Tật Ách và các cung Phụ Mẫu, Điền, Bào), để ý cơ thể, **đi khám khi thấy bất thường**, giữ gìn sức khỏe và tích phúc. Phúc dày thì có nạn cũng “trước xấu sau tốt”.' },

    { t: 'h', x: 'Các hạn khác: cùng một cách xem', i: 'steps' },
    { t: 'table', head: ['Câu hỏi', 'Xem cung', 'Lưu ý riêng'], rows: [
      ['Có tang không?', 'Phụ Mẫu (tam phương: Tật Ách, Nô, Tử)', 'Nhiều sao lưu xấu: có thể đại tang (cha mẹ hai bên); khoảng 2–4 sao: tang xa (ông bà, cô chú…).'],
      ['Đi xa, đổi chỗ ở, chỗ làm?', 'Thiên Di', 'Tiểu hạn hoặc lưu niên đại hạn rơi vào cung có **Đại hoặc Tiểu Hao** → xác suất cao là đi nước ngoài (du lịch, học, làm, định cư).'],
      ['Thi cử?', 'Quan Lộc và Mệnh', 'Đếm sao lưu xấu hội về hai cung: càng ít càng ổn. Tiểu hạn chỉ tiến trình, lưu niên đại hạn chỉ kết quả.'],
      ['Lên chức, đổi việc?', 'Quan Lộc (tam phương: Phối, Mệnh, Tài)', 'Động cung Quan mà ít sao lưu xấu, đại vận và tiểu vận không tệ → có thể lên chức. Động mà nhiều sao xấu → thay đổi không vui.'],
      ['Mua bán nhà, dọn nhà?', 'Điền Trạch', 'Như cung Quan. Lưu ý: không có dấu hiệu “động” vẫn có thể xảy ra chuyện — lá số chỉ là xác suất.']
    ] },
    { t: 'note', tone: 'warn', title: 'Về hạn chết, thọ yểu', x: 'Tác giả cho rằng hạn chết **không thể đoán trước** khi còn xa, vì tương lai phụ thuộc nhiều vào nhân quả ta làm đời này. Thay vì bận tâm sống bao lâu, hãy quan tâm **sống có ý nghĩa** cho mình và cho người. Sách chỉ nêu dấu hiệu để tham khảo:' },
    { t: 'table', head: ['Điều hỏi', 'Dấu hiệu sách ghi'], rows: [
      ['Yểu mệnh', 'Cung Mệnh quá xấu, nhiều hung sát tinh hãm hội về, Phúc không đủ đẹp, hoặc Tật Ách xấu.'],
      ['Hạn chết', 'Đại hạn bị khắc, tiểu hạn xấu rơi vào Mệnh, Tài, Quan, nhiều sao lưu xấu hội về Mệnh, Thân.'],
      ['Chết vì tai nạn, chết ngoài đường', 'Cung Di hoặc Tật Ách quá xấu, nhiều sao lưu xấu hội về, hoặc tiểu hạn, lưu niên đại hạn rơi vào đó.'],
      ['Bị nạn', 'Lưu Thái Tuế, Lưu Thiên Mã đến Mệnh, Thân, Phúc, Ách, Di mà cung đó nhiều sao lưu xấu. Tháng thì xem tháng ghi ở cung đó, cung chiếu và hai cung tam hợp.'],
      ['Chết già', 'Mệnh, Thân, Phúc tốt.']
    ], cap: 'Tác giả thường không trả lời câu hỏi thọ yểu. Đừng dùng bảng này để đoán ngày chết cho mình hay cho ai.' },
    { t: 'note', tone: 'info', title: 'Về lời khuyên đeo đá khi đi thi', x: 'Sách có gợi ý mang thạch anh tím khi đi thi để “tăng năng lượng”. Có thể đeo vòng tay, vòng cổ hoặc móc chìa khóa. Đây là quan điểm riêng của tác giả, chưa được kiểm chứng.' }
  ],
  remember: ['Mọi hạn “động” xem cùng 3 câu hỏi: có động không – tốt hay xấu – tháng nào.', 'Phối: chấm điểm; số đại vận rất lớn ở cung Phối là dấu hiệu duyên muộn.', 'Phúc là “cái lu hứng lộc”; tích phúc đời này làm lu to thêm.', 'Tật Ách: Thiên Không, Song Hao ở đây lại tốt; Tật Ách và Phụ Mẫu luôn chiếu nhau.', 'Tang: Phụ Mẫu · đi xa: Di (gặp Hao → xuất ngoại) · thi cử, công danh: Quan + Mệnh · nhà đất: Điền.']
}

export default lesson
