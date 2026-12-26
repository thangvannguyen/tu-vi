import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'cu-co-mao-dau',
  title: 'Cự Cơ Mão Dậu: người của thương trường', sub: 'Cái gan của Cự, cái khéo của Cơ', i: 'scale', min: 5,
  goals: ['Hiểu vì sao cách này giỏi kinh doanh.', 'Đoán được ngành từ phụ tinh đi kèm.', 'Biết vai trò của Song Hao và điều kỵ.'],
  blocks: [
    { t: 'lead', x: 'Cự Môn và Thiên Cơ cùng **miếu** ở Mão, Dậu. Cự (Thủy) sinh cho Cơ (Mộc), cái gan liều đẩy cái khéo léo đi xa. Đó là người của thương trường.' },
    { t: 'h', x: 'Cự Môn: ở bầu thì tròn, ở ống thì dài', i: 'mouth' },
    { t: 'p', x: 'Cự Môn là Bắc đẩu tinh, hành Thủy, nên uyển chuyển theo sao đi cùng: gặp võ tinh thì mạnh về võ, gặp văn tinh thì thành công văn chương nghệ thuật, gặp sao kinh doanh thì thành tay buôn cự phách, gặp dâm tinh thì buông thả.' },
    { t: 'table', head: ['Cự Môn', 'Vị trí'], rows: [['Miếu', 'Mão, Dậu'], ['Vượng', 'Tý, Ngọ, Dần'], ['Đắc', 'Thân, Hợi'], ['Hãm', 'Thìn, Tuất, Sửu, Mùi, Tỵ']] },
    { t: 'compare', cols: [{ t: 'Sáng', i: 'check', tone: 'jade', items: ['Thông minh, nhân hậu dù mang tên ám tinh', 'Khéo ăn nói, hùng biện, thuyết phục giỏi'] }, { t: 'Hãm', i: 'alert', tone: 'red', items: ['Nói thiếu suy nghĩ, thiếu thận trọng', 'Mất lòng người, thị phi, có khi mang họa vì cái miệng'] }] },
    { t: 'h', x: 'Thiên Cơ: thiện tinh có đầu óc kinh doanh', i: 'brain' },
    { t: 'p', x: 'Thiên Cơ là Nam đẩu tinh, hành Mộc, một phúc thiện tinh nên dù hãm cũng không mất hết tính thiện.' },
    { t: 'table', head: ['Thiên Cơ', 'Vị trí'], rows: [['Miếu', 'Thìn, Tuất, Mão, Dậu'], ['Vượng', 'Tỵ, Thân'], ['Đắc', 'Tý, Ngọ, Sửu'], ['Hãm', 'Dần, Hợi']] },
    { t: 'p', x: 'Đắc thì khéo tay, sáng trí, mưu lược mà nhân từ, cởi mở. Miếu vượng thì phú quý, phúc thọ và **có khiếu kinh doanh**.' },
    { t: 'h', x: 'Kinh doanh ngành nào?', i: 'target' },
    { t: 'p', x: 'Người [Tham Vũ](#/hoc/can-ban/tham-vu-dong-hanh) thường làm kỹ nghệ, chuyên môn. Người Cự Cơ **không bó vào một ngành**. Phụ tinh đi kèm ở Mệnh cho biết hướng đi.' },
    { t: 'table', head: ['Thêm sao', 'Hướng làm ăn'], rows: [['Bạch Hổ, Thái Tuế, Quan Phù', 'Khiếu luật pháp: làm luật, quan tòa, luật sư có tiếng, kinh doanh liên quan luật'], ['Xương Khúc, Khôi Việt, Hóa Khoa, Tấu Thư', 'Khiếu văn nghệ: xuất bản, báo chí, nhạc, phim'], ['Tả Hữu, Hóa Lộc, Thiên Hình, Thiên Y, Quang Quý', 'Y dược: nhỏ là phòng mạch, lớn là bệnh viện, viện bào chế'], ['**Đại Hao, Tiểu Hao**', 'Tầm vóc lớn, gọi là “Chúng thủy triều đông”']] },
    { t: 'h', x: 'Chúng thủy triều đông', i: 'thuy' },
    { t: 'p', x: 'Chỉ có Cự Cơ thì mới ở mức tiểu thương. Thêm **Song Hao** mới lên tầm lớn. Tên cách nghĩa là mọi dòng sông đều chảy về đông.' },
    { t: 'steps', items: [{ t: 'Song Hao là nước', x: 'Hao thuộc Thủy, được hành Kim của cung Dậu sinh, nên nước dồi dào không dứt. Nước tượng trưng cho tiền.' }, { t: 'Nước chảy từ Dậu sang Mão', x: 'Dậu là phương Tây, Mão là phương Đông.' }, { t: 'Nước nuôi cây', x: 'Hành Mộc của Thiên Cơ ở Mão nhờ vậy mà tươi tốt.' }] },
    { t: 'compare', cols: [{ t: 'Thuận', i: 'check', tone: 'jade', items: ['Mệnh ở Mão tốt hơn ở Dậu', 'Tốt nhất với tuổi Ất, Bính, Kỷ, Tân'] }, { t: 'Kỵ', i: 'ban', tone: 'red', items: ['Song Hao gặp **Hóa Lộc hoặc Lộc Tồn**: ra tiền dễ, nhưng tiền vào tay này ra tay kia', 'Mệnh ở Dậu: vẫn giàu, nhưng sách ghi càng giàu thì tuổi thọ càng giảm'] }] },
    { t: 'quote', x: 'Song Hao Mão Dậu ái ngộ Cự Cơ, tối hiềm Hóa Lộc.', by: 'Câu phú trong sách' },
    { t: 'note', tone: 'info', title: 'Vì sao kỵ Lộc?', x: 'Không phải do ngũ hành sinh khắc, mà do ý nghĩa: Hao là hao tốn. Lộc gặp Hao như thả tiền trôi theo dòng nước.' },
    { t: 'h', x: 'Nữ mệnh Cự Cơ Mão Dậu', i: 'user' },
    { t: 'p', x: 'Người phụ nữ này giỏi buôn bán, không thua gì đàn ông. Nhưng Cơ hiền không trói nổi Cự gan liều, phóng khoáng. Cự là cái miệng, nên dù miếu vượng vẫn dễ khắc khẩu: vợ chồng xa thì nhớ, gần thì cãi. Ngoài giỏi giang, trong nhà thường có điều không yên. Sách còn ghi họ có nhiều tham vọng và ham muốn tình dục mạnh.' },
    { t: 'compare', cols: [{ t: 'Mẫu thứ nhất', i: 'c_quan', tone: 'blue', items: ['Giấu hoặc dồn nén ham muốn ấy', 'Biến nó thành tham vọng làm ăn'] }, { t: 'Mẫu thứ hai', i: 'star', tone: 'red', items: ['Sống buông thả, phóng khoáng', 'Không thua ai cả ở thương trường lẫn cuộc chơi, dám bỏ ngàn vàng mua một trận cười'] }] },
    { t: 'note', tone: 'heart', title: 'Đọc với bối cảnh', x: 'Đây là cách nhìn của sách về phụ nữ mạnh mẽ. Muốn nói về một người cụ thể thì phải xem cả lá số.' }
  ],
  remember: ['Cự Cơ cùng miếu ở Mão Dậu, Thủy sinh Mộc.', 'Phụ tinh cho biết ngành.', 'Song Hao đưa lên tầm lớn, kỵ gặp Lộc.', 'Mệnh ở Mão tốt hơn ở Dậu.']
}

export default lesson
