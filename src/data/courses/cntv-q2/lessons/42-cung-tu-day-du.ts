import { saoBlocks } from '@/data/sao-o-cung/blocks'
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cung-tu-day-du',
  title: 'Cung Tử Tức: đủ mọi sao', sub: 'Con đông hay ít, dễ nuôi hay khó', i: 'c_tu', min: 18,
  goals: ['Đoán trai gái theo Nam đẩu, Bắc đẩu.', 'Biết các bộ sao sinh đôi, con dị bào.', 'Tra được nghĩa của từng sao ở cung Tử.'],
  blocks: [
    { t: 'lead', x: 'Cung Tử nói về **con cái**: nhiều hay ít, dễ hay khó nuôi, hợp hay khắc. Tốt xấu còn chịu ảnh hưởng của Mệnh, Thân, Phúc.' },
    { t: 'h', x: 'Trai nhiều hay gái nhiều?' },
    { t: 'compare', cols: [
      { t: 'Nam đẩu: trai nhiều hơn', i: 'sun', tone: 'gold', items: ['Thiên Phủ, Thiên Tướng', 'Thiên Cơ, Thiên Lương, Thiên Đồng', 'Thất Sát, Thái Dương'] },
      { t: 'Bắc đẩu: gái nhiều hơn', i: 'moon', tone: 'blue', items: ['Thái Âm, Tham Lang, Cự Môn', 'Liêm Trinh, Vũ Khúc, Phá Quân'] }
    ] },
    { t: 'table', head: ['Cung Tử có', 'Đoán'], rows: [
      ['Một Nam đẩu và một Bắc đẩu', 'Dương cung thì trai nhiều, âm cung thì gái nhiều'],
      ['Tử Vi một mình, hay cùng Nam đẩu', 'Trai nhiều (Tử Vi thuộc cả hai đẩu)'],
      ['Tử Vi cùng Bắc đẩu', 'Gái nhiều'],
      ['Cung Tử là dương cung', 'Con trai đầu lòng dễ nuôi'],
      ['Cung Tử là âm cung', 'Con gái đầu lòng dễ nuôi']
    ] },
    { t: 'fig', d: 'chiWheel', o: { mode: 'amduong' }, title: 'Cung nào dương, cung nào âm?' },
    { t: 'h3', x: 'Theo năm sinh nở' },
    { t: 'p', x: 'Xem **cung tiểu hạn** của năm sinh. Có Nam đẩu thì sinh trai. Có cả hai đẩu thì dương cung sinh trai. Cung trống thì lấy chính tinh cung xung chiếu. Có Tuần Triệt thì đảo ngược.' },
    { t: 'h', x: 'Hiếm muộn, sinh đôi, con dị bào' },
    { t: 'kv', items: [
      ['Dễ hiếm muộn', 'Sinh ban ngày mà cung Tử có Thái Dương hãm hay Thái Âm chiếu. Sinh ban đêm mà có Thái Âm hãm hay Thái Dương chiếu.'],
      ['Sinh đôi', 'Thai, Nhật, Nguyệt cùng cung Tử. Nhật hay Nguyệt ở Tử giáp sao Thai. Thai, Tả, Hữu cùng cung Tử.'],
      ['Con dị bào', 'Thiên Tướng và Tuyệt. Thái Âm và Thiên Phúc. Cơ Cự cùng cung. Cơ Nguyệt Đồng Lương. Phục Binh và Tướng Quân. Thai và Đế Vượng.'],
      ['Dị bào kiểu nào?', 'Dương cung: cùng cha khác mẹ. Âm cung: cùng mẹ khác cha.'],
      ['Cung Tử xấu, nhưng ba cung hội hợp và Phúc, Mệnh, Thân đẹp', 'Sách nói lấy vợ lẽ thì đông con, dễ nuôi, con khá.']
    ] },
    { t: 'note', tone: 'heart', title: 'Lời tác giả', x: ['Sách nói vậy chứ không chắc đúng 100%. Tác giả thử với một cặp vợ chồng: chồng ra số có con dị bào, nhìn ngoài không thấy, mà nói ra thì vợ chồng xào xáo.', 'Câu lấy vợ lẽ cũng vậy: vợ đọc thì lo, chồng đọc thì sinh ý khác. Xã hội nay khác xưa, chép lại chỉ để tham khảo.', 'Chính tác giả không xem số con, trai gái. **Con là duyên, trời cho bao nhiêu thì nhận bấy nhiêu.**'] },
    { t: 'h', x: 'Nhìn nhanh 14 chính tinh' },
    { t: 'fig', d: 'saoMap', o: { cung: 'tu' }, title: 'Chính tinh nào đẹp ở cung Tử?', cap: 'Bấm một ô để đọc nghĩa của sao ở vị trí đó.' },
    { t: 'note', tone: 'tip', title: 'Đọc các con số', x: 'Sách viết từ thời chưa có kế hoạch gia đình. “Nhiều con” ngày nay hiểu là hai, ba con. “Sinh nhiều nuôi ít” hiểu là khó nuôi hoặc dễ mất một.' },
    ...saoBlocks('tu'),
    { t: 'link', href: '#/cong-cu/sao-o-cung', title: 'Tra nghĩa một sao ở từng cung', x: 'Chọn sao, chọn cung, đọc ngay', i: 'star' }
  ],
  remember: ['Nam đẩu: trai. Bắc đẩu: gái.', 'Dương cung: trai đầu lòng dễ nuôi.', 'Đà Kỵ, Không Kiếp ở Tử: hiếm muộn, khó nuôi.', 'Con là duyên.']
}

export default lesson
