import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'sao-cung-menh',
  title: 'Cung Mệnh: đào hoa, sát tinh, bại tinh', sub: 'Những sao dễ làm người mới lo', i: 'alert', min: 16,
  goals: ['Đọc đúng Đào Hồng, Không Kiếp, Kình Đà, Hỏa Linh ở Mệnh.', 'Biết Hao, Tang Hổ, Khốc Hư khi đắc và khi hãm.', 'An được sao Âm Sát theo tháng sinh.'],
  blocks: [
    { t: 'lead', x: 'Bài này đọc nốt những sao ở cung Mệnh mà nghe tên ai cũng ngại. Nhớ hỏi trước: **sao đắc hay hãm, có sao giải không?**' },
    { t: 'h', x: 'Đào Hồng, Không Kiếp', i: 'heart' }, { t: 'sao', cung: 'menh', nhom: 6 },
    { t: 'h', x: 'Kình Dương, Đà La', i: 'shield' }, { t: 'sao', cung: 'menh', nhom: 7 },
    { t: 'h', x: 'Hỏa Tinh, Linh Tinh', i: 'alert' }, { t: 'sao', cung: 'menh', nhom: 8 },
    { t: 'h', x: 'Thiên Không, Thiên Riêu', i: 'moon' }, { t: 'sao', cung: 'menh', nhom: 9 },
    { t: 'h', x: 'Lục bại tinh', i: 'c_tai' }, { t: 'sao', cung: 'menh', nhom: 10 },
    { t: 'h', x: 'Sao Âm Sát', i: 'eye' },
    { t: 'p', x: 'Tử Vi Việt Nam và phần mềm lập lá số thường **không có** sao này. Âm Sát dễ an vì chỉ theo tháng sinh, nên tác giả giới thiệu thêm.' },
    { t: 'table', head: ['Tháng sinh âm lịch', 'Âm Sát ở'], rows: [['1 và 7', 'Dần'], ['2 và 8', 'Tý'], ['3 và 9', 'Tuất'], ['4 và 10', 'Thân'], ['5 và 11', 'Ngọ'], ['6 và 12', 'Thìn']] },
    { t: 'kv', items: [
      ['Ở Mệnh, cùng Thiên Lương', 'Có “âm nhãn”, dễ thấy ma quỷ hay có sức hút kỳ bí, vì vậy thần kinh suy nhược dần. Thêm Linh Tinh càng kỳ bí. Thêm Hao và Không tinh thì ngả sang tôn giáo thần bí. Các nhà sư Mật tông giỏi huyền bí phần lớn có Âm Sát cùng Thiên Lương hay Thiên Cơ.'],
      ['Ở Phối', 'Đau khổ, ngơ ngẩn vì chia ly hay mất người. Phải xét thêm cung Phối tốt hay xấu.'],
      ['Ở Tài', 'Tự cao, đam mê mà phá sản. Nếu Tài, Mệnh, Thân, Phúc không xấu thì chỉ là tốn nhiều tiền cho niềm đam mê của mình.'],
      ['Ở Phúc', 'Tâm lý quá khích, cuồng tín. Thêm sát kỵ tinh thì có thể bị điên.'],
      ['Ở Điền', 'Nhà có ma quỷ hay hồn người thân phảng phất. Tác giả nhắc: đây chỉ là một khả năng, đừng thấy sao là khẳng định.']
    ] }
  ],
  remember: ['Sát tinh đắc thì dũng, hãm thì họa.', 'Thiên Không: biết đủ, biết cho.', 'Đào Hoa một mình không đáng lo.', 'Song Hao ở Mão Dậu cùng Cự Cơ: tiền như nước.']
}

export default lesson
