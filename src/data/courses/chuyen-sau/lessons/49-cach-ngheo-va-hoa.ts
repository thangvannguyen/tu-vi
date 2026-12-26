import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cach-ngheo-va-hoa',
  title: 'Cách nghèo, cách họa', sub: 'Bần tiện cục, nghèo nhà đất, nghèo tiền, tàn tật, yểu', i: 'c_tai', min: 12,
  goals: ['Nhận ra các bộ sao làm hao tiền, khó giữ nhà.', 'Biết Không Kiếp ở Tài vận hành ra sao.', 'Không kết luận từ một yếu tố.'],
  blocks: [
    { t: 'lead', x: 'Các cách này nghe rất nặng. Hai điều cứu được: **Tuần Triệt** đóng đúng chỗ, và nhiều **sao tốt** hội về. Có đủ hai điều ấy thì cách xấu còn có thể thành tốt.' },
    { t: 'h', x: 'Bần tiện cục', i: 'alert' },
    { t: 'table', head: ['Cách', 'Điều kiện', 'Nghĩa'], rows: [
      ['Sinh bất phùng thời', 'Liêm Trinh ở Dần Thân gặp Tuần Triệt', 'Sinh không gặp thời'], ['Nhất sinh cô bần', 'Phá Quân ở Dần Thân gặp nhiều sát tinh hãm', 'Một đời cô độc, nghèo'],
      ['Tài dữ tù cừu', 'Vũ Khúc hay Liêm Trinh hãm, nhiều sát tinh', 'Tác giả không chắc nghĩa tên gọi, chỉ biết là xấu'], ['Nhật Nguyệt tàng hung', 'Nhật Nguyệt hãm thủ, chiếu hay giáp Mệnh', 'Tác giả cho là không xấu nhiều, chỉ kém tốt'],
      ['Quân tử tại dã', 'Mệnh có nhiều sát tinh hãm', 'Người tốt sa cơ, không được dùng'], ['Lộc phùng lưỡng sát', 'Một Lộc ở Mệnh, Không Kiếp cùng cung', 'Nghèo'],
      ['Mã lai Không Vong', 'Thiên Mã ở Mệnh gặp Tuần Triệt', 'Ngựa què'], ['Lộc xung Mã khốn', 'Hạn có Sát, Lộc, Mã mà gặp tam Không', 'Lộc Mã nguy khốn']
    ], cap: 'Xấu nhất là Mệnh ở Dần Thân Tỵ Hợi gặp nhiều sát tinh. Cả Phúc, Tài, Điền đều xấu thì mới là nghèo hèn.' },
    { t: 'h', x: 'Khó về nhà đất: xem cung Điền', i: 'c_dien' },
    { t: 'table', head: ['Mức', 'Các bộ sao ở cung Điền'], rows: [
      ['Không có tài sản', 'Phá Quân ở Dần Thân. Thất Sát ở Thìn Tuất. Đồng Cự. Cự Môn ở Thìn Tuất Tỵ. Vũ Sát. Nhật hãm, Nguyệt hãm.'],
      ['Có chút di sản mà không giữ được, phải tự lập chậm và khó, nhiều khi xa quê', 'Tử Sát, Tử Phá, Vũ Phá, Liêm Tham. Liêm Trinh ở Dần Thân. Cự Nhật ở Thân. Tham Lang ở Dần Thân Tý Ngọ. Cự Môn ở Hợi Tý Ngọ. Thất Sát ở Tý Ngọ. Phá Quân ở Thìn Tuất.'],
      ['Khá hơn', 'Liêm Phủ: có di sản, về sau sa sút. Liêm Sát: chậm có của. Liêm Phá: lập nghiệp hỏng buổi đầu. Nhật Lương ở Dậu: về già mới có nhà đất.']
    ] },
    { t: 'h', x: 'Khó về tiền: xem cung Tài', i: 'c_tai' },
    { t: 'p', x: '**Nghèo, nợ nần, hoang phí**: Liêm Tham (còn dễ vướng tù vì tiền), Phá Quân ở Dần Thân, Thất Sát ở Thìn Tuất, Tham Lang ở Dần Thân Tý Ngọ.' },
    { t: 'table', head: ['Bộ sao ở Tài', 'Dòng tiền'], rows: [
      ['Tử Sát', 'Kiếm nhanh'], ['Tử Phá', 'Đầu chật vật, càng về sau càng sung túc'], ['Tử Tham', 'Bình thường, có hương hỏa nhưng sau sa sút'], ['Liêm Trinh Dần Thân', 'Phải cạnh tranh, chậm mà chắc'], ['Liêm Phủ', 'Giàu lớn, giữ được'], ['Liêm Sát', 'Thất thường, hết lại có'], ['Liêm Phá', 'Dễ kiếm thời loạn, hay bị họa vì tiền'],
      ['Đồng Cự', 'Ra vào thất thường'], ['Vũ Phá', 'Vào rồi lại ra hết'], ['Vũ Sát', 'Tự lập, đầu vất vả'], ['Cự Môn Hợi Tý Ngọ', 'Tự lập, phát nhanh lúc loạn'], ['Cự Môn Thìn Tuất Tỵ', 'Thất thường, kiện tụng, thị phi vì tiền'], ['Thất Sát Tý Ngọ', 'Thất thường, có hoạnh tài'], ['Phá Quân Thìn Tuất', 'Thất thường, hết lại có']
    ] },
    { t: 'h', x: 'Không Kiếp ở cung Tài', i: 'refresh' },
    { t: 'compare', cols: [
      { t: 'Hãm', i: 'ban', tone: 'red', items: ['Kiếm được nhưng không giữ được.', 'Tiền phải đi ra: bị giật, bị lừa, phá sản, hay phải lo cho người khác.'] },
      { t: 'Đắc ở Dần Thân Tỵ Hợi', i: 'alert', tone: 'gold', items: ['Ban đầu phát, bay lên rất nhanh.', 'Cuối cùng cũng mất. Lên càng cao, té càng đau.'] }
    ] },
    { t: 'p', x: 'Giàu nghèo vẫn tùy độ tốt của cung Tài. Không Kiếp chỉ nói về **mất tiền**, không nói về kiếm được bao nhiêu.' },
    { t: 'h', x: 'Các cách họa khác', i: 'shield' },
    { t: 'kv', items: [
      ['Hoang đàng', 'Mệnh hay Thân có nhiều sát tinh cùng Đào Hồng Hỷ Riêu, chính tinh hãm: say tửu sắc, tự chuốc họa. Tham Lang hãm ở Mệnh: chơi bời phóng đãng.'],
      ['Tàn tật, phá tướng', 'Phúc xấu, Ách xấu, không sao giải, Mệnh gặp sát bại tinh, chính tinh hãm (nhất là Sát Phá Liêm Tham Tướng Cự). Kình Đà ở Mệnh gặp Hỏa Linh hợp chiếu: hay đau lưng, có tật ở lưng, hoặc bệnh phải ngồi một chỗ.'],
      ['Yểu', 'Mệnh, Thân, Phúc đều xấu, đại hạn cũng xấu. Câu “Thất Sát hãm ở Thân, phi bần tắc yểu” nghĩa là giàu thì chết sớm, nghèo lại thọ. Không thể chỉ dựa vào một yếu tố này.'],
      ['Trộm cướp', 'Mệnh có Sát Phá Tham hãm, gặp thêm nhiều sát bại tinh.']
    ] },
    { t: 'h', x: 'Ai cứu được ai?', i: 'checkc' },
    { t: 'table', head: ['Cách khó', 'Sao giải'], rows: [['Sát Phá Tham hãm', 'Tuần Triệt, Hóa Khoa'], ['Liêm Tham Tỵ Hợi', 'Tuần Triệt, Thiên Không, Hóa Kỵ cùng cung'], ['Nhật Nguyệt hãm', 'Tuần Triệt, Hóa Kỵ, Đào Hồng Hỷ'], ['Nhật Nguyệt Sửu Mùi', 'Hóa Kỵ, Tuần'], ['Mệnh vô chính diệu, nhiều sát tinh', 'Triệt ở Mệnh, cung Phúc tốt']] },
    { t: 'note', tone: 'heart', title: 'Đổi lời phán thành việc làm', x: '“Đừng cho vay miệng, đừng dồn vốn một chỗ” có ích hơn “số hao tài”.' }
  ],
  remember: ['Xét cả Phúc, Tài, Điền rồi mới nói nghèo.', 'Không Kiếp nói về mất tiền.', 'Tuần Triệt làm nhẹ cách xấu.', 'Không đoán yểu từ một sao.']
}

export default lesson
