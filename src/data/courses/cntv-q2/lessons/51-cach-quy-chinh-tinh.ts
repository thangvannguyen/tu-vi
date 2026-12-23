import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cach-quy-chinh-tinh',
  title: 'Cách quý: 14 chính tinh và công danh', sub: 'Sao nào ở Mệnh, Quan thì làm được việc gì', i: 'c_quan', min: 14,
  goals: ['Biết sao nào chỉ quan lộc trực tiếp, sao nào gián tiếp.', 'Phân biệt cách quan văn và quan võ.', 'Tìm môi trường hợp với từng sao.'],
  blocks: [
    { t: 'lead', x: 'Sách viết theo chuyện “làm quan”. Ngày nay bạn đọc là **vị trí trong công việc**: điều hành, chuyên môn, chiến đấu hay tham mưu.' },
    { t: 'table', head: ['Nhóm', 'Các sao'], rows: [['Chỉ quan lộc **trực tiếp**', 'Tử Vi, Thiên Phủ, Thiên Tướng, Thái Dương, Thất Sát, Liêm Trinh'], ['Chỉ quan lộc **gián tiếp**', 'Vũ Khúc, Phá Quân, Tham Lang, Thái Âm, Thiên Đồng, Thiên Lương, Cự Môn, Thiên Cơ']] },
    { t: 'h', x: 'Sao chỉ quan lộc trực tiếp', i: 'crown' },
    { t: 'h3', x: 'Tử Vi' },
    { t: 'p', x: 'Đắc thì quyền quý, chỉ huy, giữ chức quan trọng, chế phục được người khác. Càng sáng địa vị càng cao. Có thêm quyền tinh, dũng tinh thì nhiều thuộc hạ. **Thiếu trợ tinh** thì là cấp cao làm tham mưu, chuyên môn, ít dịp cầm quyền hoặc cầm không lâu.' },
    { t: 'h3', x: 'Thiên Phủ' },
    { t: 'p', x: 'Về quan lộc là quyền tinh, về tiền bạc là tài tinh. Quan văn gắn với **tài chính**. Có thêm trợ tinh, tài tinh thì đứng đầu cơ quan tài chính. Không thì cũng giàu hơn đồng nghiệp.' },
    { t: 'h3', x: 'Thiên Tướng' },
    { t: 'p', x: 'Quyền tinh, dũng tinh, hợp ngành **võ**. Đảm đang, tháo vát, ý thức công bằng rất cao, muốn đem trật tự cho xã hội. Đi với Tử Vi thì có tài lãnh đạo, dám làm dám quyết nhưng tự phụ, độc đoán. Có Tướng Quân xung chiếu thì rất hiển đạt trong võ nghiệp.' },
    { t: 'h3', x: 'Thái Dương' },
    { t: 'p', x: 'Nam có Thái Dương sáng ở Quan thì địa vị cao, thành công nhờ thông minh, tài năng, đạo đức. Nghiêng về **văn** hơn võ.' },
    { t: 'h3', x: 'Thất Sát' },
    { t: 'p', x: 'Quân nhân **xung phong tuyến đầu**. Không hợp phòng thủ, tham mưu, hành chính, chính trị. Đi với Hóa Quyền thì có binh lính, lập nhiều chiến công.' },
    { t: 'h3', x: 'Liêm Trinh' },
    { t: 'p', x: 'Ở Quan rất hợp vị. Chủ yếu là võ, ở **Dần Thân** thì kiêm cả chính trị, sáng cả thời bình lẫn thời chiến. Liêm khiết, mực thước, không làm trái lương tâm. Đi với Thiên Tướng càng chính trực. Hãm thì chức nhỏ, hay gặp chuyện dữ, nhất là hình tù.' },
    { t: 'h', x: 'Sao chỉ quan lộc gián tiếp', i: 'star' },
    { t: 'h3', x: 'Vũ Khúc' },
    { t: 'p', x: 'Võ nghiệp khi đi cùng Tướng, Sát, Phá, Tham. Đi với Văn Khúc thì tài cả văn lẫn võ. Chí lớn, tính toán giỏi, đánh bằng **mưu lược** hơn binh đao. Đi cùng Tướng hay Sát thì kiêm tham mưu và tác chiến. Đứng một mình hoặc cùng Thiên Phủ thì là quan văn ngành **kinh tế**, biết khai thác cơ hội. Sáng ở Mệnh thì dư dả tiền bạc. Hãm thì tài kém hoặc không có chỗ dùng.' },
    { t: 'h3', x: 'Phá Quân' },
    { t: 'p', x: 'Miếu ở Tý Ngọ, vượng ở Sửu Mùi, đắc ở Thìn Tuất: can đảm, hoạt động nhưng hiếu thắng, mưu cơ, hay lấn lướt người trên. Hãm thì tầm thường, hay gặp nạn, hại người và bị người hại.' },
    { t: 'h3', x: 'Tham Lang' },
    { t: 'p', x: 'Trừ khi miếu thì khá tầm thường, hám lợi, ham vui, bê trễ. Miếu mà gặp Hỏa Linh miếu thì rất hay cho võ nghiệp. Sách ghi miếu ở Thìn Tuất, còn bảng độ sáng trong cùng cuốn ghi miếu ở Sửu Mùi, vượng ở Thìn Tuất.' },
    { t: 'h3', x: 'Thái Âm' },
    { t: 'p', x: 'Phú tinh, quan văn, không rực rỡ bằng Thái Dương. Người tuổi âm, sinh đêm lúc trăng lên thì vừa danh vừa lợi, phát sớm. Tuổi dương, sinh ngày thì lợi nhiều hơn danh. Hãm thì chậm phát, thiếu dịp. Nhật Nguyệt cùng ở Sửu Mùi thì có lộc mà không quý, muốn quý phải có Tuần Triệt hay Hóa Kỵ.' },
    { t: 'h3', x: 'Thiên Đồng' },
    { t: 'p', x: 'Quý hiển ở Tý, Dần, Thân. Ở Mão thì văn võ kiêm toàn. Luôn là việc **lưu động**, hay đổi: thanh tra, đại sứ, liên lạc. Cùng Thiên Lương thì xuất sắc về chính trị, y khoa, sư phạm. Cùng Nguyệt ở Tý cũng lỗi lạc. Hãm thì chức nhỏ, lên xuống thất thường.' },
    { t: 'h3', x: 'Thiên Lương' },
    { t: 'p', x: 'Quan văn, **mưu sĩ, cố vấn**, thiết kế chương trình lớn, nhất là ở Thìn Tuất (cùng Cơ) hay Mão (cùng Nhật). Có sao khoa bảng thì ở cạnh chức quyền cao. Ở Sửu Mùi thì tầm thường. Ở Tỵ Hợi, hoặc cùng Nhật ở Dậu, thì chức thấp, hay đổi chí hướng, tha phương.' },
    { t: 'h3', x: 'Cự Môn' },
    { t: 'p', x: 'Miếu vượng đắc: chính trị gia, luật gia, quan tòa, luật sư, giáo sư, nhà ngoại giao. Có hoài bão cải tạo xã hội, bất mãn hiện tại nhưng **chịu đóng góp để đổi thời thế**. Hãm thì bất mãn mà bất lực, dễ kiện tụng. Cùng Cơ ở Mão Dậu, cùng Nhật ở Dần Thân thì chức cao, vừa giàu vừa sang. Ở Tỵ chức nhỏ. Ở Hợi cao vọng, hay bất mãn. Ở Thìn Tuất có tài, có chức về hậu vận nhưng nhiều đố kỵ, gièm pha.' },
    { t: 'h3', x: 'Thiên Cơ' },
    { t: 'p', x: '**Kỹ năng, kỹ thuật**, máy móc, tinh xảo, có lương tâm nghề. Trong bộ Cơ Nguyệt Đồng Lương thì là công chức, y, dược. Cùng Cự ở Mão Dậu, cùng Lương ở Thìn Tuất: giỏi kế hoạch, chính sách, chiến lược.' }
  ],
  remember: ['Phủ: tài chính. Tướng, Sát: võ. Nhật: văn.', 'Vũ Khúc: mưu lược và kinh tế.', 'Thiên Đồng: việc lưu động.', 'Thiên Lương: cố vấn. Thiên Cơ: kỹ thuật.']
}

export default lesson
