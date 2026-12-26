import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'khong-kiep-thien-khong',
  title: 'Không Kiếp thủ Mệnh: tài mệnh tương đố', sub: 'Mệnh Không Thân Kiếp, Mệnh Kiếp Thân Không', i: 'alert', min: 4,
  goals: ['Phân biệt Không Kiếp đắc và hãm, đi với sao tốt và sao xấu.', 'Biết sao nào chế được chúng.', 'Hiểu những điều sách ghi cho nữ mệnh.'],
  blocks: [
    { t: 'lead', x: 'Địa Không, Địa Kiếp là cặp sát tinh mạnh nhất: hung hiểm, phá tán, **phát nhanh rồi phá nhanh**. Người có cặp này ở Mệnh, Thân là người đa tài mà cũng đa truân.' },
    { t: 'h', x: 'Mạnh yếu theo vị trí', i: 'compass' },
    { t: 'p', x: 'Hai sao thuộc Hỏa, đắc ở Dần, Thân, Tỵ, Hợi.' },
    { t: 'table', head: ['Cung', 'Thế', 'Đánh giá'], rows: [['**Tỵ**', 'Đồng cung, cùng hành Hỏa', 'Tốt nhất'], ['**Dần**', 'Xung chiếu, Mộc sinh Hỏa', 'Tốt nhì, khá mạnh dù đứng một mình'], ['**Hợi**', 'Đồng cung', 'Sức gấp đôi thế xung chiếu'], ['**Thân**', 'Xung chiếu', 'Đắc, đứng một mình']] },
    { t: 'h', x: 'Bốn kiểu người', i: 'user' },
    { t: 'table', head: ['Không Kiếp', 'Đi với sao tốt', 'Đi với sao xấu'], rows: [['**Đắc**', 'Kín đáo, thâm trầm, biết suy xét, mưu trí, rất gan', 'Thành người thủ đoạn, dễ theo tà đạo'], ['**Hãm**', 'Lúc chính lúc tà, vui buồn bất chợt, người ta phải dè chừng', 'Nham hiểm, xảo quyệt, hung dữ, bạo ngược']] },
    { t: 'p', x: 'Người Không Kiếp **không kiên nhẫn**: chưa được như ý hay mới hỏng lần đầu đã nản, bỏ cuộc. Họ hợp với câu “cờ đến tay thì phất, có thì hưởng”.' },
    { t: 'note', tone: 'warn', title: 'Con dao hai lưỡi', x: 'Càng cao danh vọng càng lắm đau thương. Đừng quá tin vào cái đẹp của Không Kiếp đắc, vì điều ta tưởng là may mắn có thể là mầm tai họa mai sau.' },
    { t: 'h3', x: 'Sức khỏe' },
    { t: 'p', x: 'Dù đắc hay hãm, sách ghi hay bị bệnh **da** (mụn nhọt, dị ứng, ghẻ ngứa) và **hô hấp** (viêm phổi, viêm họng, hen suyễn, khó thở).' },
    { t: 'h', x: 'Sao nào chế được?', i: 'shield' },
    { t: 'kv', items: [['Trói được', 'Chỉ có **Tuần, Triệt**.'], ['Quản được', '**Phá Quân** sáng, vì là thủ lĩnh của cặp này.'], ['Không sợ', 'Sát, Phá, Liêm, Tham đắc và Thiên Tướng miếu vượng.'], ['Không đủ sức', 'Văn tinh, quý tinh và các sát tinh khác.'], ['Càng sáng hơn', '**Nhật Nguyệt**. Với hai sao này, “không” là bầu trời quang, không gợn mây.']] },
    { t: 'p', x: 'Còn lại tùy vào **Phúc** của mỗi người và thời điểm gặp. Cũng như Đào Hồng, Không Kiếp càng về cuối đời càng tác hại nặng.' },
    { t: 'h', x: 'Nữ mệnh có Không Kiếp', i: 'heart' },
    { t: 'p', x: 'Sách coi đây là cặp sao bất hạnh về tình duyên: lúc trẻ lận đận, lấy chồng thì khắc chồng, khắc con. Lúc trẻ thì nhẹ, là chia xa. Giữa hoặc cuối đời thì nặng, là mất nhau.' },
    { t: 'table', head: ['Đi cùng', 'Sách ghi'], rows: [['Đào Hồng, Riêu Thai, Cự Kỵ, Tham Kỵ', 'Hồng nhan bạc phận, cũng có thể bạc mệnh. Cưới hỏi nhiều trở ngại, làm kế, làm lẽ, hai ba đời chồng, bị phụ bạc hay bạo hành, thất tiết vì tai nạn hoặc vì buông thả, có người thành gái giang hồ vì hoàn cảnh hay tự chọn'], ['Tuổi Thìn, Tuất, Sửu, Mùi', 'Vẫn gian truân nhưng không đến nỗi tan tác như tuổi khác']] },
    { t: 'note', tone: 'heart', title: 'Mức xấu đến đâu?', x: 'Tỷ lệ với độ hãm của Không Kiếp và của các sao khác ở Mệnh, Thân, Phúc. Với cả nam và nữ, các tuổi **Thìn, Tuất, Sửu, Mùi** được giảm nhiều. Đừng lấy một cặp sao ra để kết luận về đời một người.' },
    { t: 'link', href: '#/hoc/can-ban/luc-sat-day-du', title: 'Tra Không Kiếp ở từng cung', x: 'Tính chất đầy đủ của lục sát tinh.', i: 'dict' }
  ],
  remember: ['Nhiều tài mà cũng nhiều nạn.', 'Tuần Triệt trói được, Phá Quân quản được.', 'Nhật Nguyệt không sợ sao Không.', 'Càng về cuối đời càng tác hại nặng.']
}

export default lesson
