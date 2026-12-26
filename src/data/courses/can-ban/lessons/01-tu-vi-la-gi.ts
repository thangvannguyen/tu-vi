import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tu-vi-la-gi',
  title: 'Tử Vi là gì, và khóa này giúp được gì', sub: 'Nguồn gốc, đối tượng, lợi và hại', i: 'stars', min: 5,
  goals: ['Biết Tử Vi dựa trên điều gì.', 'Biết cách học khóa này cho có kết quả.', 'Phân biệt cách dùng có lợi và cách dùng có hại.'],
  blocks: [
    { t: 'lead', x: 'Tử Vi giống một **bản dự báo**. Biết trời sắp mưa thì mang áo mưa, chứ không phải để ngồi nhà than thở.' },
    { t: 'h', x: 'Tử Vi từ đâu ra?', i: 'timeline' },
    { t: 'p', x: 'Sách kể Hy Di Trần Đoàn là người lập ra Tử Vi vào khoảng năm 900. Hơn một ngàn năm trôi qua nên có nhiều phái, chỗ này nói khác chỗ kia. Rất khó truy ra gốc nào đúng, nên người học phải tự kiểm chứng để gạn lọc.' },
    { t: 'note', tone: 'heart', title: 'Giữ đầu óc mở', x: 'Điều mình biết chưa chắc đúng, điều người khác nói khác mình chưa chắc sai. Đừng chê bai, chỉ trích người theo phái khác.' },
    { t: 'h', x: 'Lá số được lập thế nào?', i: 'layers' },
    { t: 'fig', d: 'inputs5', title: 'Năm yếu tố lập lá số' },
    { t: 'p', x: 'Từ **giờ, ngày, tháng, năm sinh và giới tính**, người ta sắp các sao vào 12 cung. Các sao này không phải ngôi sao trên trời, mà là **biểu tượng** mang tính chất riêng. Có phái dùng 101 sao, có phái nhiều hoặc ít hơn. Khóa này dùng 111 sao: 14 chính tinh và 97 phụ tinh.' },
    { t: 'p', x: 'Cốt lõi là âm dương ngũ hành của vũ trụ lớn tác động lên vũ trụ nhỏ là con người. Từ đó mới có tốt xấu, và có lúc thuận lúc nghịch thiên thời.' },
    { t: 'compare', cols: [{ t: 'Lá số nói được', i: 'check', tone: 'jade', items: ['Mức tốt xấu của 12 mặt đời sống', 'Từng đại hạn 10 năm, từng năm, thậm chí từng tháng, từng ngày', 'Tính cách, và phần nào dáng vẻ'] }, { t: 'Lá số không nói được', i: 'ban', tone: 'gold', items: ['Con số cụ thể: giàu, nhưng giàu bao nhiêu', 'Phần do bạn chọn lựa, nỗ lực và phúc bạn đang tạo'] }] },
    { t: 'h', x: 'Dùng Tử Vi sao cho có lợi?', i: 'scale' },
    { t: 'steps', items: [{ t: 'Như bản dự báo', x: 'Thuận thì tiến, nghịch thì lui, để kết quả tốt nhất có thể.' }, { t: 'Để an tâm', x: 'Lúc thuận không ai hỏi tại sao. Lúc xấu mà không hiểu vì sao thì rất khổ. Biết khi nào hết xấu là thấy ánh sáng cuối đường hầm.' }, { t: 'Để hiểu người', x: 'Khi muốn gắn bó sâu với ai, biết tính cách và thời vận của họ thì dễ cảm thông. Nhưng đừng đoán bừa.' }] },
    { t: 'note', tone: 'warn', title: 'Dùng sai thì hại', items: ['Bám chặt vào lá số mà không dám tự quyết, không dám cố hết sức.', 'Thấy số không như ý rồi buồn rầu, trách đời, buông xuôi.', 'Nói điều xấu cho người khác mà không chỉ cách cải thiện.'] },
    { t: 'p', x: 'Người có Nhân định mạnh sẽ đi lệch khỏi mức trung bình của lá số. Vì vậy xem quá kỹ chưa chắc đã đúng. Tác giả cũng cho rằng không có chuyện cúng bái, làm phép để “di cung hoán số”.' },
    { t: 'quote', x: 'Tận nhân lực, tri thiên mạng: ta cứ làm hết sức, còn lại để Trời định và thản nhiên đón nhận.' },
    { t: 'h', x: 'Học khóa này thế nào?', i: 'course' },
    { t: 'steps', items: [{ t: 'Đọc lần lượt', x: 'Phần I bắt buộc phải hiểu và nhớ. Đây là nền cho mọi phần sau.' }, { t: 'Nhớ ý chính, tra chi tiết', x: 'Tính chất các sao thì nhớ phần tóm tắt, còn bảng đầy đủ để tra. Chính tác giả sau hơn 10 năm vẫn phải mở sách với các sao nhỏ.' }, { t: 'Đọc đi đọc lại phần cách cục', x: 'Lâu lâu đọc lại một lần rồi sẽ nhớ.' }, { t: 'Tập với lá số thật', x: 'Đọc các lá số mẫu, rồi luận lá số của chính mình theo đúng các bước.' }] },
    { t: 'note', tone: 'info', title: 'Khóa này chưa bàn', x: 'Lá số trẻ nhỏ: dưới 1x tuổi (x là số của Cục, từ 2 đến 6) phải xem cách khác. Cách tự an sao và phân tích câu phú nằm ở quyển Chuyên Sâu.' },
    { t: 'note', tone: 'tip', title: 'Có cần tự an sao không?', x: 'Mới học thì chưa. Cứ dùng công cụ lập lá số. Muốn đi sâu thì nên học, vì hiểu cách an sao sẽ hiểu sao hơn, và nhận ra khi phần mềm an theo phái khác. Nên dùng quen một nơi để dễ nhìn.' },
    { t: 'link', href: '#/cong-cu/an-sao', title: 'Lập lá số của bạn', x: 'Nhập ngày giờ sinh, chọn năm xem để có sao lưu.', i: 'stars' }
  ],
  remember: ['Tử Vi dựa trên 5 yếu tố: giờ, ngày, tháng, năm sinh và giới tính.', '111 sao: 14 chính tinh, 97 phụ tinh.', 'Dùng như bản tin dự báo, không phải bản án.', 'Chỉ chính mình mới đổi được số của mình.']
}

export default lesson
