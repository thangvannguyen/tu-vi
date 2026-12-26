import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'chan-dung-14-sao',
  title: 'Chân dung 14 chính tinh', sub: 'Một triều đình, một phe chống đối, sáu người ở địa phương', i: 'users', min: 15,
  goals: ['Hình dung mỗi sao như một nhân vật.', 'Hiểu vì sao sao này cực đoan, sao kia mềm dẻo.', 'Giải thích được các cặp luôn gặp nhau.'],
  blocks: [
    { t: 'lead', x: 'Đằng Sơn, trong *Tử vi hoàn toàn khoa học*, ví 14 chính tinh như các nhân vật của một quốc gia. Nhớ được vai của họ thì tính chất từng sao tự hiện ra.' },
    { t: 'fig', d: 'orgChart', title: 'Triều đình của 14 sao', wide: true },
    { t: 'note', tone: 'key', title: 'Manh mối nằm ở Tứ Hóa', items: ['Sao **không hóa Khoa** thì cực đoan, khó giữ mức vừa phải.', 'Sao **đủ bốn Hóa** (Vũ, Cơ, Nguyệt) thì tùy hoàn cảnh mà biểu hiện khác nhau.', 'Sao **không hóa Kỵ** thì ban phúc hoặc giải nạn.'] },
    { t: 'h', x: 'Chính phủ trung ương: 5 nhân vật', i: 'crown' },
    { t: 'cards', cols: 2, items: [
      { t: 'Tử Vi: nhà vua, tổng thống', i: 'crown', tone: 'gold', x: 'Tôn quý. Không hóa Kỵ nên chỉ ban phúc, không gây họa, vì vậy không có hãm. Có Tử Vi ở Mệnh hay tam phương tứ chính thì không đáng lo: sáng thì tốt, kém sáng thì chỉ bớt tốt.' },
      { t: 'Thiên Phủ: phó tổng thống giữ ngân khố', i: 'c_tai', tone: 'gold', x: 'Phúc tinh thứ hai sau Tử Vi, cần đi sát với vua. Là tài tinh, là kho tiền. Miếu vượng thì kho đầy, miễn không gặp hung sát tinh mạnh và Tuần Triệt. Đắc hay bình hòa thì kho có ít. Không có hãm.' },
      { t: 'Thiên Tướng: thừa tướng, ngoại giao', i: 'shield', tone: 'gold', x: 'Trong thì giúp Thiên Phủ, ngoài thì thăm dò phe đối địch. Cao quý nhưng cứng, thiếu khéo léo nên dễ oan, bù lại gần với tu hành. Hãm thì càng cố chấp, không biết tùy thời mà gặp nạn. Rất ngại Triệt, như tướng bị chém đầu.' },
      { t: 'Liêm Trinh: nội vụ, quan văn, ngự sử', i: 'scale', tone: 'gold', x: 'Cận thần của Tử Vi, trọng quyền lực. Không hóa Khoa nên cực đoan: hoặc thành công, hoặc khốn đốn, không có đường giữa. Miếu vượng thì thành công nhưng nhiều trở ngại, hay mất lòng.' },
      { t: 'Vũ Khúc: ngoại vụ, quốc phòng', i: 'star', tone: 'gold', x: 'Võ quan. Đủ bốn Hóa nên nhiều khuynh hướng. Âm Kim, nặng sát khí, bất lợi cho nhân duyên. Ở cung nào chỉ người thì cung ấy cô độc: ở Mệnh thì mình cô độc, ở Bào thì anh em ít, ở Phối thì vợ chồng khó chia sẻ, ở Tử thì hiếm con. Là tài tinh: miếu vượng chiếu về Tài thì giàu, có Thiên Phủ sáng càng tốt, miễn không bị sát tinh mạnh hay Tuần Triệt phá.' }
    ] },
    { t: 'h', x: 'Phe đối kháng: Sát, Phá, Tham', i: 'alert' },
    { t: 'cards', cols: 3, items: [
      { t: 'Phá Quân: thủ lĩnh', i: 'refresh', tone: 'red', x: 'Không hóa Khoa, lại mang sẵn tính Kỵ, nên quyết liệt, muốn đạp đổ cái cũ rồi dựng lại theo ý mình. Không hẳn là phá hoại: thời nay cần đột phá, Phá Quân sáng rất hợp. Tốt hay xấu phải xem đắc hãm và sao đi cùng.' },
      { t: 'Tham Lang: thuyết khách', i: 'mouth', tone: 'red', x: 'Tham theo thời. Không hóa Khoa nên cực đoan, nhưng là Mộc đới Thủy nên cái cực đoan ấy nằm ở **nhân duyên**. Vì vậy là sao đào hoa, cũng là sao giao tế, huyền thuật, tu hành.' },
      { t: 'Thất Sát: tướng ra trận', i: 'target', tone: 'red', x: 'Luôn xung chiếu Thiên Phủ nên hành động nghiêng về chính phái. Kim đới Hỏa nên quyết liệt, nóng nảy.' }
    ] },
    { t: 'h', x: 'Những người ở địa phương', i: 'home' },
    { t: 'cards', cols: 2, items: [
      { t: 'Thái Dương: lãnh chúa nhiều kinh nghiệm', i: 'sun', tone: 'jade', x: 'Không hóa Khoa nên nóng, thiếu kiên nhẫn. Ứng với sự quyền biến, nhưng cứng quá dễ gãy.' },
      { t: 'Thái Âm: lãnh chúa ít kinh nghiệm', i: 'moon', tone: 'jade', x: 'Đủ bốn Hóa, và là sao duy nhất hóa Khoa hai lần, nên không hãm thì ôn nhu, hòa nhã, kiên trì. Hãm thì kém sáng suốt, nhu nhược, dễ bị lừa hay bị dắt.' },
      { t: 'Thiên Lương: quân sư của Thái Âm', i: 'shield', tone: 'jade', x: 'Phúc tinh, hóa giải được chuyện không may. Nơi nào có Lương thì nơi ấy dễ có họa, nhưng họa đến rồi lại dễ thoát.' },
      { t: 'Cự Môn: kẻ bất mãn trung ương', i: 'mouth', tone: 'jade', x: 'Không hóa Khoa nên cực đoan, rất cần may mắn mới phát. Tối thì vừa cực đoan vừa lắm lời, không ai ưa. Sáng thì vẫn lắm lời: thấy chuyện bất bình là lên tiếng, ít ai cãi lại được, nhưng vì thế mà mất lòng.' },
      { t: 'Thiên Cơ: mưu sĩ tìm chỗ dụng võ', i: 'brain', tone: 'jade', x: 'Đủ bốn Hóa, là sao của thay đổi. Xưa cho rằng hợp nam hơn nữ vì không muốn phụ nữ toan tính. Ngày nay nam nữ có Thiên Cơ sáng đều tốt, vì muốn thành công phải biết nghĩ kỹ và linh động.' },
      { t: 'Thiên Đồng: người ngao du', i: 'compass', tone: 'jade', x: 'Mang sẵn tính Khoa nên dễ gây thiện cảm, nhiều nhân duyên. Sáng thì may mắn, được lòng người. Hãm thì hay thay đổi, thiếu kiên định, nhu nhược, thua thiệt.' }
    ] },
    { t: 'h', x: 'Hai cặp canh chừng nhau', i: 'eye' },
    { t: 'kv', items: [
      ['Phá Quân – Thiên Tướng', 'Luôn xung chiếu. Có thể hiểu là trung ương luôn cử Tướng canh thủ lĩnh phe kia, hoặc người nghiêm túc luôn phải canh chừng kẻ nổi loạn.'],
      ['Thất Sát – Thiên Phủ', 'Luôn xung chiếu. Thiên Phủ là chính, Thất Sát là phụ của Thiên Phủ. Còn Thiên Phủ lại là phụ của Tử Vi.']
    ] },
    { t: 'link', href: '#/hoc/chuyen-sau/quan-he-14-sao', title: 'Bài tiếp: các cặp sao luôn gặp nhau', x: 'Nhị hợp, lục hại, tam hợp và các trục.', i: 'grid' }
  ],
  remember: ['Trung ương: Tử, Phủ, Tướng, Liêm, Vũ.', 'Đối kháng: Sát, Phá, Tham.', 'Địa phương: Nhật, Nguyệt, Lương, Cự, Cơ, Đồng.', 'Không hóa Khoa thì cực đoan.']
}

export default lesson
