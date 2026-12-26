import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'sao-va-bo-phan-co-the',
  title: 'Sao và bộ phận cơ thể', sub: 'Mỗi sao chỉ một phần thân thể khi xem bệnh', i: 'c_tat', min: 8,
  goals: ['Tra được sao ứng với bộ phận nào.', 'Biết điều kiện để một sao nói về bệnh.', 'Không dùng lá số thay cho khám bệnh.'],
  blocks: [
    { t: 'lead', x: 'Các sao dưới đây ở **Mệnh, Thân hay Ách** mà gặp sát tinh, bại tinh hay Hình Kỵ xung phá thì bộ phận tương ứng dễ bị thương, đau hay yếu.' },
    { t: 'note', tone: 'warn', title: 'Có triệu chứng thì đi khám', x: 'Bảng này là cách nói của Tử Vi, không phải chẩn đoán. Thấy đau, thấy lạ thì hỏi bác sĩ, dù lá số đẹp hay xấu.' },
    { t: 'h', x: 'Đầu và mặt', i: 'user' },
    { t: 'table', head: ['Sao', 'Bộ phận', 'Khi đi cùng'], rows: [
      ['Thiên Khôi', 'Đầu', 'Thiên Hình cùng cung: đầu dễ bị thương, trừ khi có Giải Thần'], ['Thiên Tướng', 'Mặt', 'Song Hao: mặt nhỏ choắt'], ['Hoa Cái', 'Mặt', 'Không Kiếp hay Kình: rỗ, sẹo, nhiều tàn nhang'],
      ['Thái Dương, Thái Âm', 'Mắt trái, mắt phải', 'Kỵ, Đà: đau mắt. Kình: mắt to mắt nhỏ. Đủ Riêu Đà Kỵ: mù. Một trong ba sao ấy: cận thị'], ['Tả Hữu', 'Hai lông mày', '–'], ['Tam Thai, Bát Tọa', 'Trán, cằm', '–'],
      ['Long Trì', 'Mũi', 'Kình: mũi gồ. Khốc Hư: bệnh trong mũi'], ['Phượng Các', 'Tai', 'Tấu Thư: tai thính. Kiếp Kình: điếc'], ['Cự Môn', 'Miệng, nhân trung', '–'], ['Hóa Kỵ', 'Lưỡi', '–'],
      ['Hóa Quyền', 'Gò má', 'Tử Vi: má đỏ. Thiên Đồng: má trắng. Cự Kỵ: má xám đen'], ['Hóa Lộc', 'Râu', 'Tham Vũ: rậm râu, râu quai nón'], ['Tuế Phá', 'Răng', 'Khốc Hư: đau răng'], ['Phi Liêm', 'Tóc', 'Hồng Loan: tóc dày, dài, óng mượt']
    ] },
    { t: 'h', x: 'Cổ, thân và tay chân', i: 'c_tat' },
    { t: 'table', head: ['Sao', 'Bộ phận', 'Khi đi cùng'], rows: [
      ['Lâm Quan', 'Cổ', '–'], ['Phá Toái', 'Cuống họng', 'Khốc Hư hay Không Kiếp: có thịt thừa ở họng'], ['Thiên Việt', 'Hai vai', 'Song Hao: vai lệch'], ['Đế Vượng', 'Lưng', 'Kình Đà: lưng có tật'], ['Tham Lang', 'Nách', 'Hóa Kỵ: hôi nách'], ['Vũ Khúc, Văn Khúc', 'Ngực', '–'],
      ['Văn Xương', 'Bụng, hoặc tai', 'Tấu Thư: thính tai, cảm âm tốt'], ['Thiên Đồng', 'Dạ dày, ruột', 'Hóa Kỵ: đau dạ dày hay đau ruột'], ['Thai', 'Rốn, tử cung, cơ quan sinh dục nữ', '–'], ['Kình Dương', 'Cơ quan sinh dục nam', '–'], ['Hỷ Thần', 'Hậu môn', '–'],
      ['Thiên Mã', 'Tay chân', '–'], ['Tuần, Triệt', 'Tay chân', '–'], ['Bạch Hổ', 'Xương, máu', '–'], ['Thiên Riêu', 'Lông, hoặc ruột', '–'], ['Thiên Hình', 'Da, vết sẹo', '–'], ['Vũ Khúc', 'Nốt ruồi', 'Đào Hồng: nốt ruồi son quý']
    ] },
    { t: 'link', href: '#/hoc/chuyen-sau/cung-ach-day-du', title: 'Bài đầy đủ về cung Tật Ách', x: 'Nghĩa của từng sao khi ở cung Ách.', i: 'c_tat' }
  ],
  remember: ['Xem ở Mệnh, Thân, Ách.', 'Phải có sát, bại tinh xung phá.', 'Nhật, Nguyệt là đôi mắt.', 'Có triệu chứng thì đi khám.']
}

export default lesson
