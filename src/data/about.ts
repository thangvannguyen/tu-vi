/* Nội dung trang "Tử Vi là gì?" */
/** Nguồn gốc (theo bài “Các phái Tử Vi”, Chuyên Sâu) */
export const ORIGIN = [
  { when: 'Thế kỷ 10', t: 'Trần Đoàn lập ra Tử Vi', x: 'Ông sống đời Tống bên Trung Quốc, hiệu Hy Di, được coi là tổ sư. Sau 30 năm học Dịch, ông dựa trên Dịch lý mà lập ra môn này.' },
  { when: 'Năm 1257', t: 'Tử Vi sang Việt Nam', x: 'Đời vua Trần Thái Tông, Hoàng Bính đem sách Tử Vi sang nước ta. Từ đó Tử Vi Việt Nam đi con đường riêng.' },
  { when: 'Ngày nay', t: 'Mỗi nơi một nét', x: 'Tử Vi Đài Loan coi trọng Tứ Hóa. Tử Vi Việt Nam dùng nhiều sao phụ và rất coi trọng Tuần, Triệt. Trang này dạy theo Tử Vi Việt Nam.' },
]

/** Cùng một chuyện: điều Tử Vi trả lời được và điều không trả lời được (theo bài 7, Nhập Môn) */
export const ASKS = [
  { art: 'self', yes: 'Mình là người thế nào?', a: 'Lá số cho thấy tính cách, tướng mạo, điểm mạnh và điểm yếu.', no: 'Mình sẽ sống tốt hay xấu?', b: 'Tích phúc hay tạo nghiệp là do mình chọn.' },
  { art: 'money', yes: 'Mình có giàu không?', a: 'Lá số cho thấy mức độ: kiếm tiền dễ hay khó, có giữ được tiền không.', no: 'Mình sẽ có bao nhiêu tiền?', b: 'Có mức độ, không có con số.' },
  { art: 'work', yes: 'Mình hợp nghề gì?', a: 'Lá số chỉ hướng: hợp nghề nào, đường công danh có thuận không.', no: 'Nên vào công ty A hay B?', b: 'Chuyện quá chi tiết thì lá số không chỉ ra được.' },
  { art: 'time', yes: 'Lúc nào thuận, lúc nào khó?', a: 'Lá số cho thấy sóng lên, sóng xuống: từng chặng 10 năm, từng năm, từng tháng.', no: 'Gặp lúc khó, mình sẽ ra sao?', b: 'Sóng là của trời, tay chèo là của mình.' },
] as const

/** Điều người mới hay hỏi (theo bài 6, 7, 8 của Nhập Môn) */
export const FAQ = [
  { n: '5', unit: 'dữ kiện', q: 'Cần gì để xem?', x: 'Giờ, ngày, tháng, năm sinh âm lịch và giới tính lúc chào đời. Quan trọng nhất là đúng giờ sinh.' },
  { n: '90%', unit: 'nếu người xem giỏi', q: 'Có đúng không?', x: 'Theo tác giả sách, người giỏi có thể đúng trên 90%. Sống quá thiện hay quá ác thì đời thật sẽ lệch khỏi lá số.' },
  { n: '518.400', unit: 'lá số khác nhau', q: 'Có ai trùng lá số với mình không?', x: 'Có, khoảng 16.000 người. Họ giống nhau ở mức độ tốt xấu và lúc thuận, lúc khó, còn đời sống thì mỗi người một khác.' },
  { n: '14', unit: 'sao chính cần nhớ', q: 'Học có khó không?', x: 'Không dễ, nhưng có quy luật, có công thức. Nhớ 14 sao chính và các sao phụ quan trọng, còn lại thì tra.' },
]

export const GOALS = [
  { term: 'Tri mệnh', sub: 'Biết mình', x: 'Hiểu lá số của mình: mạnh ở đâu, yếu ở đâu, giai đoạn nào thuận, giai đoạn nào nghịch.' },
  { term: 'Thuận mệnh', sub: 'Đi đúng hướng gió', x: 'Chọn hướng đi, nghề nghiệp, thời điểm phù hợp. Biết lúc nào nên tiến, lúc nào nên giữ.' },
  { term: 'Chế mệnh', sub: 'Đổi hướng đời mình', x: 'Tu dưỡng việc làm, lời nói, ý nghĩ và tích phúc đức để thay đổi dần số mệnh.' },
]

/** Điều hay bị hiểu sai: lời đồn và cách hiểu đúng */
export const MYTHS = [
  { no: 'Số đã định thì không đổi được', yes: 'Lá số chỉ là một nửa câu chuyện', x: 'Phần trời định và phần do con người tự quyết định gần như ngang nhau. Cùng một lá số, mỗi người sống một cuộc đời khác.' },
  { no: 'Lá số xấu là do xui', yes: 'Gốc rễ là nhân quả', x: 'Lá số đẹp hay xấu là kết quả của những gì đã gieo. Muốn đổi “quả” thì phải gieo “nhân” mới: sống thiện, tích phúc.' },
  { no: 'Cúng giải là đổi được sao', yes: 'Không ai bán được vận may', x: 'Không có nghi lễ, bùa chú hay vật phẩm nào “xóa sao”, “đổi cung”. Ai hứa như vậy để lấy tiền là dấu hiệu lừa đảo.' },
  { no: 'Xem để biết ai tốt, ai xấu', yes: 'Dùng để thấu hiểu, không phán xét', x: 'Tử Vi giúp hiểu mình và người khác hơn, không dùng để dán nhãn, đổ lỗi hay hù dọa ai.' },
]

export const STEPS = [
  { to: '/khoa-hoc/nhap-mon', t: 'Đọc quyển Nhập Môn', x: 'Đi từ khái niệm vận mệnh đến cách đọc và chấm điểm lá số.' },
  { to: '/thuat-ngu', t: 'Gặp từ lạ thì tra hình', x: 'Mỗi thuật ngữ có một hình vẽ và một lời giải thích ngắn.' },
  { to: '/tra-cuu', t: 'Tra nghĩa từng sao', x: '111 sao, mỗi sao có ý chính ở cả 12 cung.' },
  { to: '/cong-cu', t: 'Tự tay tính thử', x: 'Đổi giờ sinh, an sao, chấm điểm cung và đại vận.' },
]
