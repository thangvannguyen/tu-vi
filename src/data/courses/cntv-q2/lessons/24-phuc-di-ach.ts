import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'phuc-di-ach',
  title: 'Sao ở cung Phúc, Di, Ách', sub: 'Gốc rễ, đường đi và sức khỏe', i: 'c_phuc', min: 13,
  goals: ['Hiểu vì sao Phúc chỉ đứng sau Mệnh.', 'Biết mình hợp ở gần hay đi xa.', 'Đọc cung Ách như lời nhắc giữ gìn, không phải chẩn đoán.'],
  blocks: [
    { t: 'lead', x: 'Ba cung này không nói về thành tích. Chúng nói về **chỗ dựa**: gốc nhà, xã hội bên ngoài và cơ thể.' },
    { t: 'h', x: 'Cung Phúc: chỗ dựa vô hình', i: 'c_phuc' },
    { t: 'compare', cols: [
      { t: 'Mệnh tốt, Phúc kém', i: 'alert', tone: 'red', items: ['Có nhiều mà hưởng ít.', 'Hay mệt giữa lúc thành công.'] },
      { t: 'Mệnh kém, Phúc tốt', i: 'check', tone: 'jade', items: ['Đến đường cùng lại có lối ra.', 'Thường gặp người giúp.'] }
    ] },
    { t: 'table', head: ['Sao ở Phúc', 'Ý chính'], rows: [
      ['Thiên Lương, Thiên Đồng', 'Phúc tinh đúng chỗ. Hãm cũng không gây hại.'],
      ['Tử Vi, Thiên Phủ, Thiên Tướng', 'Được che chở, họ hàng khá. Thiên Phủ kỵ gặp các sao Không.'],
      ['Thất Sát, Phá Quân, Tham Lang', 'Nên lập nghiệp xa quê thì khá hơn.'],
      ['Thái Dương, Thái Âm', 'Sáng thì thong thả, được nhờ. Hãm thì tự lo nhiều.'],
      ['Cự Môn hãm, Hóa Kỵ', 'Trong họ hay có chuyện tranh cãi; mình nên là người hòa giải.'],
      ['Quang Quý, Quan Phúc, Tứ Đức', 'Thêm may, thêm người đỡ.'],
      ['Tuần Triệt', 'Cung xấu gặp thì đỡ; cung tốt gặp thì phải tự tạo phúc.']
    ] },
    { t: 'note', tone: 'heart', title: 'Cung duy nhất tự nạp thêm được', x: 'Hãy nghĩ cung Phúc như sổ tiết kiệm. Lá số ghi số dư lúc mới sinh. Gửi thêm hay rút ra là việc của mình.' },
    { t: 'h', x: 'Cung Di: ra ngoài gặp ai?', i: 'c_di' },
    { t: 'table', head: ['Sao ở Di', 'Ra ngoài'], rows: [
      ['Tử Phủ, Khôi Việt, Tả Hữu', 'Gặp người giúp, gần người có vị trí.'],
      ['Lộc Mã, Song Lộc', 'Đi xa làm ăn thuận.'],
      ['Thiên Đồng ở Mão, Thiên Cơ sáng', 'Càng đi càng khá.'],
      ['Thất Sát, Liêm Trinh sáng', 'Có oai, được nể.'],
      ['Cự Môn hãm, Hóa Kỵ', 'Dễ thị phi. Nói ít lại.'],
      ['Không Kiếp, Thiên Hình', 'Coi chừng lừa gạt, xe cộ. Đọc kỹ giấy tờ.'],
      ['Đào Hồng', 'Duyên thường gặp ở nơi xa hoặc trên đường.']
    ] },
    { t: 'h', x: 'Cung Ách: nhắc giữ chỗ nào?', i: 'c_tat' },
    { t: 'p', x: 'Cung này **không cần sao quá vượng**. Phúc tinh như Thiên Lương, Thiên Đồng, Tử Vi, Thiên Phủ ở đây là yên tâm. Hóa Khoa, Hóa Lộc cũng giải bớt.' },
    { t: 'table', head: ['Sao', 'Nên để ý'], rows: [
      ['Thái Dương, Thái Âm', 'Mắt, đầu, giấc ngủ, huyết áp'],
      ['Thiên Đồng', 'Tiêu hóa'],
      ['Thiên Cơ', 'Gân, thần kinh, tay chân'],
      ['Vũ Khúc, Thất Sát', 'Phổi, da, chấn thương nhẹ'],
      ['Thiên Tướng', 'Đầu, mặt'],
      ['Cự Môn, Văn Khúc', 'Miệng, họng'],
      ['Tang Môn, Bạch Hổ', 'Khí huyết, xương khớp'],
      ['Thiên Mã, Đà La', 'Chân tay, đi lại']
    ] },
    { t: 'note', tone: 'warn', title: 'Không dùng Tử Vi để chẩn bệnh', items: ['Bảng trên là liên tưởng của người xưa, chưa được khoa học kiểm chứng.', 'Có triệu chứng thì đi khám. Đừng trì hoãn vì “sao nói không sao”.', 'Không báo cho ai rằng họ sẽ mắc bệnh nặng. Câu đó chỉ gây sợ.'] }
  ],
  remember: ['Phúc đứng sau Mệnh, trước các cung khác.', 'Phúc là sổ tiết kiệm.', 'Di tốt thì nên đi, Di khó thì nên cẩn lời.', 'Cung Ách để nhắc giữ gìn, không để chẩn đoán.']
}

export default lesson
