import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'sao-luu-va-cung',
  title: 'Sao lưu chiếu vào đâu?', sub: 'Tìm lĩnh vực mệt và lĩnh vực vui của năm', i: 'refresh', min: 15,
  goals: ['Đặt được 9 sao lưu của một năm.', 'Đếm đúng cặp trước khi lo.', 'Chỉ ra cung cần giữ và cung nên làm.'],
  blocks: [
    { t: 'lead', x: 'Mỗi năm có 9 sao đi qua lá số. Sáu sao mang bận lòng, ba sao mang chuyển động. Chúng cho biết **lĩnh vực nào** được gọi tên trong năm.' },
    { t: 'fig', d: 'saoLuu', title: 'Đặt sao lưu theo năm', wide: true },
    { t: 'h', x: 'Sáu sao bận lòng, đi theo cặp', i: 'alert' },
    { t: 'table', head: ['Cặp', 'Gợi ý'], rows: [
      ['Lưu Tang Môn – Lưu Bạch Hổ', 'Buồn phiền, sức khỏe người nhà'],
      ['Lưu Thiên Khốc – Lưu Thiên Hư', 'Lo nghĩ, mệt mỏi'],
      ['Lưu Kình Dương – Lưu Đà La', 'Va chạm, chậm trễ']
    ] },
    { t: 'p', x: 'Trong bốn cung của [[tam phương tứ chính]] phải **đủ cặp** mới tính. Tang và Hổ luôn chiếu nhau nên thường đủ. Kình và Đà cách nhau hai cung, nên mỗi năm chỉ có 2 trong 12 cung gặp đủ cặp.' },
    { t: 'note', tone: 'tip', title: 'Nặng hơn khi gặp chính nó', x: 'Sao lưu rơi đúng cung có sao cố định **cùng tên**, hoặc đối cung, thì nghĩa của nó nhân đôi. Kể cả sao cố định thì có tới 12 sao xấu cần để ý.' },
    { t: 'kv', items: [
      ['Lưu Tang Hổ', 'Gặp nhiều sát bại tinh: ốm đau, tang tóc. Nặng nhất khi trùng Tang, Hổ cố định, mà gốc đại hạn và tiểu hạn đều xấu.'],
      ['Lưu Khốc Hư', 'Buồn phiền, đau ốm. Lưu Khốc trùng Khốc cố định mà không gặp cặp Hư thì còn đỡ, gặp đủ thì khẳng định sự buồn. Thêm Tang Hổ Kình Đà thì càng mệt.'],
      ['Lưu Kình Đà', 'Gặp nhiều sát bại tinh thì tai ương. Trùng Kình, Đà cố định rất đáng ngại, nhất là có Thất Sát hãm cùng cung.']
    ] },
    { t: 'h', x: 'Ba sao chuyển động', i: 'play' },
    { t: 'cards', cols: 3, items: [
      { t: 'Lưu Thái Tuế', i: 'target', tone: 'gold', x: 'Mọi thay đổi trong năm dính tới cung này. Vui hay buồn tùy cung ấy đẹp hay xấu, và có bao nhiêu sao Khốc Hư Tang Hổ Kình Đà hội về.' },
      { t: 'Lưu Lộc Tồn', i: 'c_tai', tone: 'jade', x: 'Nơi có lộc: ở hai cung của năm, hay Mệnh, Tài, Quan. Gặp Lộc Tồn, Thiên Mã cố định thì hanh thông. Gặp Không Kiếp, Song Hao thì hao tán.' },
      { t: 'Lưu Thiên Mã', i: 'compass', tone: 'blue', x: 'Nơi có thay đổi, di chuyển. Thường **ứng mạnh hơn** Thiên Mã cố định. Trùng hoặc chiếu Thiên Mã cố định thì gọi là “động”, càng chắc.' }
    ] },
    { t: 'table', head: ['Lưu Thiên Mã gặp', 'Nghĩa'], rows: [['Hạn tốt, không Tuần Triệt', 'Di chuyển, du lịch vui vẻ'], ['Lộc Tồn', 'Rất tốt'], ['Triệt, Thiên Hình, hạn xấu', 'Dễ tai nạn, chia ly liên quan đến cung ấy']] },
    { t: 'h', x: 'Quy trình đọc', i: 'steps' },
    { t: 'steps', items: [
      { t: 'Đặt 9 sao lên lá số', x: 'Dùng công cụ ở trên.' },
      { t: 'Xem hai cung của năm', x: 'Tiểu hạn và lưu niên đại hạn có đủ cặp nào không.' },
      { t: 'Rà 12 cung', x: 'Cung nào đủ hai, ba cặp xấu là nơi cần giữ. Cung nào có Lưu Lộc Tồn và sao sáng là nơi nên làm.' },
      { t: 'Nói thành kế hoạch', x: 'Một việc giữ, một việc làm.' }
    ] },
    { t: 'example', i: 'pen', title: 'Năm Bính Ngọ 2026 với lá số giả định', x: ['Tiểu hạn ở Thân (cung Phụ Mẫu): có Lưu Tang ngay tại cung, Lưu Hổ chiếu từ Dần, Lưu Khốc Hư từ Tý. Đủ hai cặp, thêm Lưu Mã.', 'Lưu niên đại hạn ở Thìn (cung Tử Tức): đủ một cặp Khốc Hư. Lưu Đà và Lưu Tang đều lẻ nên không tính. Nhẹ hơn cung tiểu hạn.', 'Lưu Lộc Tồn ở Tỵ, chiếu sang cung Quan có Lộc Tồn cố định.', 'Kế hoạch: để tâm sức khỏe cha mẹ, bớt đi đường xa khi mệt; thu nhập từ công việc chính vẫn đều, không đầu tư mới.'] },
    { t: 'note', tone: 'warn', x: 'Sao lưu nói về cung Tài nặng thì khuyên **đừng cho vay, đừng dồn vốn**. Không ai biết chắc mình sẽ mất bao nhiêu, nên đừng đoán.' }
  ],
  remember: ['Chín sao lưu: sáu bận lòng, ba chuyển động.', 'Đủ cặp mới tính.', 'Gặp sao cố định cùng tên thì rõ hơn.', 'Kết thành một việc giữ, một việc làm.']
}

export default lesson
