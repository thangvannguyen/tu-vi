import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'vo-chinh-dieu-tuan-triet',
  title: 'Mệnh vô chính diệu', sub: 'Ngôi nhà không có chủ', i: 'door', min: 5,
  goals: ['Đếm được số “Không” quanh Mệnh.', 'Xếp được tám trường hợp từ tốt đến khó.', 'Biết sở trường và cách sống hợp với người vô chính diệu.'],
  blocks: [
    { t: 'lead', x: '[[Vô chính diệu]] là cung không có chính tinh. Ở Mệnh, nó giống **căn nhà không có chủ**, bầu trời không trăng sao, đoàn quân không có tướng. Khó, nhưng không phải lúc nào cũng xấu.' },
    { t: 'h', x: 'Đếm bốn sao Không', i: 'calc' },
    { t: 'p', x: 'Trong 4 cung Mệnh, Di, Tài, Quan, đếm **Tuần, Triệt, Thiên Không, Địa Không**.' },
    { t: 'table', head: ['Được', 'Đánh giá'], rows: [['Hai Không', 'Bình thường'], ['Ba Không', 'Nhìn chung là tốt, còn phải xem đắc, kiến hay ngộ'], ['Bốn Không', 'Tốt quá lại hóa không tốt']] },
    { t: 'p', x: 'Dù đắc ba, bốn Không thì vẫn phải đấu tranh nhiều, và cái được không bền. Có **Nhật Nguyệt sáng** hội chiếu thì tốt hơn, nhưng vẫn chưa trọn vẹn. Người đạt cách có thể làm nên “kỳ tích” mà kết cục thường không có hậu.' },
    { t: 'h', x: 'Tám trường hợp, từ tốt đến khó', i: 'steps' },
    { t: 'steps', items: [{ t: 'Hung tinh độc thủ', x: 'Mạng Kim, có **sát tinh đắc, hợp hành mạng** ở Mệnh làm “chủ nhà”, không bị Tuần Triệt. Có thể rất nổi.' }, { t: 'Nhật Nguyệt tịnh minh', x: 'Âm ở Hợi, Dương ở Mão hội về Mệnh trống ở Mùi, có Tuần, có Hóa Kỵ đắc.' }, { t: 'Đắc Tam Không', x: '**Mạng Hỏa**, một Không ở Mệnh, hai Không tam hợp, **không có** trung tinh đắc cách chen vào. Phú quý toại ý một đời, vì ba sao Không đều thuộc Hỏa.' }, { t: 'Kiến Tam Không', x: 'Một Không ở Mệnh, hai Không tam hợp nhưng **có** hung tinh hay trung tinh đắc cách. Có tiếng không có miếng, phú quý như giấc mộng, không bền.' }, { t: 'Ngộ Không', x: 'Mệnh có **sát tinh khắc mạng**, hai Không tam hợp hay chiếu. Sách ghi “phi bần tắc yểu”: không nghèo thì chết sớm.' }, { t: 'Cần Triệt giải cứu', x: 'Mệnh không có sát tinh đắc, lại bị sát tinh khắc mạng đóng, hội chiếu cũng xung sát. Phải có **Triệt** tại Mệnh mới mong thoát.' }, { t: 'Gặp Tuần thành hão huyền', x: 'Mệnh có sát tinh đắc, hội chiếu có trung tinh đắc, mà Mệnh có **Tuần** thì coi như hão huyền.' }, { t: 'Trông vào hội chiếu', x: 'Mệnh không có sát tinh đắc, cũng không có Không nào. Chỉ còn nhờ trung tinh đắc ở các cung hội chiếu, miễn các cung đó không phạm Tuần Triệt.' }] },
    { t: 'note', tone: 'key', title: 'Hiểu gọn', x: 'Nhà không chủ thì cần một “ông chủ” hợp với mình (sát tinh đắc hợp mạng), hoặc trống hẳn cho đúng nghĩa trống (Tam Không), hoặc có đèn ngoài rọi vào (Nhật Nguyệt).' },
    { t: 'h', x: 'Con người vô chính diệu', i: 'user' },
    { t: 'p', x: 'Vì mượn chính tinh cung Di, Mệnh chỉ chịu khoảng **6–7 phần** tốt xấu của các sao đó. Di là xã hội bên ngoài, nên nét đầu tiên của họ là **uyển chuyển, dễ thích nghi**.' },
    { t: 'compare', cols: [{ t: 'Sở trường', i: 'check', tone: 'jade', items: ['Thâm trầm, khôn ngoan, sắc sảo, rất thông minh', 'Soạn kế hoạch, tham mưu, cố vấn, quân sư', 'Hợp vị trí **thứ hai**, đứng sau phò tá'] }, { t: 'Chỗ khó', i: 'alert', tone: 'gold', items: ['Mưu việc cho người thì dễ, cho mình thì khó', 'Đứng đầu đơn vị hay công ty dễ gặp trở ngại, nặng thì thất bại, tai họa', 'Vất vả lúc trẻ, sớm xa nhà, phiêu bạt'] }] },
    { t: 'h3', x: 'Thuở nhỏ' },
    { t: 'p', x: 'Sách ghi người Mệnh vô chính diệu thường là con vợ hai, vợ lẽ hoặc con ngoài giá thú. Nếu là con vợ cả thì lúc nhỏ hay ốm đau, khó nuôi.' },
    { t: 'fig', d: 'bars', o: { rows: [['Tiền vận', 4, 'red', 'lao đao'], ['Trung vận', 6, 'gold', 'bắt đầu khá'], ['Hậu vận', 8, 'jade', 'ổn định']], max: 10 }, title: 'Càng về sau càng ổn', cap: 'Minh họa xu hướng sách mô tả, không phải điểm chấm.' },
    { t: 'h', x: 'Hóa giải', i: 'heart' },
    { t: 'p', x: 'Người vô chính diệu có tài, có trí nên có thể thành đạt, nhưng sách nói ít người thọ. Cách hóa giải:' },
    { t: 'ul', items: ['Làm con nuôi người khác và đổi cả họ, hoặc sớm xa nhà, lập nghiệp nơi đất khách.', 'Tích nhiều phúc đức.'] },
    { t: 'note', tone: 'info', title: '6–7 hay 7–8 phần?', x: 'Hai chỗ trong sách ghi mức mượn hơi khác nhau: 6–7 phần ở đây, 7–8 phần ở phần mở đầu cách cục. Cứ hiểu là được phần lớn, không trọn.' },
    { t: 'link', href: '#/hoc/can-ban/la-so-5', title: 'Xem một lá số thật', x: 'Mệnh vô chính diệu, có Tang Môn và Bạch Hổ.', i: 'door' }
  ],
  remember: ['Mượn cung Di, chịu 6–7 phần ảnh hưởng.', 'Bốn sao Không: Tuần, Triệt, Thiên Không, Địa Không.', 'Ba Không là đẹp, bốn Không lại quá.', 'Hợp làm phó, tham mưu, và càng về sau càng ổn.']
}

export default lesson
