import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'thien-khong-thu-menh',
  title: 'Thiên Không thủ Mệnh: lưng trời gãy cánh', sub: 'Hai con người trong một', i: 'door', min: 4,
  goals: ['Hiểu hai mặt của người Thiên Không.', 'Phân biệt Thiên Không gặp Đào Hoa ở nam và nữ.', 'Biết cách ứng xử khi hạn gặp Thiên Không.'],
  blocks: [
    { t: 'lead', x: 'Thiên Không thuộc Hỏa, đắc ở Dần, Thân, Tỵ, Hợi, cũng là chỗ đắc của Không Kiếp và mạnh không kém. Sao này chủ **phá tán, thất bại, gãy đổ nửa chừng**.' },
    { t: 'compare', cols: [{ t: 'Đắc địa', i: 'star', tone: 'gold', items: ['Táo bạo, thâm trầm, túc trí đa mưu', 'Thích toan tính chuyện lớn', 'Không có sao chế giải thì anh hùng dễ thành gian hùng'] }, { t: 'Hãm địa', i: 'alert', tone: 'red', items: ['Xảo quyệt, dùng gian dối, thủ đoạn để đối đãi và mưu sự', 'Chỉ làm được trò tiểu xảo, rốt cuộc tự hại mình'] }] },
    { t: 'h', x: 'Hai mặt trong một người', i: 'yinyang' },
    { t: 'p', x: 'Người Thiên Không là người **“nhị trùng bản ngã”**: có thiện có ác, có chính có tà. Thấy một lá số đẹp mà kết luận là anh hùng thì phải cẩn thận, vì thêm Thiên Không ở Mệnh, anh hùng ấy có thể là gian hùng.' },
    { t: 'p', x: 'Mặt thứ hai là ý “sắc sắc không không” của nhà Phật. Thiên Không đắc ở Mệnh khá giống người [Tử Tham Mão Dậu](#/hoc/cntv-q1/tu-tham-mao-dau): từ trẻ đã chán đời, gần tôn giáo. Nỗi khổ của họ là bị hai cánh tay kéo hai phía, một đời một đạo, suốt cả đời.' },
    { t: 'quote', x: 'Mệnh tọa Thiên Không định xuất gia.', by: 'Câu phú trong sách' },
    { t: 'p', x: 'Câu này nói lòng muốn xa đời. Làm được hay không còn tùy các sao đi cùng.' },
    { t: 'h', x: 'Gặp Đào Hoa, Hồng Loan', i: 'heart' },
    { t: 'compare', cols: [{ t: 'Nam', i: 'user', tone: 'blue', items: ['Thiên Không là bản chất của người ấy, Đào Hoa là đối tượng theo đuổi', 'Đào hoa, biết dùng dáng vẻ, lời ngọt, địa vị để lợi dụng phụ nữ', 'Thêm Phục Binh, Quan Phù, Quan Phủ: dụ dỗ, lừa gạt, phản bội trắng trợn'] }, { t: 'Nữ', i: 'star', tone: 'red', items: ['Đào Hoa là chính người ấy, Thiên Không là lửa trên trời, hoa gặp lửa thì héo', 'Có nhan sắc mà thiếu duyên, cả duyên dáng lẫn duyên phận', 'Tình duyên bẽ bàng'] }] },
    { t: 'p', x: 'Mệnh có **Thiên Không và Hồng Loan** thì tư cách thanh cao, thích an nhàn, ẩn dật, muốn xa trần tục.' },
    { t: 'h', x: 'Bán thiên triết sỉ', i: 'compass' },
    { t: 'p', x: 'Đó là tên cổ của “lưng trời gãy cánh”: đang lên thì đổ, có thể ở công danh, sự nghiệp hay tình cảm. Người [Tham Vũ](#/hoc/cntv-q1/tham-vu-dong-hanh) có Thiên Không ở Mệnh ít nhất phải **một lần thất bại đau** rồi mới dựng được cơ nghiệp. Ngay cả đường tu cũng không nhẹ: nhiều người sống nửa đời nửa đạo, hoặc bỏ đạo về lại đời.' },
    { t: 'h', x: 'Khi hạn gặp Thiên Không', i: 'hourglass' },
    { t: 'steps', items: [{ t: 'Ngồi yên', x: 'Tốt nhất là khoanh tay, đừng mưu tính chuyện gì. Toan tính đến đâu cũng đầu voi đuôi chuột.' }, { t: 'Hạn vốn xấu thì giữ kỹ', x: 'Có thể tán gia bại sản, gia đình ly tán.' }, { t: 'Chủ động cho đi', x: 'Làm ăn được thì tự trích một phần cho người khó. Tự chọn cách “không” nhẹ hơn để nó tự đến. Đây là cách của tác giả, xem thêm ở [bài #](#/hoc/cntv-q1/dai-han).' }] },
    { t: 'table', head: ['Nhẹ đi khi có', 'Vì sao'], rows: [['Mệnh vô chính diệu', 'Vốn đã “không”, thêm không cũng chẳng sao'], ['Nhật Nguyệt thủ Mệnh', 'Trời không mây thì càng sáng'], ['Hóa Khoa đồng cung', 'Hạn chế được cái “Không”, không đến nỗi mất hết']] },
    { t: 'note', tone: 'heart', title: 'Điều nên giữ trong lòng', x: 'Dù hôm nay quyền cao chức trọng, người Thiên Không cũng nên hiểu rằng cuối cùng rồi cũng hai bàn tay trắng. Biết vậy thì bớt bám giữ, bớt đau.' }
  ],
  remember: ['Thiên Không là được rồi mất.', 'Trong một người có cả thiện lẫn ác, cả đời lẫn đạo.', 'Hạn Thiên Không thì ngồi yên, đừng mưu tính.', 'Vô chính diệu, Nhật Nguyệt, Hóa Khoa thì nhẹ hẳn.']
}

export default lesson
