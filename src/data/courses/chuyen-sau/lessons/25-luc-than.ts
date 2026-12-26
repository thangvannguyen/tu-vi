import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'luc-than',
  title: 'Sao ở các cung người thân', sub: 'Phối, Tử, Phụ, Bào và Nô', i: 'users', min: 14,
  goals: ['Đọc năm cung về người theo cùng một khung.', 'Bỏ những con số và định kiến đã cũ.', 'Nhận ra bộ sao cần nói thật nhẹ.'],
  blocks: [
    { t: 'lead', x: 'Các cung này nói về **mối quan hệ giữa mình với người ấy**, không phải bản án cho người ấy. Muốn biết về họ, phải xem lá số của họ.' },
    { t: 'h', x: 'Khung đọc chung', i: 'target' },
    { t: 'table', head: ['Nhóm sao', 'Không khí của mối quan hệ'], rows: [
      ['Phúc tinh: Lương, Đồng, Quang Quý', 'Ấm, có tình nghĩa'],
      ['Quý tinh: Khôi Việt, Khoa', 'Người có học, biết điều'],
      ['Trợ tinh: Tả Hữu', 'Đỡ nhau; cung xấu thì có người chen vào'],
      ['Sao mạnh: Sát, Phá, Liêm', 'Hai bên đều cứng, cần khoảng cách'],
      ['Sao cô: Vũ Khúc, Lộc Tồn, Cô Quả', 'Ít người, ít nói, xa cách'],
      ['Cự Môn, Hóa Kỵ, Đà La', 'Hiểu lầm, lời qua tiếng lại'],
      ['Thiên Mã', 'Ở xa nhau'],
      ['Tuần Triệt', 'Đến muộn, hoặc đứt quãng rồi nối lại']
    ] },
    { t: 'h', x: 'Phu Thê', i: 'c_phoi' },
    { t: 'table', head: ['Sao', 'Gợi ý'], rows: [
      ['Tử Phủ, Thiên Phủ ở Tỵ Hợi', 'Bền, khá giả.'],
      ['Thiên Tướng', 'Bạn đời đảm, có chủ kiến; nên nể nhau.'],
      ['Đồng Lương, Cơ Lương', 'Dễ gặp qua người quen, hợp nhau.'],
      ['Nhật sáng, Nguyệt sáng', 'Tôn trọng nhau, cùng tiến.'],
      ['Thất Sát, Phá Quân, Tham Lang, Vũ Khúc', 'Nên lập gia đình muộn, khi cả hai đã chín.'],
      ['Đào Hồng', 'Cưới dễ; cần rõ ràng với bạn bè khác phái.'],
      ['Cự Kỵ, Tuần Triệt', 'Đi chậm, nói thẳng từ đầu.']
    ] },
    { t: 'p', x: 'Cung Quan luôn chiếu Phu Thê, nên cũng là nơi thứ hai để xem hôn nhân: công việc và gia đình kéo nhau.' },
    { t: 'h', x: 'Tử Tức', i: 'c_tu' },
    { t: 'note', tone: 'warn', title: 'Quên các con số đi', x: 'Sách ghi “5 con”, “3 trai 2 gái” là theo thời chưa có kế hoạch gia đình. Ngày nay chỉ đọc: **đông hay ít, sớm hay muộn, gần hay xa, dễ hay khó hiểu nhau**.' },
    { t: 'ul', items: ['Tử Phủ, Đồng Lương, Nhật Nguyệt sáng: con ngoan, dễ nuôi.', 'Xương Khúc, Khôi Việt: con sáng dạ.', 'Sát tinh, Hóa Kỵ: có con muộn, hoặc con cá tính, cần kiên nhẫn.', 'Thiên Mã, Phá Quân: con đi xa.'] },
    { t: 'h', x: 'Phụ Mẫu và Huynh Đệ', i: 'c_phumau' },
    { t: 'cards', cols: 2, items: [
      { t: 'Phụ Mẫu', i: 'c_phumau', tone: 'gold', x: 'Thái Dương ứng với cha, Thái Âm với mẹ. Sáng thì được nhờ. Thái Tuế, Hóa Kỵ thì hay trái ý. Tuần Triệt thì sống xa hoặc tự lập sớm.' },
      { t: 'Huynh Đệ', i: 'c_bao', tone: 'blue', x: 'Tả Hữu, Tử Phủ thì đùm bọc nhau. Cự Kỵ thì nên rạch ròi tiền bạc. Thiên Mã thì mỗi người một nơi.' }
    ] },
    { t: 'h', x: 'Nô Bộc: so với Mệnh', i: 'c_no' },
    { t: 'p', x: 'Cung này xem bạn bè, nhân viên, cộng sự. Hãy so bộ sao ở Nô với bộ ở Mệnh:' },
    { t: 'table', head: ['Mệnh và Nô', 'Quan hệ'], rows: [
      ['Cùng nhóm, đều sáng', 'Người giúp giỏi và hợp ý.'],
      ['Khác nhóm, Nô sáng', 'Người giỏi mà khác cách nghĩ; phải biết dùng.'],
      ['Mệnh sáng, Nô kém', 'Khó tìm người, nên tự làm hoặc làm nhóm nhỏ.'],
      ['Mệnh kém, Nô sáng', 'Dễ bị lấn; nên học người giỏi quanh mình.']
    ] },
    { t: 'note', tone: 'heart', title: 'Trước khi nói về người thân của ai đó', x: 'Không báo ly hôn, mất người thân hay con cái có vấn đề. Hãy nói điều người nghe làm được hôm nay: một lần nói chuyện, một buổi về thăm.' }
  ],
  remember: ['Đọc mối quan hệ, không phán xét con người.', 'Quan chiếu Phối: công việc ảnh hưởng gia đình.', 'Bỏ hẳn số con, số anh em trong sách.', 'Nô Bộc phải so với Mệnh.']
}

export default lesson
