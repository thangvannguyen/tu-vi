import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'nam-cach-cuc',
  title: '5 cách cục phổ biến nhất', sub: 'Tử Phủ Vũ Tướng, Sát Phá Liêm Tham, Cơ Nguyệt Đồng Lương, Cự Nhật, Nhật Nguyệt', i: 'crown', min: 13,
  goals: ['Hiểu thế nào là một [[cách cục]] và khi nào thì “đủ cách”.', 'Nhận ra 5 cách cục phổ biến và tính cách tiêu biểu của từng cách.', 'Biết mỗi cách cần sao gì hỗ trợ và kỵ sao gì.'],
  blocks: [
    { t: 'lead', x: '[[Cách cục]] là một **bộ sao cùng xuất hiện** trong [[tam phương tứ chính]] của một cung — thường là cung Mệnh. Có đủ các sao của bộ thì mới thành cách; thiếu một sao là không đủ cách. Biết cách cục là có ngay “bức chân dung” khái quát của một người.' },
    { t: 'example', i: 'target', title: 'Thế nào là “đủ bộ”?', x: 'Cách Tử Phủ Vũ Tướng đòi hỏi cả 4 sao Tử Vi, Thiên Phủ, Vũ Khúc, Thiên Tướng cùng có mặt trong 4 cung: Mệnh, Di (chiếu Mệnh), Tài và Quan (tam hợp Mệnh). Chỉ có 3 trong 4 sao thì chưa thành cách.' },
    { t: 'fig', d: 'tamPhuong', o: { start: 3, menh: 3 }, title: 'Nhắc lại: 4 cung để tìm cách cục của Mệnh', cap: 'Mệnh, Di, Tài, Quan. Bấm ô khác để thử với các cung khác.' },

    { t: 'h', x: 'Tử Phủ Vũ Tướng — cách cục quyền quý', i: 'crown' },
    { t: 'p', x: 'Có hai “vua” là Tử Vi và Thiên Phủ nên đây là cách của **quyền quý, giàu sang**. Khi các sao sáng: người có đầu óc, tự chủ, có chí tiến thủ, thường giàu có và có địa vị; nếu không kinh doanh mà đi làm thuê thì cũng thường là “sếp lớn”.' },
    { t: 'compare', cols: [
      { t: 'Cần', i: 'check', tone: 'jade', items: ['**Tả Phụ – Hữu Bật**: vua cần bầy tôi; thiếu Tả Hữu thì khó làm nên việc.', '**Khôi – Việt**: thêm khả năng làm được việc, gặp quý nhân.', 'Sao càng sáng càng đẹp, không phạm Tuần Triệt.'] },
      { t: 'Hợp mạng', i: 'tho', tone: 'gold', items: ['**Mạng Thổ** hưởng trọn vẹn nhất (Tử Vi, Thiên Phủ đều hành Thổ).', 'Mạng Kim có Vũ Khúc thủ Mệnh: đẹp, nhưng kém hơn.', 'Mạng Thủy có Thiên Tướng thủ Mệnh: kém hơn nữa.'] }
    ] },
    { t: 'note', tone: 'info', x: 'Tử Phủ Vũ Tướng mà không sáng (chỉ đắc hay hãm) thì **cả đời không xấu**, chỉ là không đẹp, không quá sang giàu. Có sao sáng, sao mờ lẫn lộn thì chấm điểm từng sao ([bài #](#/hoc/nhap-mon/cham-diem-la-so)).' },

    { t: 'h', x: 'Sát Phá (Liêm) Tham — người hành động', i: 'shield' },
    { t: 'p', x: 'Thất Sát, Phá Quân, Tham Lang **luôn tam hợp** với nhau; Liêm Trinh có khi có mặt, có khi không nên để trong ngoặc. Đây là bộ của **võ nghiệp, binh nghiệp**, ngày nay cũng hợp kinh doanh vì là người dám nghĩ dám làm, quyết đoán, không ưa thủ tục rườm rà — dù kinh doanh không giỏi bằng Tử Phủ Vũ Tướng sáng.' },
    { t: 'compare', cols: [
      { t: 'Sáng (Miếu, Vượng, Đắc)', i: 'sun', tone: 'jade', items: ['Lập nghiệp gian nan nhưng thành công lừng lẫy.', 'Quả cảm, thẳng thắn, “ruột để ngoài da”, nói là làm.', 'Làm ăn với họ dễ chịu vì đàng hoàng, uy tín.'] },
      { t: 'Hãm', i: 'alert', tone: 'red', items: ['Đời lắm gian truân, dễ gây hại đủ điều.', 'Hoặc tính tình không quân tử, sống không phải Đạo.', 'Rất cần **Hóa Khoa** thủ Mệnh, hoặc **Tuần / Triệt** để bớt xấu.', 'Không nên kinh doanh — dễ phá sản.'] }
    ] },
    { t: 'h3', x: 'Ba vị tướng quản ba cặp “lính dữ”' },
    { t: 'p', x: 'Trong phụ tinh có 3 cặp hung tinh đáng gờm ([[Lục sát]]). Mỗi cặp có một chính tinh “quản”:' },
    { t: 'cards', cols: 3, items: [
      { i: 'shield', t: 'Phá Quân quản Không – Kiếp', x: 'Cặp đáng gờm nhất.', tone: 'red' },
      { i: 'shield', t: 'Thất Sát quản Kình – Đà', x: 'Đáng gờm thứ nhì.', tone: 'gold' },
      { i: 'shield', t: 'Tham Lang quản Hỏa – Linh', x: 'Nhẹ nhất trong ba cặp.', tone: 'blue' }
    ] },
    { t: 'p', x: '“Tướng” sáng thì “lính” dù hãm cũng nể mặt mà bớt quậy. “Tướng” hãm thì lính tốt hay xấu gì cũng cùng nhau gây rối cho đương số.' },
    { t: 'note', tone: 'key', title: 'Trúc la tam hạn', x: 'Chỉ dành cho người Mệnh có Sát Phá Tham: khi đại hạn hoặc tiểu hạn đi vào cung có Sát, Phá hay Tham thì đó là **bước ngoặt** — ngoặt tốt nếu các sao sáng, ngoặt xấu nếu các sao hãm.' },

    { t: 'h', x: 'Cơ Nguyệt Đồng Lương — người an phận, chuyên môn', i: 'lotus' },
    { t: 'p', x: 'Thường là người **ôn hòa, trung hậu, sống mực thước**, lo tròn bổn phận; đa số làm công chức hoặc nghề chuyên môn. Sáng sủa và gặp nhiều cát tinh thì có thể thành danh nhân trong văn chương, chuyên môn; không sáng thì làm công việc bình thường, chủ yếu làm thuê.' },
    { t: 'compare', cols: [
      { t: 'Cần (phải đủ bộ)', i: 'check', tone: 'jade', items: ['**Tam Hóa**: Hóa Khoa, Hóa Quyền, Hóa Lộc.', '**Quang Quý**: Ân Quang, Thiên Quý.', '**Long Phượng**: Long Trì, Phượng Các.'] },
      { t: 'Kỵ (cũng phải đủ cặp mới tính)', i: 'ban', tone: 'red', items: ['**Hỏa – Linh** xung phá.', '**Không – Kiếp**: gặp đủ cặp thì đời lên voi xuống chó.', 'Chỉ gặp một sao lẻ (ví dụ Địa Không mà không có Địa Kiếp) thì không tính là xấu.'] }
    ] },

    { t: 'h', x: 'Cự Nhật — người của lý lẽ', i: 'mouth' },
    { t: 'p', x: 'Thành cách khi tam phương tứ chính của Mệnh có đủ **Cự Môn** và **Thái Dương**.' },
    { t: 'compare', cols: [
      { t: 'Cả hai sáng', i: 'sun', tone: 'gold', items: ['Ăn nói, tư duy, lý luận sắc bén, ít ai cãi lại.', 'Cương trực, thẳng thắn.', 'Thời nay quân tử ít, tiểu nhân nhiều, nên nói thẳng mà không ai cãi lại được thì **dễ bị ghét, bị trù dập**.'] },
      { t: 'Cả hai hãm', i: 'moon', tone: 'blue', items: ['Nói nhiều, hay nói “tào lao”, nói ra người không ưa.', 'Hay mâu thuẫn nội tâm: nghĩ nhiều mà làm không tới nơi, rồi tự bực mình.'] }
    ] },

    { t: 'h', x: 'Nhật Nguyệt — Mặt Trời và Mặt Trăng', i: 'sun' },
    { t: 'p', x: 'Thái Dương (Nhật) hợp cung dương, người dương, sinh ban ngày, **mạng Hỏa**. Thái Âm (Nguyệt) ngược lại: hợp cung âm, người âm, sinh ban đêm, **mạng Thủy**. Một đặc điểm cần nhớ: Nhật Nguyệt **“chính bất như chiếu”** — đóng ngay tại cung không đẹp bằng chiếu hay tam hợp về cung đó.' },
    { t: 'table', head: ['Vị trí', 'Tên cách', 'Ý nghĩa'], rows: [
      ['Nhật ở Ngọ (mạng Hỏa)', 'Nhật lệ trung thiên', 'Đệ nhất cách của Thái Dương — mặt trời giữa trưa. Nhưng Hỏa quá nhiều dễ quá cương, “cứng quá thì gãy”.'],
      ['Nguyệt ở Tý (mạng Thủy)', '—', 'Đệ nhất cách của Thái Âm.'],
      ['Nhật ở Mão', 'Nhật xuất lôi môn', 'Mặt trời mọc ở “cửa sấm” — tốt, hợp mạng Hỏa, kém cách Nhật ở Ngọ.'],
      ['Nguyệt ở Hợi', 'Nguyệt lãng thiên môn', 'Trăng sáng ở “cửa trời” — tốt, hợp mạng Thủy, kém cách Nguyệt ở Tý.'],
      ['Nhật Nguyệt đồng cung Sửu hoặc Mùi', 'Nhật Nguyệt tranh huy', 'Hai vầng sáng tranh nhau. Mệnh đóng ngay đó thì trung bình, công danh khó hiển đạt: “những người bất hiển công danh, cũng vì Nhật Nguyệt đồng tranh Sửu Mùi”. Cần Hóa Kỵ và/hoặc Tuần mới sáng ra.'],
      ['Mệnh ở Mùi, Nhật Nguyệt đồng cung ở Sửu chiếu sang', 'Nhật Nguyệt chiếu bích', 'Đẹp hơn đóng tại chỗ. Có Hóa Kỵ ở Mùi thì thành cách “tường vân ấp Nhật Nguyệt” (mây lành ôm mặt trời, mặt trăng); thêm một sao Không, nhất là Tuần, thì toàn mỹ, quý hiển cả đời.'],
      ['Mệnh vô chính diệu ở Mùi, Nhật ở Mão và Nguyệt ở Hợi tam hợp về', 'Nhật Nguyệt tịnh minh', 'Cách thông minh tuyệt đỉnh.']
    ] },
    { t: 'link', href: '#/cong-cu/do-sang', i: 'sun', title: 'Tra độ sáng chính tinh', x: 'Xem sao của bạn sáng hay hãm ở cung đang đóng trước khi kết luận về cách cục.' }
  ],
  remember: ['Cách cục = bộ sao có mặt **đủ** trong tam phương tứ chính (thường xét ở Mệnh).', 'Tử Phủ Vũ Tướng: quyền quý; cần Tả Hữu, Khôi Việt; hợp mạng Thổ nhất; hãm thì chỉ không đẹp.', 'Sát Phá Tham: hành động, võ nghiệp, kinh doanh; hãm thì xấu, cần Hóa Khoa hoặc Tuần Triệt.', 'Cơ Nguyệt Đồng Lương: an phận, chuyên môn; cần Tam Hóa, Quang Quý, Long Phượng; kỵ Hỏa Linh, Không Kiếp.', 'Nhật Nguyệt “chính bất như chiếu”: chiếu về đẹp hơn đóng tại chỗ.']
}

export default lesson
