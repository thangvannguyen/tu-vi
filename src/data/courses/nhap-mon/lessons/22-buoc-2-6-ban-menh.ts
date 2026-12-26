import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'buoc-2-6-ban-menh',
  title: 'Bước 2 đến 6: Đọc bổn mạng', sub: 'Âm dương ngũ hành, Cục và Mệnh, Tứ địa, vòng Thái Tuế, vòng Trường Sinh', i: 'user', min: 13,
  goals: ['Biết việc của từng bước từ 2 đến 6.', 'Đọc được Mệnh qua vị trí Tứ Sinh, Tứ Bại, Tứ Mộ.', 'Biết bước nào quan trọng, bước nào chỉ tham khảo.'],
  blocks: [
    { t: 'lead', x: 'Năm bước này chỉ nhìn vào **bổn mạng**, chưa đụng đến chính tinh. Chúng cho biết ta được “Trời cho” thuận đến đâu và tính khí ra sao.' },
    { t: 'h', x: 'Bước 2: Âm dương, ngũ hành (đọc cho biết)', i: 'yinyang' },
    { t: 'ul', items: [
      '**Âm dương**: giờ, ngày, tháng, năm sinh và cung an Mệnh cùng âm hoặc cùng dương là tốt.',
      '**Ngũ hành bốn trụ**: hành nạp âm của năm sinh ra tháng, tháng sinh ra ngày, ngày sinh ra giờ là rất tốt.',
      '**Cung Mệnh**: hành của cung an Mệnh sinh cho hành bản mạng là tốt.'
    ] },
    { t: 'example', i: 'pen', title: 'Áp vào lá số mẫu', items: [
      'Năm Mậu Tý (Tích Lịch **Hỏa**), tháng Canh Thân (Thạch Lựu **Mộc**), ngày Canh Thìn (Bạch Lạp **Kim**), giờ Tân Tỵ (Bạch Lạp **Kim**).',
      'Hỏa không sinh Mộc, Mộc không sinh Kim, Kim với Kim chỉ tương hòa: phần này **không được tốt**.',
      'Mệnh ở Mão hành Mộc, mạng Hỏa: Mộc sinh Hỏa, phần này **tốt**.'
    ] },
    { t: 'note', tone: 'heart', title: 'Tác giả bỏ qua bước này', x: 'Đó chỉ là “Trời cho” nhiều hay ít. “Tận nhân lực, tri thiên mạng”: cứ nỗ lực hết sức, được bao nhiêu thì được. “Thiểu dục tri túc, tri túc thường lạc”: muốn ít, biết đủ thì vui.' },
    { t: 'h', x: 'Bước 3: Cục và Mệnh', i: 'scale' },
    { t: 'p', x: 'Có 5 Cục: Thủy Nhị, Mộc Tam, Kim Tứ, Thổ Ngũ, Hỏa Lục. Chữ đầu là hành, chữ sau là con số. Ví dụ **Thổ Ngũ Cục**: hành Thổ, số 5, vậy tiền vận là trước 35 tuổi, các đại vận là 5–14, 15–24, 25–34, 35–44…' },
    { t: 'table', head: ['Hạng', 'Quan hệ', 'Ví dụ mạng Thủy', 'Nghĩa'], rows: [
      ['1', 'Cục sinh Mệnh', 'Cục Kim', 'Sướng nhất, đời trải thảm đỏ, “há miệng sung rụng trúng miệng”.'],
      ['2', 'Mệnh sinh Cục', 'Cục Mộc', 'Lao tâm vì thiên hạ. Lá số rất tốt thì lưu danh; không thì làm nhiều hưởng ít, vì người trước, vì mình sau. Người đời cho là không đẹp, nhưng theo Đạo lại là đẹp.'],
      ['3', 'Tương hòa', 'Cục Thủy', 'Khá, ta và đời hòa hợp, thuận lợi.'],
      ['4', 'Mệnh khắc Cục', 'Cục Hỏa', 'Thấy không hợp xã hội, không hứng thú làm. Đã đủ rồi thì cũng tốt, còn trẻ thì bất lợi cho tài, danh.'],
      ['5', 'Cục khắc Mệnh', 'Cục Thổ', 'Bị cản trở, nỗ lực nhiều hơn mà thành tựu ít hơn người khác hoặc ít hơn mong đợi. Ít hơn, chứ không phải là thiếu.']
    ] },
    { t: 'p', x: 'Tác giả cũng thuộc trường hợp Cục khắc Mệnh. Đúng là không gặp hoàn cảnh thuận lợi, nhưng khi đã hiểu và sống theo Đạo thì thấy vẫn ổn.' },
    { t: 'fig', d: 'cucMenh', title: 'Xem Cục và Mệnh của bạn' },
    { t: 'h', x: 'Bước 4: Mệnh ở Tứ địa nào? (tham khảo)', i: 'grid' },
    { t: 'table', head: ['Nhóm', 'Chủ về', 'Mệnh đóng ở đây'], rows: [
      ['**Tứ Sinh** (Tứ Mã): Dần, Thân, Tỵ, Hợi', 'Vị trí của Thiên Mã: lao nhọc, thay đổi, di chuyển.', 'Bất ổn, dễ bị hoàn cảnh tác động, phải thay đổi mới phát tài. Gặp thêm sao động (Thiên Mã, Thiên Cơ, Thái Dương, Thái Âm) thì vất vả, bận rộn.'],
      ['**Tứ Bại** (Đào Hoa): Tý, Ngọ, Mão, Dậu', 'Vị trí của Đào Hoa: bất hạnh.', 'Đa đoan, không chung thủy, ham tửu sắc, thích giao du, phiêu bạt, tình duyên phức tạp; coi đời như trò chơi.'],
      ['**Tứ Mộ** (Khổ): Thìn, Tuất, Sửu, Mùi', 'Vị trí của Cô Quả: cô độc.', 'Bảo thủ, thẳng, trung thành, vất vả, cam phận, tha hương. Riêng Thìn, Tuất tìm cách bứt ra nên càng dễ xa quê, độc đoán, thích đổi mới, biết đi tắt để thành công.']
    ] },
    { t: 'h', x: 'Bước 5: Mệnh và vòng Thái Tuế', i: 'cycle' },
    { t: 'p', x: 'Bước này nói rõ tính khí nhất. Nghĩa của từng sao đã có ở [bài #](#/hoc/nhap-mon/ba-vong-sao); ở đây là nét chung của mỗi tam hợp:' },
    { t: 'cards', cols: 2, items: [
      { i: 'shield', t: 'Thái Tuế – Quan Phù – Bạch Hổ', x: 'Mệnh nằm trong tam hợp tuổi. Tự thấy mình có trách nhiệm, hào hiệp, “anh hùng thấy chuyện bất bình chẳng tha”. Có khi tự kiêu; bị ghét nhưng vẫn được nể.', tone: 'jade' },
      { i: 'compass', t: 'Thiếu Dương – Tử Phù – Phúc Đức', x: 'Luôn dính Thiên Không: đứng ở **ngã ba đường**. Biết đi thì gặp Tứ Đức, lầm lỗi thì gặp Thiên Không, có cũng hoàn không.', tone: 'gold' },
      { i: 'alert', t: 'Tang Môn – Điếu Khách – Tuế Phá', x: 'Hay bất mãn, than vãn, gặp nhiều nghịch cảnh. Có **Thiên Mã cùng hành bản mạng** trong tam phương tứ chính thì lại đủ nghị lực vượt khó mà thành công.', tone: 'red' },
      { i: 'heart', t: 'Trực Phù – Thiếu Âm – Long Đức', x: 'Hiền, hay nhường, không ưa hơn thua. Bị đời bạc đãi nhưng tỉnh ra vẫn thấy tươi, vì có Hồng Loan tô điểm hoặc Lộc Tồn nhỏ giọt đền bù.', tone: 'blue' }
    ] },
    { t: 'h3', x: 'Thiên Không ở đâu thì khôn kiểu gì?' },
    { t: 'table', head: ['Thiên Không ở', 'Biểu hiện'], rows: [
      ['Tứ Bại (Tý Ngọ Mão Dậu)', 'Sắc sảo, lấn lướt, phải hơn người mới chịu. Ở Mệnh là lấn bằng tư tưởng, ở Thân (Thân cư) là lấn bằng hành động.'],
      ['Tứ Mộ (Thìn Tuất Sửu Mùi)', 'Chỗ phá tán mạnh nhất: thích đạp đổ cái cũ, làm lại theo ý mình.'],
      ['Tứ Sinh (Dần Thân Tỵ Hợi)', 'Có Hồng Loan đi kèm: đời có có không không, khéo tu thì tránh được phiền não.']
    ], cap: 'Bản in ghi Tứ Chính là “Tỵ Ngọ Mão Dậu”, có lẽ in nhầm chữ Tý.' },
    { t: 'note', tone: 'info', title: 'Thiên Mã cùng hành là sao?', x: 'Thiên Mã chỉ ở bốn góc và mang hành của cung: Dần Mộc, Thân Kim, Tỵ Hỏa, Hợi Thủy. Người mạng Mộc phải gặp Mã ở Dần mới tính.' },
    { t: 'h', x: 'Bước 6: Mệnh và vòng Trường Sinh', i: 'seed' },
    { t: 'kv', items: [
      ['Sinh – Vượng – Mộ', 'Sống đàng hoàng ngay thẳng, chết mộ được yên.'],
      ['Dục – Suy – Tuyệt', 'Ham sống vội, ăn xổi ở thì, chạy theo bả ở đời, ra đi chẳng để lại gì.'],
      ['Đới – Bệnh – Thai', 'Trải qua mọi cảnh ngộ, lên cao rồi xuống, đời như giấc mộng.'],
      ['Quan – Tử – Dưỡng', 'Lên xuống vẫn giữ uy tín, giấy rách giữ lấy lề.']
    ] }
  ],
  remember: ['Bước 2 và bước 4 chỉ để tham khảo.', 'Cục sinh Mệnh tốt nhất, Cục khắc Mệnh xấu nhất.', 'Bước 5 cho biết tính khí rõ nhất.', 'Nhóm Thiếu Dương, Tử Phù, Phúc Đức ở ngã ba đường: sống đúng thì gặp Tứ Đức, sai thì gặp Thiên Không.', 'Tang, Điếu, Tuế Phá có Thiên Mã cùng hành thì đủ sức vượt khó.']
}

export default lesson
