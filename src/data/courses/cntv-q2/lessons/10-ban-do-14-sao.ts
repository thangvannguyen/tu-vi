import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'ban-do-14-sao',
  title: '14 chính tinh: bốn bộ, hai nhóm, hai chòm', sub: 'Sao nào đi với sao nào, mạnh lúc nào', i: 'crown', min: 14,
  goals: ['Xếp đúng 14 sao vào bốn bộ và hai nhóm âm dương.', 'Biết Nam đẩu, Bắc đẩu mạnh ở nửa nào của hạn.', 'Tra được ngũ hành và nét chính của từng sao.'],
  blocks: [
    { t: 'lead', x: 'Quyển Căn Bản đã giới thiệu 111 sao: 14 chính tinh và 97 phụ tinh. Quyển Chuyên Sâu nói tiếp hai điều còn thiếu: **các sao tác động lên nhau ra sao** và **mỗi sao nặng bao nhiêu**. Nhiều người cứ lo vì một phụ tinh xấu mà quên nhìn chính tinh, trung tinh đang đẹp.' },
    { t: 'h', x: 'Bốn bộ sao là tứ tượng', i: 'yinyang' },
    { t: 'p', x: 'Tử Vi đi từ Dịch lý: thái cực sinh lưỡng nghi là Âm và Dương, lưỡng nghi sinh tứ tượng. Bốn tượng ấy là bốn bộ chính tinh.' },
    { t: 'fig', d: 'bars', o: { rows: [['Sát Phá Liêm Tham', 100, 'red', '100% dương'], ['Tử Phủ Vũ Tướng', 60, 'gold', '60% dương'], ['Cự Nhật', 40, 'jade', '40% dương'], ['Cơ Nguyệt Đồng Lương', 3, 'blue', '0% dương']], max: 100 }, title: 'Phần dương trong mỗi bộ' },
    { t: 'compare', cols: [
      { t: 'Dương', i: 'sun', tone: 'gold', items: ['Thực hành', 'Cứng rắn', 'Nhanh nhẹn', 'Mạnh mẽ'] },
      { t: 'Âm', i: 'moon', tone: 'blue', items: ['Lý thuyết', 'Nhu mì', 'Chậm rãi', 'Mềm yếu'] }
    ] },
    { t: 'example', i: 'users', title: 'Hai người khác hẳn nhau', x: ['Người Sát Phá Tham như Trương Phi: nóng, ào ào, ít lời, nghĩ gì làm nấy, ruột để ngoài da.', 'Người Cơ Nguyệt Đồng Lương như liễu yếu đào tơ: từ từ, lưỡng lự, khó dứt khoát.'] },
    { t: 'note', tone: 'info', title: 'Sách ghi hai số cho bộ Tử Phủ Vũ Tướng', x: 'Trang 50 viết 60% âm, 40% dương. Bảng ở trang 55 viết 60% dương, 40% âm. Bài này theo bảng, vì cả bốn sao đều thuộc nhóm sao dương.' },
    { t: 'h', x: 'Hai nhóm sao không bao giờ đồng cung', i: 'grid' },
    { t: 'cards', cols: 2, items: [
      { t: 'Nhóm sao dương: 8 sao', i: 'sun', tone: 'gold', x: 'Tử, Phủ, Vũ, Tướng, Liêm, Sát, Phá, Tham. Thực hành cao, nam tính, mạnh, nhanh, cương quyết. Hợp với **võ**.' },
      { t: 'Nhóm sao âm: 6 sao', i: 'moon', tone: 'blue', x: 'Cơ, Nguyệt, Đồng, Lương, Cự, Nhật. Lý thuyết hơn thực hành, giỏi nói hơn giỏi làm, nữ tính, mềm mỏng, cẩn trọng. Hợp với **văn**.' }
    ] },
    { t: 'p', x: 'Trên lá số, hai nhóm xếp xen kẽ, cung này nhóm dương thì cung kề là nhóm âm. Vì vậy trong [[tam phương tứ chính]] của một cung chỉ có sao của **một nhóm**.' },
    { t: 'h', x: 'Nam đẩu và Bắc đẩu', i: 'compass' },
    { t: 'table', head: ['Nhóm', 'Các sao', 'Mạnh vào lúc'], rows: [
      ['**Bắc đẩu** (7)', 'Tử Vi, Thái Âm, Tham Lang, Cự Môn, Liêm Trinh, Vũ Khúc, Phá Quân', 'Nửa đầu của hạn'],
      ['**Nam đẩu** (7)', 'Thiên Phủ, Thiên Tướng, Thiên Cơ, Thiên Lương, Thiên Đồng, Thất Sát, Thái Dương', 'Nửa sau của hạn']
    ], cap: 'Hạn ở đây là đại hạn hoặc tiểu hạn. Gặp Tuần, Triệt thì đảo lại.' },
    { t: 'note', tone: 'tip', title: 'Cách nhớ', x: 'Nam đẩu là cả 5 sao có chữ **Thiên**, thêm 2 sao bắt đầu bằng **Th** là Thất Sát và Thái Dương. Còn lại là Bắc đẩu. Riêng Thái Âm cũng bắt đầu bằng Th nhưng thuộc Bắc đẩu.' },
    { t: 'p', x: 'Có sách xếp riêng bốn đế tinh: Tử Vi vừa nam vừa bắc nhưng thiên về bắc, Thiên Phủ vừa nam vừa bắc nhưng thiên về nam. Thái Dương là trung thiên đế tinh thiên về nam, Thái Âm là trung thiên đế tinh thiên về bắc.' },
    { t: 'h', x: 'Hai chòm sao', i: 'stars' },
    { t: 'table', head: ['Chòm', 'Đế tinh', 'Bắc đẩu', 'Nam đẩu'], rows: [
      ['**Tử Vi** (6 sao)', 'Tử Vi, Thái Dương', 'Liêm Trinh, Vũ Khúc', 'Thiên Đồng, Thiên Cơ'],
      ['**Thiên Phủ** (8 sao)', 'Thiên Phủ, Thái Âm', 'Tham Lang, Cự Môn, Phá Quân', 'Thiên Tướng, Thiên Lương, Thất Sát']
    ], cap: 'Mỗi chòm có số sao Bắc đẩu và Nam đẩu bằng nhau: 2 và 2, 3 và 3.' },
    { t: 'h', x: 'Bảng tra 14 chính tinh', i: 'layers' },
    { t: 'table', head: ['Sao', 'Ngũ hành', 'Nét chính'], rows: [
      ['Tử Vi', 'Âm Thổ', 'Đế tinh, vua. Ban phúc, lộc, uy quyền. Không có hãm, tức không có xấu.'],
      ['Thiên Phủ', 'Dương Thổ', 'Tài tinh, kho tiền, phó của Tử Vi. Ban phúc lộc. Không có hãm.'],
      ['Vũ Khúc', 'Âm Kim', 'Tài tinh, tiền. Cô độc. Càng sáng càng tốt. Hãm thì ít tiền, khắc nghiệt, cô độc.'],
      ['Thiên Tướng', 'Dương Thủy', 'Vị tướng. Sáng thì tốt, tối thì xấu.'],
      ['Thất Sát', 'Dương Kim đới Hỏa', 'Sát Phá Liêm Tham là bốn **hung sát tinh** trong chính tinh. Phải miếu vượng mới tốt, và cái tốt cũng thăng trầm. Đắc thì trung bình. Hãm thì gây hại đủ điều.'],
      ['Phá Quân', 'Âm Thủy', 'Như trên.'],
      ['Liêm Trinh', 'Âm Hỏa', 'Như trên.'],
      ['Tham Lang', 'Âm Mộc đới Thủy', 'Như trên.'],
      ['Thiên Cơ', 'Dương Mộc đới Hỏa', 'Cơ Nguyệt Đồng Lương là bộ sao **hiền lương**. Miếu vượng thì tốt, đắc thì trung bình, hãm thì kém tốt chứ không tệ như Sát Phá Tham.'],
      ['Thái Âm (Nguyệt)', 'Âm Thủy', 'Như trên.'],
      ['Thiên Đồng', 'Dương Thủy đới Hỏa', 'Như trên.'],
      ['Thiên Lương', 'Dương Thổ', 'Như trên.'],
      ['Cự Môn', 'Âm Thổ đới Thủy', 'Ám tinh, cái miệng. Miếu vượng thì ăn nói đanh thép nhưng không tốt trọn. Hãm thì cái miệng hại cái thân, mất lòng người.'],
      ['Thái Dương (Nhật)', 'Dương Hỏa', 'Phúc tinh, quyền tinh. Miếu vượng thì rất tốt nhưng hơi cứng. Đắc thì trung bình. Hãm thì kém, hơi xấu cho sức khỏe.']
    ], cap: '“Đới” là mang thêm tính chất của hành ấy.' },
    { t: 'note', tone: 'quote', title: 'Vì sao bộ hiền lương hãm mà ít hại?', x: 'Một thường dân yếu đuối có xấu cũng chẳng hại được ai nhiều. Một ông quan hay một kẻ mạnh mà xấu thì hại rất nhiều người. Sát Phá Tham hãm là trường hợp thứ hai.' },
    { t: 'note', tone: 'info', title: 'Sách khác có thể ghi khác', x: 'Có tài liệu cho Tử Vi là dương Thổ, Thiên Phủ âm Thổ, Thiên Cơ âm Mộc, Thái Âm âm Thổ, Tham Lang âm Thủy, Thiên Lương âm Thổ, Thất Sát dương Hỏa, Phá Quân dương Thủy. Tác giả chưa xác định được tài liệu nào đúng.' }
  ],
  remember: ['Sao dương 8, sao âm 6, không đồng cung.', 'Bắc đẩu mạnh nửa đầu hạn, Nam đẩu nửa sau.', 'Tử Phủ không hãm.', 'Sát Phá Liêm Tham cần miếu vượng.']
}

export default lesson
