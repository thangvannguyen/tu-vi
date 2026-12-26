import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'mau-nguoi-dao-hong',
  title: 'Đào Hồng: mẫu người đào hoa', sub: 'Đẹp, sớm, dễ, và những cái giá', i: 'heart', min: 5,
  goals: ['Phân biệt cái đẹp của Đào với cái duyên của Hồng.', 'Biết Đào Hồng ở Quan, Tài và khi gặp sao xấu.', 'Biết sao nào kìm được tính đào hoa.'],
  blocks: [
    { t: 'lead', x: 'Đào Hoa (Mộc) và Hồng Loan (Thủy) đều chỉ nhan sắc và tình ái. Chúng ở vị trí nào không quan trọng bằng **đi cùng sao nào**.' },
    { t: 'h', x: 'Đào và Hồng khác nhau ở đâu?', i: 'heart' },
    { t: 'compare', cols: [{ t: 'Đào Hoa', i: 'star', tone: 'red', items: ['Đẹp lộ ra ngoài, hút mắt ngay phút đầu', 'Từ khuôn mặt, ánh mắt đến cử chỉ, lời nói đều lôi cuốn, lẳng lơ', 'Gặp ở mọi tầng lớp, vẻ đẹp không bảo đảm nết hạnh', 'Nghiêng về vật chất'] }, { t: 'Hồng Loan', i: 'heart', tone: 'jade', items: ['Duyên dáng, thanh cao, quý phái', 'Nhan sắc có thể trung bình nhưng có duyên, có chiều sâu', 'Nghiêng về tinh thần'] }] },
    { t: 'p', x: 'Đi chung thì ảnh hưởng lẫn nhau, nhưng Hồng chỉ kìm được một phần nhỏ, còn phần lớn **bị Đào lôi theo**. Trong gia đình, Hồng là con gái, Hồng gặp Thiên Khôi là trưởng nữ.' },
    { t: 'h', x: 'Sớm và dễ', i: 'sparkle' },
    { t: 'table', head: ['Đào Hồng ở', 'Ý nghĩa'], rows: [['**Mệnh, Di, Quan**', 'Ra đời sớm, đi làm sớm, thành danh sớm. May về học hành, thi cử, tìm việc'], ['**Tài**', 'Sớm làm ra tiền và kiếm tiền dễ, nhất là khi làm ăn với người khác phái hoặc được họ giúp'], ['**Quan (nam)**', 'Ra đời sớm do thích tự lập hoặc do hoàn cảnh. Thành công sớm, một phần nhờ người khác phái nâng đỡ vì tình cảm'], ['**Tài (nam)**', 'Kiếm tiền dễ, có thể giàu từ trẻ, cũng có phần của người khác phái, đôi khi chỉ là tình một chiều']] },
    { t: 'note', tone: 'tip', title: 'Đào Hồng Hỷ, còn gọi là Tam Minh', x: 'Thêm Hỷ Thần hay Thiên Hỷ: may về thi cử, thăng chức, cưới hỏi. Hạn gặp bộ này là sắp có chuyện vui. Về nghề thì hợp ca, nhạc, kịch, điện ảnh.' },
    { t: 'h', x: 'Đi cùng sao nào?', i: 'users' },
    { t: 'p', x: 'Người đào hoa là người có Đào hoặc Hồng **ở Mệnh hay chiếu Mệnh**: hút người khác phái, bước ra khỏi nhà là có người thương, người theo, sẵn sàng gánh vác giúp.' },
    { t: 'table', head: ['Gặp', 'Ý nghĩa'], rows: [['Tử Phủ, Nhật Nguyệt (nam)', 'Công thành danh toại'], ['Hóa Kỵ, Riêu, Thai (nữ)', 'Đẹp nhưng lẳng lơ, buông thả, đời trầm luân sầu hận'], ['Không Kiếp', 'Bất hạnh'], ['Thiên Không', 'Duyên bẽ bàng, có thể đi tu như chuyện Lan và Điệp'], ['Hung tinh, sát tinh ở Mệnh, Quan', 'Vì tình hay dục mà xuống dốc, thân bại danh liệt']] },
    { t: 'h', x: 'Những sao đào hoa khác', i: 'star' },
    { t: 'kv', items: [['Liêm Trinh', 'Sao võ mà vẫn gọi là đào hoa tinh, ý này dùng cho nam nhiều hơn.'], ['Tham Lang', 'Giống Đào Hoa, nặng vật chất, buông thả. Mệnh ở **Tý** có Tham là cách “Phiếm thủy đào hoa”: lãng mạn, lận đận tình duyên hoặc phong trần, ứng với nữ nhiều hơn.'], ['Thái Âm', 'Ở Mệnh hay Phúc thì đa tình, yêu văn nghệ, sống vì nhạc chết vì tình. Nam có Nguyệt ở cung Thê thì bay bướm **nhưng nể vợ, sợ vợ**.'], ['Sao và bộ khác', 'Cự Môn, Xương Khúc, Hoa Cái, Thai Phục Vượng Tướng, Cự Kỵ, Tham Kỵ, Hoa Cái ở Di. Nhiều ít, tốt xấu tùy lá số.']] },
    { t: 'h', x: 'Sao kìm tính đào hoa', i: 'shield' },
    { t: 'p', x: 'Có **Thái Dương, Hóa Khoa, Lộc Tồn, Tứ Đức, Thiên Hình, Thiên Không**. Riêng với nữ, Thiên Hình và Thiên Không kìm quá mạnh, vừa mất nét đào hoa vừa lận đận tình duyên.' },
    { t: 'example', i: 'star', title: 'Cành hoa giấy', x: 'Nữ có Đào Hoa gặp Thiên Hình: có nhan sắc nhưng tâm hồn khô, ăn nói không duyên. Đứng xa thấy đẹp, đến gần thì chỉ là cành hoa giấy.' },
    { t: 'h', x: 'Đặt ở đâu, gặp lúc nào thì tốt?', i: 'compass' },
    { t: 'steps', items: [{ t: 'Chính bất như chiếu', x: 'Giống Nhật Nguyệt, Đào Hồng không nên đóng tại Mệnh, nhất là với nữ.' }, { t: 'Đẹp nhất ở Quan hoặc Tài', x: 'Chiếu về Mệnh thì vẫn có nhan sắc, kín hơn, và tránh được bốn chữ “hồng nhan đa truân”. Cả nam lẫn nữ đều dễ thành công hơn, không bị trói trong vòng tình cảm.' }, { t: 'Hợp tuổi trẻ', x: 'Tiền vận, trung vận mà hạn có Đào Hồng với sát tinh thì chưa đáng sợ. Ở **hậu vận** thì nặng hơn, nhất là người Mệnh vô chính diệu.' }] }
  ],
  remember: ['Đào đẹp lộ, Hồng duyên kín.', 'Đào Hồng còn mang ý sớm và dễ.', 'Ở Quan, Tài tốt hơn ở Mệnh.', 'Hợp tuổi trẻ, gây họa nặng hơn lúc về già.']
}

export default lesson
