import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'muoi-hai-cung',
  title: '12 cung trên lá số và ý nghĩa', sub: 'Mỗi cung là một mảng của cuộc đời', i: 'c_menh', min: 10,
  goals: ['Thuộc thứ tự 12 cung bắt đầu từ Mệnh.', 'Hiểu mỗi cung nói về mảng nào của cuộc đời.', 'Biết các nhóm [[Tứ Sinh]], [[Tứ Bại]], [[Tứ Mộ]].', 'Nhận ra 4 bộ tam hợp cung.'],
  blocks: [
    { t: 'lead', x: 'Lá số chia cuộc đời thành **12 mảng**, mỗi mảng là một [[cung]]. Muốn biết chuyện tiền bạc thì xem cung Tài, chuyện con cái thì xem cung Tử… Bài này giúp bạn biết “tìm gì ở đâu”.' },
    { t: 'h', x: 'Ba nhóm vị trí: Tứ Sinh, Tứ Bại, Tứ Mộ', i: 'grid' },
    { t: 'cards', cols: 3, items: [
      { i: 'compass', t: 'Tứ Sinh (Tứ Mã)', x: 'Dần, Thân, Tỵ, Hợi — **bốn góc** của lá số.', tone: 'jade' },
      { i: 'target', t: 'Tứ Bại (Tứ Chính)', x: 'Tý, Ngọ, Mão, Dậu — **chính giữa** bốn cạnh.', tone: 'blue' },
      { i: 'tho', t: 'Tứ Mộ', x: 'Thìn, Tuất, Sửu, Mùi — bốn ô còn lại, đều hành **Thổ**.', tone: 'gold' }
    ] },
    { t: 'fig', d: 'chiWheel', o: { mode: 'tudia' }, title: 'Tứ Sinh – Tứ Bại – Tứ Mộ' },
    { t: 'h', x: 'Thứ tự 12 cung', i: 'steps' },
    { t: 'p', x: 'Bắt đầu từ cung Mệnh, đi **theo chiều kim đồng hồ**: **Mệnh → Phụ Mẫu → Phúc Đức → Điền Trạch → Quan Lộc → Nô Bộc → Thiên Di → Tật Ách → Tài Bạch → Tử Tức → Phu Thê → Huynh Đệ**. Thứ tự này không bao giờ đổi — bạn cần thuộc lòng.' },
    { t: 'note', tone: 'tip', title: 'Tên gọi tắt', x: 'Mệnh, Phụ, Phúc, Điền, Quan, Nô, Di, Tật (Ách), Tài, Tử, Phối (Phu/Thê), Bào (Huynh Đệ). Cung Phu Thê gọi là Phu trên lá số nữ, Thê trên lá số nam, gọi chung là Phối.' },
    { t: 'fig', d: 'cungPlacer', o: { menh: 10 }, title: 'Đặt 12 cung lên lá số', cap: 'Chọn vị trí cung Mệnh — 11 cung còn lại tự xếp theo chiều kim đồng hồ.' },
    { t: 'h', x: 'Ý nghĩa của từng cung', i: 'dict' },
    { t: 'fig', d: 'cungGrid', o: { text: [
      'Tính cách, diện mạo, mức tốt xấu của **bổn mạng** cả đời. Trước 3x tuổi ảnh hưởng 100%, sau đó Mệnh và Thân mỗi bên một nửa.',
      'Cha mẹ có hòa thuận, đủ đôi, sống thọ không; lúc nhỏ được nuôi nấng đàng hoàng không; có gần gũi không; được nhờ hay phải khổ vì cha mẹ.',
      'Phúc mình được hưởng nhiều hay ít; dòng họ đời này có mạnh, có tốt không.',
      'Nhà đất, và cả sự nghiệp, cơ sở kinh doanh; đầu tư bất động sản có thuận không.',
      'Công danh, nghề nghiệp: chức tước cao thấp, làm việc thuận hay không, hợp nghề gì.',
      'Mọi mối quan hệ: vợ chồng, anh em, bạn bè, cộng sự, cấp trên cấp dưới, người yêu, bồ nhí. Khổ, thiệt vì người hay nhờ được người.',
      'Xã hội tác động lên mình: ra ngoài có thuận không, có hay đi, dễ đi xa không, có địa vị, được nể trọng không.',
      'Bệnh tật và tai nạn: bệnh gì, nặng nhẹ, tai ách bất ngờ có qua được không; phần nào cho biết thọ yểu, bình yên.',
      'Tiền bạc: khả năng kiếm, giữ, và nguy cơ mất tiền, hao tiền. Luôn xem cùng cung Điền.',
      'Con cái: có hay không, dễ hay khó có, nhiều hay ít, trai hay gái, dễ nuôi không, có khổ vì con không.',
      'Tình duyên, hôn nhân và cuộc sống sau khi cưới; có nguy cơ chia ly, có nhiều vợ/chồng không.',
      'Anh chị em: có hay không, nhiều hay ít, có tương trợ nhau không.'
    ] }, title: '12 cung, 12 mảng đời', wide: true },
    { t: 'h3', x: 'Vài điểm cần lưu ý' },
    { t: 'ul', items: [
      '**Mệnh** nói về cả cuộc đời. Nhưng sau khoảng **3x tuổi** (x là số Cục, ví dụ Thủy Nhị Cục → 32 tuổi) thì phải xét thêm cung [[Cung Thân|Thân]]: lúc này Mệnh và Thân mỗi bên chiếm khoảng một nửa ảnh hưởng.',
      '**Phúc Đức** có hai nghĩa: phúc phần mình được hưởng (tác giả cho đó là phúc của các đời trước của chính linh hồn mình) và dòng họ đời này có mạnh, tốt không.',
      '**Điền Trạch** ngoài nhà đất còn chỉ cơ ngơi, cơ sở kinh doanh, sự nghiệp.',
      '**Tài Bạch** nên luận chung với **Điền Trạch**: có người cung Tài xấu nhưng cung Điền đẹp — không nhiều tiền mặt nhưng có nhà đất, không thể gọi là nghèo.',
      '**Thiên Di** có hai cách hiểu. Cách phổ biến (sách theo cách này): môi trường xã hội tác động lên ta — Di tốt thì ra ngoài thuận lợi, hay đi xa, có địa vị. Cách của cụ Thiên Lương: Di là lực lượng đối kháng với ta, Di đẹp lại không có lợi.'
    ] },
    { t: 'h', x: 'Bốn bộ tam hợp cung', i: 'target' },
    { t: 'p', x: 'Cứ từ một cung đếm thêm 4 cung (không tính cung xuất phát) là đến cung [[tam hợp]] thứ nhất, đếm thêm 4 nữa là cung thứ hai. 12 cung chia thành 4 bộ, mỗi bộ là một tam giác trên lá số:' },
    { t: 'cards', cols: 4, items: [
      { i: 'c_menh', t: 'Mệnh – Tài – Quan', x: 'Bộ quan trọng nhất: con người, tiền bạc, sự nghiệp.', tone: 'gold' },
      { i: 'c_phumau', t: 'Phụ – Nô – Tử', x: 'Cha mẹ, bạn bè/cộng sự, con cái.', tone: 'blue' },
      { i: 'c_phuc', t: 'Phúc – Di – Phối', x: 'Phúc đức, xã hội, hôn nhân.', tone: 'jade' },
      { i: 'c_dien', t: 'Điền – Ách – Bào', x: 'Nhà đất, bệnh tật tai ách, anh em.', tone: 'red' }
    ] },
    { t: 'p', x: 'Vì sao các cung tam hợp quan trọng? Khi xem một cung, ta luôn phải xem cả các cung chiếu và hợp với nó — gọi là [[tam phương tứ chính]] ([bài #](#/hoc/nhap-mon/than-cu-tam-phuong)).' }
  ],
  remember: ['Thứ tự: Mệnh, Phụ, Phúc, Điền, Quan, Nô, Di, Tật, Tài, Tử, Phối, Bào — theo chiều kim đồng hồ.', 'Tứ Sinh: Dần Thân Tỵ Hợi; Tứ Bại: Tý Ngọ Mão Dậu; Tứ Mộ: Thìn Tuất Sửu Mùi.', 'Trước 3x tuổi xem Mệnh là chính; sau đó Mệnh và Thân mỗi bên một nửa.', 'Tài Bạch nên luận chung với Điền Trạch.', '4 bộ tam hợp: Mệnh–Tài–Quan, Phụ–Nô–Tử, Phúc–Di–Phối, Điền–Ách–Bào.']
}

export default lesson
