/* Xếp thuật ngữ theo chủ đề, từ dễ tới khó; trong mỗi chủ đề, từ cần biết trước đứng trước */
export interface Topic { id: string; tab: string; title: string; note: string; terms: string[] }

export const TOPICS: Topic[] = [
  { id: 'la-so', tab: 'Lá số', title: 'Lá số', note: 'Tờ giấy 12 ô để xem một đời người.', terms: ['Lá số', 'Cung', 'Cung Mệnh', 'Cung Thân', 'An sao', 'Đương số'] },
  { id: 'am-duong', tab: 'Âm dương, ngũ hành', title: 'Âm dương và ngũ hành', note: 'Cái gì nuôi cái gì, cái gì chế cái gì. “Ta” là mình, chấm còn lại là hành mình gặp.', terms: ['Âm dương', 'Ngũ hành', 'Tương sinh', 'Tương khắc', 'Sinh nhập', 'Tương hòa', 'Sinh xuất', 'Khắc xuất', 'Khắc nhập', 'Âm Dương thuận lý'] },
  { id: 'ngay-sinh', tab: 'Ngày giờ sinh', title: 'Ngày giờ sinh', note: 'Từ năm, tháng, ngày, giờ sinh âm lịch mà ra lá số.', terms: ['Thiên can', 'Địa chi', 'Can Chi', 'Nạp âm', 'Cục', 'Canh giờ', 'Tuổi âm'] },
  { id: 'cac-sao', tab: 'Các sao', title: 'Các sao', note: 'Hơn 100 sao, chia theo sức ảnh hưởng.', terms: ['Chính tinh', 'Trung tinh', 'Phụ tinh', 'Tứ Hóa', 'Lục cát', 'Lục sát', 'Tuần', 'Triệt', 'Vô chính diệu', 'Cách cục'] },
  { id: 'do-sang', tab: 'Độ sáng', title: 'Độ sáng của sao', note: 'Cùng một sao, sáng thì tốt, tối thì kém. Từ sáng nhất tới tối nhất.', terms: ['Miếu', 'Vượng', 'Đắc', 'Bình hòa', 'Hãm'] },
  { id: 'the-cung', tab: 'Thế các cung', title: 'Các cung nhìn nhau', note: 'Xem một cung là phải xem cả những cung có liên hệ với nó.', terms: ['Đồng cung', 'Xung chiếu', 'Tam hợp', 'Tam phương tứ chính', 'Nhị hợp', 'Giáp', 'Tứ Sinh', 'Tứ Bại', 'Tứ Mộ'] },
  { id: 'van-han', tab: 'Vận hạn', title: 'Vận hạn', note: 'Lúc nào thuận, lúc nào khó.', terms: ['Đại vận', 'Tiểu vận', 'Nguyệt vận', 'Lưu niên đại hạn', 'Sao lưu', 'Tiền vận', 'Hậu vận', 'Thiên Thời', 'Địa Lợi', 'Nhân Hòa'] },
  { id: 'so-menh', tab: 'Số mệnh', title: 'Số mệnh và cách sống', note: 'Phần trời định và phần mình tự quyết.', terms: ['Thiên định', 'Nhân định', 'Nhân quả', 'Nghiệp', 'Tàng thức', 'Thân – Khẩu – Ý', 'Phúc đức', 'Âm đức', 'Tri mệnh', 'Thuận mệnh', 'Chế mệnh'] },
  { id: 'truong-phai', tab: 'Trường phái', title: 'Trường phái và câu phú', note: 'Tử Vi được truyền lại ra sao.', terms: ['Phái Nam', 'Phái Bắc', 'Câu phú'] },
]
