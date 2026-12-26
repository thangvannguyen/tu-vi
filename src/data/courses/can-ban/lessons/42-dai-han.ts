import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'dai-han',
  title: 'Bước 12: Xem đại hạn', sub: 'Thiên thời, Địa lợi, Nhân hòa bằng con số', i: 'timeline', min: 5,
  goals: ['Tìm được cung đại hạn của mình.', 'Chấm được ba yếu tố rồi cộng lại.', 'Biết nửa đầu hay nửa sau mạnh hơn.'],
  blocks: [
    { t: 'lead', x: 'Đại hạn là 10 năm đi qua một cung. Hỏi đơn giản: **thời** có thuận không, **đất** có hợp không, **sao** trong cung có tốt không?' },
    { t: 'fig', d: 'bars', o: { rows: [['Thiên thời', 60, 'gold', '60%'], ['Nhân hòa', 30, 'jade', '30%'], ['Địa lợi', 10, 'blue', '10%']], max: 60 }, title: 'Trọng số ba yếu tố' },
    { t: 'note', tone: 'key', title: 'Công thức', x: 'Điểm đại hạn = 0,6 × Thiên thời + 0,3 × Nhân hòa + 0,1 × Địa lợi. Mỗi yếu tố chấm trên 10.' },
    { t: 'h', x: 'Chấm Thiên thời', i: 'sun' },
    { t: 'p', x: 'So hành **tam hợp tuổi** với hành **tam hợp cung hạn**.' },
    { t: 'table', head: ['Điểm', 'Quan hệ', 'Mười năm đó'], rows: [['**10**', 'Cùng hành', 'Tốt nhất'], ['**8**', 'Hạn sinh tuổi', 'Tốt nhì. Như đứa con được cưng chiều, nhưng luôn có Thiên Không'], ['**6**', 'Tuổi sinh hạn', 'Khá. Như mẹ lo cho con, làm 10 hưởng 7, 8. Nỗ lực nhiều thì hưởng nhiều'], ['**4**', 'Tuổi khắc hạn', 'Thấy không hợp, không thiết phấn đấu nên thành tựu không nhiều. Đổi cách nghĩ thì cải thiện được'], ['**2**', 'Hạn khắc tuổi', 'Xấu nhất. Như bị trói tay chân']] },
    { t: 'h3', x: 'Bảng tra nhanh' },
    { t: 'table', head: ['Tuổi', 'Hạn Tỵ Dậu Sửu', 'Hạn Thân Tý Thìn', 'Hạn Hợi Mão Mùi', 'Hạn Dần Ngọ Tuất'], rows: [['**Tỵ Dậu Sửu** (Kim)', '10', '6', '4', '2'], ['**Thân Tý Thìn** (Thủy)', '8', '10', '6', '4'], ['**Hợi Mão Mùi** (Mộc)', '2', '8', '10', '6'], ['**Dần Ngọ Tuất** (Hỏa)', '4', '2', '8', '10']] },
    { t: 'example', i: 'calc', title: 'Tuổi Ngọ, hành Hỏa', x: ['Hạn ở Dần, Ngọ, Tuất: cùng Hỏa, 10 điểm. Ở Hợi, Mão, Mùi: Mộc sinh Hỏa, 8 điểm. Ở Tỵ, Dậu, Sửu: Hỏa khắc Kim, 4 điểm. Ở Thân, Tý, Thìn: Thủy khắc Hỏa, 2 điểm.', 'Hỏa sinh Thổ là 6 điểm, nhưng tam hợp không có hành Thổ nên tuổi này không có trường hợp đó.'] },
    { t: 'h', x: 'Hạn sinh tuổi: vì sao có Thiên Không?', i: 'door' },
    { t: 'p', x: 'Trời không cho ai quá nhiều. Hạn này quá tốt nên có Thiên Không để cân lại: được rồi sẽ mất. Có sách vì vậy xếp hạn này là **xấu**. Tác giả xếp **tốt nhì**, vì có cách ứng xử:' },
    { t: 'steps', items: [{ t: 'Chủ động cho đi', x: 'Làm ăn được thì tự trích một phần cho người nghèo khổ. Tự mình làm cho “không” theo cách đẹp nhất.' }, { t: 'Xem có Hóa Khoa đồng cung không', x: 'Có thì hóa giải được Thiên Không.' }] },
    { t: 'h', x: 'Hạn khắc tuổi: nên làm gì?', i: 'shield' },
    { t: 'p', x: 'Phúc, Mệnh, Thân tốt thì thành tựu khiêm tốn. Phúc, Mệnh, Thân xấu thì có thể phá sản, nhiều tai ách. Gặp hạn này nên **thu nhỏ lại**, bình yên đã là may. Đây cũng là dịp quay vào bên trong để nhận ra nhiều điều.' },
    { t: 'h', x: 'Chấm Địa lợi', i: 'compass' },
    { t: 'p', x: 'So **bản mệnh** (nạp âm) với hành của chính **cung hạn**. Dùng cho cả đại hạn và tiểu hạn.' },
    { t: 'table', head: ['Bản mệnh', 'Thân, Dậu (Kim)', 'Hợi, Tý (Thủy)', 'Dần, Mão (Mộc)', 'Tỵ, Ngọ (Hỏa)', 'Thìn Tuất Sửu Mùi (Thổ)'], rows: [['**Kim**', '8', '6', '4', '2', '10'], ['**Thủy**', '10', '8', '6', '4', '2'], ['**Mộc**', '2', '10', '8', '6', '4'], ['**Hỏa**', '4', '2', '10', '8', '6'], ['**Thổ**', '6', '4', '2', '10', '8']], cap: 'Cung sinh mạng 10, cùng hành 8, mạng sinh cung 6, mạng khắc cung 4, cung khắc mạng 2.' },
    { t: 'note', tone: 'tip', title: 'Khác nhau một chỗ', x: 'Thiên thời chuộng **cùng hành** nhất. Địa lợi chuộng **được sinh** nhất.' },
    { t: 'h', x: 'Chấm Nhân hòa', i: 'users' },
    { t: 'p', x: 'Đọc cung hạn như đọc một cung ở [bước 8](#/hoc/can-ban/buoc-7-den-11), rồi cho điểm trên 10. Để ý thêm:' },
    { t: 'ul', items: ['**Dòng sinh**: cung hạn sinh chính tinh, chính tinh sinh bản mệnh là thuận.', '**Hợp nhóm**: chính tinh ở hạn với chính tinh ở Mệnh cùng nhóm hay khác, có ưa nhau không.', '**Ghép bộ**: kết hợp sao của Mệnh, Thân, đại hạn, tiểu hạn.', '**Phúc, Mệnh, Thân**: tốt thì gặp hạn xấu cũng không đáng lo, vì giải được nhiều chuyện dữ.'] },
    { t: 'fig', d: 'dongFlow', title: 'Ba câu hỏi khi xem hạn' },
    { t: 'h', x: 'Mười năm không đều nhau', i: 'hourglass' },
    { t: 'table', head: ['Chính tinh', 'Hợp với', 'Mạnh ở'], rows: [['**Bắc đẩu**', 'Âm Nam, Dương Nữ', 'Nửa đầu hạn'], ['**Nam đẩu**', 'Dương Nam, Âm Nữ', 'Nửa sau hạn']], cap: 'Cung hạn có Tuần hoặc Triệt thì đảo ngược lại.' },
    { t: 'fig', d: 'daiVan', title: 'Chấm thử 9 đại vận', wide: true, cap: 'Cột Nhân hòa bạn tự nhập sau khi đọc sao của cung.' }
  ],
  remember: ['Thiên thời 60%, Nhân hòa 30%, Địa lợi 10%.', 'Thiên thời so tam hợp, Địa lợi so bản mệnh với cung.', 'Hạn khắc tuổi thì thu nhỏ lại.', 'Bắc đẩu nửa đầu, Nam đẩu nửa sau, Tuần Triệt đảo lại.']
}

export default lesson
