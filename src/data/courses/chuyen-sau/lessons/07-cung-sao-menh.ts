import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cung-sao-menh',
  title: 'Cung, sao và bản mệnh', sub: 'Khi nào sinh là tốt, khi nào không', i: 'layers', min: 14,
  goals: ['Xét được cung, sao, mệnh theo ngũ hành.', 'Hiểu sao mạnh lên chưa chắc là tốt lên.', 'So được tam hợp tuổi với Mệnh, Thân, đại hạn.'],
  blocks: [
    { t: 'lead', x: 'Hãy nghĩ cung là **đất**, sao là **cây**, bản mệnh là **người hái quả**. Đẹp nhất là đất nuôi cây, cây nuôi người.' },
    { t: 'example', i: 'seed', title: 'Trường hợp lý tưởng', x: 'Cung Mệnh ở Thìn, Tuất, Sửu hoặc Mùi (Thổ) có Vũ Khúc (Kim), người mạng Thủy. Thổ sinh Kim, Kim sinh Thủy.' },
    { t: 'fig', d: 'relation', o: { labelA: 'Hành của sao', labelB: 'Bản mệnh' }, title: 'Thử so hai hành' },
    { t: 'h', x: 'Mạnh lên không có nghĩa là tốt lên', i: 'alert' },
    { t: 'p', x: 'Ngũ hành chỉ làm **tăng hay giảm cường độ**. Tốt hay xấu phải nhìn tính chất và độ sáng của sao. Vũ Khúc trong ví dụ trên mà miếu vượng thì quá đẹp. Nếu hãm thì cái xấu cũng tăng theo.' },
    { t: 'table', head: ['Quan hệ', 'Điều xảy ra'], rows: [
      ['Cung sinh sao', 'Sao được bồi dưỡng. Đang đẹp thì đẹp thêm, đang xấu thì xấu thêm'],
      ['Sao sinh mệnh', 'Mình được hưởng. Sao xấu cũng không quá tệ. Điều sao báo ứng nghiệm rõ hơn'],
      ['Sao khắc mệnh', 'Mình yếu đi, sách nói sống không khỏe mạnh. Sao tốt còn đỡ, sao xấu thì khổ. Không thể coi như không có sao đó'],
      ['Cung khắc sao thủ Mệnh mà sao lại sinh mệnh', 'Sách gọi là cách “bất đắc kỳ tử”, tức chết bất ngờ. Chỉ là một nhận định của Tử Vi Toàn Khoa, không dùng riêng để kết luận']
    ] },
    { t: 'note', tone: 'info', title: 'Có khi sinh cũng cần thêm bạn', x: 'Người mạng Thủy có sao Kim ở Mệnh, sách còn đòi có sao Hỏa để nung Kim thì Kim mới chảy ra Thủy.' },
    { t: 'h', x: 'Cùng hành cũng có năm kiểu', i: 'cycle' },
    { t: 'table', head: ['Cùng hành', 'Theo Dương Quân Tùng đời Minh'], rows: [
      ['Mộc với Mộc', 'Thắng, tốt tươi'],
      ['Kim với Kim', 'Thắng, phong phú'],
      ['Thổ với Thổ', 'Hòa, vừa phải'],
      ['Hỏa với Hỏa', 'Bại, hay cãi cọ'],
      ['Thủy với Thủy', 'Thái quá']
    ] },
    { t: 'p', x: 'Nhiều người tin rằng mạng gì thì cứ “bổ” hành ấy. Không đúng, nhất là với Hỏa và Thủy. Hỏa nhiều thì cháy nổ, nóng nảy, căng thẳng. Thủy nhiều thì như lũ, cuốn sạch. **Nguyên tắc của Dịch là cân bằng.**' },
    { t: 'example', i: 'calendar', title: 'Hai người cùng gặp hạn Thái Tuế', x: 'Mạng Kim vào hạn ở cung Kim tốt hơn mạng Thổ vào hạn ở cung Thổ, vì Kim gặp Kim là thắng, Thổ gặp Thổ chỉ là hòa.' },
    { t: 'h', x: 'So tam hợp tuổi với Mệnh, Thân, đại hạn', i: 'user' },
    { t: 'p', x: 'Lấy hành của tam hợp tuổi làm “ta”, rồi so với hành của tam hợp từng cung. Ví dụ dưới đây dùng **tuổi Ngọ**, tam hợp tuổi là Dần Ngọ Tuất, hành Hỏa.' },
    { t: 'table', head: ['Cung', 'Ở đâu', 'So hành', 'Đọc'], rows: [
      ['Mệnh', 'Tuất', 'Hỏa với Hỏa', 'Mệnh nằm ngay trong tam hợp Thái Tuế: đẹp nhất'],
      ['Thân', 'Thìn', 'Thủy khắc Hỏa', 'Rơi vào Tang Môn, Tuế Phá, Điếu Khách: hay làm việc trong bất mãn'],
      ['Đại hạn', 'Mão', 'Mộc sinh Hỏa', 'Hạn Thiên Không: thuận lợi nhưng phải biết cho đi']
    ] },
    { t: 'p', x: 'Chưa hiểu ba cái tên ở cột cuối thì cứ ghi lại, bài [#](#/hoc/chuyen-sau/ba-vong-nang-cao) sẽ giải thích.' },
    { t: 'h', x: 'Sinh đúng mùa, đúng giờ', i: 'sun' },
    { t: 'table', head: ['Mùa', 'Hành', 'Mệnh vượng (cùng hành)', 'Mệnh tướng (được mùa sinh)', 'Giờ hợp mùa'], rows: [
      ['Xuân', 'Mộc', 'Mạng Mộc', 'Mạng Hỏa', 'Dậu, Thìn, Tỵ'],
      ['Hạ', 'Hỏa', 'Mạng Hỏa', 'Mạng Thổ', 'Hợi, Mão, Mùi'],
      ['Thu', 'Kim', 'Mạng Kim', 'Mạng Thủy', 'Ngọ, Thân, Dậu'],
      ['Đông', 'Thủy', 'Mạng Thủy', 'Mạng Mộc', 'Sửu, Tuất, Tý']
    ], cap: 'Vượng, tướng và đúng giờ thì độ số tốt tăng thêm. Tác giả giới thiệu cho biết chứ không mấy quan tâm việc tăng giảm này.' },
    { t: 'note', tone: 'key', title: 'Xét ngũ hành vừa phải thôi', x: 'Bỏ hẳn ngũ hành là thiếu sót lớn. Câu nệ quá thì lạc vào mê hồn trận. **Tính chất và độ sáng của sao vẫn là chính.** Bài [#](#/hoc/chuyen-sau/bon-nguyen-tac-ngu-hanh) có bốn nguyên tắc xếp theo thứ tự nặng nhẹ.' }
  ],
  remember: ['Lý tưởng: cung sinh sao, sao sinh mệnh.', 'Sao hãm mà mạnh lên thì xấu thêm.', 'Cùng hành chỉ thật tốt với Mộc và Kim.', 'Xét vừa phải, đừng câu nệ.']
}

export default lesson
