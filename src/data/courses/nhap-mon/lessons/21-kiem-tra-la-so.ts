import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'kiem-tra-la-so',
  title: 'Bước 1: Kiểm tra lá số đúng hay sai', sub: 'Đừng vội luận khi chưa chắc giờ sinh', i: 'checkc', min: 9,
  goals: ['Biết vì sao phải kiểm tra trước khi luận.', 'Có danh sách những điều để đối chiếu.', 'Biết khi nào nên dừng, không xem tương lai.'],
  blocks: [
    { t: 'lead', x: 'Luận hay đến mấy mà lá số sai thì cũng vô ích. Việc đầu tiên luôn là **đoán vài điều đã biết rồi so với thực tế**: tính cách, tốt xấu của vài cung, những đoạn đời đã qua.' },
    { t: 'h', x: 'Đừng tin câu “chắc chắn 100% đúng giờ”', i: 'alert' },
    { t: 'p', x: '**Đương số** là chủ nhân lá số, hoặc người thân đang nhờ xem hộ. Họ không cố tình nói sai, chỉ là không biết mình nhớ sai. Tác giả từng nhiều lần từ chối xem vì thấy không khớp, dù người nhờ quả quyết; ít lâu sau họ đưa giờ khác và lá số lại rất đúng.' },
    { t: 'example', i: 'clock', title: '“Bà nói là sinh sau 11 giờ”', x: 'Một khách báo sinh 10 giờ. Lá số lập ra sai nhiều nên được khuyên hỏi lại gia đình. Mấy hôm sau: “Bà nói là sinh sau 11 giờ”. Lập lại lá số giờ Ngọ thì rất khớp.' },
    { t: 'ul', items: [
      'Người ghi giờ có khi xong việc mới nhìn đồng hồ.',
      'Nơi sinh, mùa, múi giờ cũ làm giờ đồng hồ lệch giờ tự nhiên ([bài #](#/hoc/nhap-mon/an-sao-lap-la-so)).',
      'Sinh gần giờ lẻ (1, 3, 5, 7… giờ) thì luôn xem cả canh giờ trước và sau.'
    ] },
    { t: 'h', x: 'Đối chiếu những gì?', i: 'eye' },
    { t: 'table', head: ['Nhìn vào', 'Phải thấy ở đời thật'], rows: [
      ['Mệnh **Sát Phá Tham**', 'Thẳng thắn, mạnh mẽ, ruột để ngoài da, nói một là một, không nuốt lời. Không thể yếu đuối.'],
      ['Mệnh **Cơ Nguyệt Đồng Lương**', 'Mềm mỏng, không thể cương quyết như nhóm trên.'],
      ['Mệnh **Tử Phủ Vũ Tướng** sáng', 'Có đầu óc, tự chủ, giỏi. Đã thành đạt chưa thì còn tùy đến vận đẹp hay chưa.'],
      ['**Cự Môn** ở hoặc chiếu Mệnh', 'Phải là người hay nói. Sáng thì nói đúng mà vẫn bị ghét, hãm thì ăn nói vô duyên.'],
      ['**Thân cư** cung nào', 'Khớp nét tính cách theo giờ sinh ([bài #](#/hoc/nhap-mon/than-cu-tam-phuong)).'],
      ['Cung **Phụ Mẫu, Phối, Tử, Bào**', 'Nói thử tốt xấu rồi hỏi đúng hay sai.'],
      ['**Nhật Nguyệt** hội Tật Ách, hoặc Nhật Nguyệt ở đâu mà gặp **Hóa Kỵ**', 'Có bệnh về mắt, nhẹ là cận thị.'],
      ['**Thái Dương sáng** ở Tật Ách', 'Hay căng thẳng thần kinh.'],
      ['**Hung sát tinh** ở hoặc hội về Tật Ách', 'Có bệnh nặng. Có khi chưa đến hạn xấu nên bệnh chưa phát.'],
      ['Các **đại vận đã qua**', 'Thuận hay nghịch có khớp không ([bài #](#/hoc/nhap-mon/dai-van-10-nam)).']
    ] },
    { t: 'note', tone: 'info', x: 'Tử Vi chỉ nói tính cách **bẩm sinh**. Người đã sửa được tính mình thì sẽ khác, nên hãy hỏi tính hồi nhỏ. Đề nghị người nhờ xem trả lời thật lòng.' },
    { t: 'h', x: 'Đúng bao nhiêu thì xem tiếp?', i: 'scale' },
    { t: 'cards', cols: 3, items: [
      { i: 'checkc', t: 'Từ 6/10 trở lên', x: 'Coi như đúng lá số, được luận tương lai.', tone: 'jade' },
      { i: 'alert', t: 'Khoảng 5/5', x: 'Hỏi kỹ lại giờ sinh; thử nhích lên, nhích xuống một canh giờ.', tone: 'gold' },
      { i: 'ban', t: 'Dưới 6/10 dù đã thử', x: 'Từ chối xem tương lai.', tone: 'red' }
    ] },
    { t: 'h', x: 'Khi lá số đầu tiên là của chính bạn', i: 'user' },
    { t: 'p', x: 'Thấy sai thì kiểm tra lại giờ, ngày, tháng sinh của mình trước. Nếu xem cho mình trật hết, hãy thử xem cho người khác, đừng vội cho là sách dạy sai.' },
    { t: 'note', tone: 'tip', title: 'Cách lên tay', x: 'Nhờ người được xem phản hồi về sau. Ghi điều đúng, điều chưa đúng và tìm lý do. Xem càng nhiều lá số, bạn càng có nhiều chi tiết để kiểm tra.' }
  ],
  remember: ['Luôn đoán quá khứ và tính cách trước, luận tương lai sau.', 'Người nhờ xem khẳng định đúng giờ vẫn có thể sai.', 'Đúng từ 6/10 trở lên mới xem tiếp; dưới đó thì thử giờ khác hoặc từ chối.', 'Tử Vi chỉ nói tính bẩm sinh, không biết ta đã sửa mình ra sao.']
}

export default lesson
