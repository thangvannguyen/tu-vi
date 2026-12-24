import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'an-sao-phan-1',
  title: 'Tự an sao (1): giờ sinh, Mệnh, Cục, chính tinh', sub: 'Dựng khung lá số bằng giấy và bút', i: 'calc', min: 18,
  goals: ['Đổi đúng giờ sinh và xử lý tháng nhuận.', 'An được Mệnh, Thân, tìm được Cục.', 'An đủ 14 chính tinh.'],
  blocks: [
    { t: 'lead', x: 'Quyển Căn Bản không dạy an sao, chỉ khuyên dùng phần mềm. Phần này dạy từng bước để bạn **hiểu lá số từ đâu ra**. Hãy lập sẵn lá số của mình bằng công cụ rồi tự an lại trên giấy và so.' },
    { t: 'note', tone: 'info', x: 'Các sách và phần mềm an sao không hoàn toàn giống nhau, nên phải chấp nhận tương đối. Cách an ở đây theo phần mềm tác giả chọn, và công cụ trong web này cũng làm theo.' },
    { t: 'h', x: 'Chuẩn bị 1: tháng nhuận', i: 'calendar' },
    { t: 'compare', cols: [
      { t: 'Cách thứ nhất', i: 'steps', tone: 'gold', items: ['Sinh trước ngày 15 tháng nhuận: giữ nguyên tháng.', 'Sau ngày 15: tính sang tháng sau. Ví dụ 18/6 nhuận thành 18/7.'] },
      { t: 'Cách thứ hai', i: 'check', tone: 'jade', items: ['Không phân biệt: 18/6 nhuận vẫn là 18/6.', 'Tác giả nghiêng về cách này nhưng chưa kiểm chứng nhiều.'] }
    ] },
    { t: 'p', x: 'Tốt nhất là lập cả hai lá số rồi xem lá nào khớp đời thật hơn.' },
    { t: 'h', x: 'Chuẩn bị 2: đổi giờ sinh', i: 'clock' },
    { t: 'p', x: 'Giờ trên đồng hồ là giờ người đời đặt ra. Giờ Tử Vi là giờ của tự nhiên.' },
    { t: 'table', head: ['Sinh trong khoảng', 'Đổi thế nào'], rows: [
      ['1/1/1943 – 31/3/1945', 'Trừ 1 giờ. Ví dụ 6h15 thành 5h15.'],
      ['1/4/1945 – 31/3/1947', 'Miền Nam trừ 2 giờ. Miền Bắc giữ nguyên.'],
      ['1/4/1947 – 30/6/1955', 'Trừ 1 giờ. Miền Bắc tùy vùng dùng UTC+7 hay UTC+8.'],
      ['1/1/1960 – 13/6/1975', 'Trừ 1 giờ. Miền Bắc từ 1/1/1968 đã dùng giờ chuẩn UTC+7.'],
      ['Sau 13/6/1975', 'Không đổi.']
    ], cap: 'Ngày dương lịch.' },
    { t: 'note', tone: 'warn', title: '45 ngày chưa rõ', x: 'Có sách lấy mốc 1/5/1975 thay vì 13/6/1975. Ai sinh trong khoảng này nên lập cả hai lá số để đối chiếu. Sinh ở nước ngoài thì dùng giờ nơi sinh, miễn là ở Bắc bán cầu.' },
    { t: 'fig', d: 'doiGio', title: 'Đổi giờ sinh' },
    { t: 'h', x: 'Chuẩn bị 3: vẽ bảng', i: 'grid' },
    { t: 'p', x: 'Vẽ bảng 4 hàng 4 cột. Mười hai ô ngoài ghi 12 Chi theo chiều kim đồng hồ, **không bao giờ đổi chỗ**. Hợi ở góc dưới bên phải, Tý ở ngay bên trái Hợi. Bốn ô giữa ghi thông tin chủ nhân, tác giả gọi là Thiên Bàn, còn 12 cung là Địa Bàn. Các sách gọi hai tên này không giống nhau.' },
    { t: 'fig', d: 'boardChi', title: '12 cung cố định', cap: 'Chiều thuận là chiều kim đồng hồ.' },
    { t: 'h', x: 'Can Chi và bản mệnh', i: 'yinyang' },
    { t: 'steps', items: [
      { t: 'Can: số cuối của năm', x: '4 là Giáp, 5 Ất, 6 Bính, 7 Đinh, 8 Mậu, 9 Kỷ, 0 Canh, 1 Tân, 2 Nhâm, 3 Quý.' },
      { t: 'Chi: lấy năm trừ 1920 hoặc 1980, chia 12 lấy dư', x: 'Dư 4 là Tý, 5 Sửu, 6 Dần, 7 Mão, 8 Thìn, 9 Tỵ, 10 Ngọ, 11 Mùi, 0 Thân, 1 Dậu, 2 Tuất, 3 Hợi.' }
    ] },
    { t: 'example', i: 'calc', title: 'Năm 1983', x: ['Số cuối là 3: Can Quý.', '1983 − 1980 = 3: Chi Hợi.', 'Vậy là **Quý Hợi**.'] },
    { t: 'note', tone: 'info', x: 'Sách in “0 là Ngọ, 1 là Mùi”, nhưng theo chính cách đếm của sách (4 là Tý, 9 là Tỵ) thì 10 là Ngọ, 11 là Mùi và 0 là Thân.' },
    { t: 'p', x: 'Theo thứ tự, Can Chi ở vị trí lẻ là dương, chẵn là âm. Có Can Chi rồi thì tra hành bản mệnh:' },
    { t: 'table', head: ['Chi năm', 'Giáp Ất', 'Bính Đinh', 'Mậu Kỷ', 'Canh Tân', 'Nhâm Quý'], rows: [
      ['Tý Sửu, Ngọ Mùi', 'Kim', 'Thủy', 'Hỏa', 'Thổ', 'Mộc'], ['Dần Mão, Thân Dậu', 'Thủy', 'Hỏa', 'Thổ', 'Mộc', 'Kim'], ['Thìn Tỵ, Tuất Hợi', 'Hỏa', 'Thổ', 'Mộc', 'Kim', 'Thủy']
    ] },
    { t: 'h', x: 'Bước 1a: an Mệnh và Thân', i: 'c_menh' },
    { t: 'steps', items: [
      { t: 'Từ Dần là tháng Giêng, đếm thuận đến tháng sinh', x: 'Dừng lại, gọi cung ấy là giờ Tý.' },
      { t: 'Đếm nghịch đến giờ sinh', x: 'Dừng ở đâu là cung **Mệnh**.' },
      { t: 'Cũng từ cung giờ Tý ấy, đếm thuận đến giờ sinh', x: 'Dừng ở đâu là cung **Thân**. Thân chỉ rơi vào Mệnh, Phúc, Quan, Di, Tài hoặc Phối.' },
      { t: 'Từ Mệnh đi thuận, ghi các cung còn lại', x: 'Phụ Mẫu, Phúc Đức, Điền Trạch, Quan Lộc, Nô Bộc, Thiên Di, Tật Ách, Tài Bạch, Tử Tức, Phu Thê, Huynh Đệ. Luôn đi thuận, không kể nam nữ.' }
    ] },
    { t: 'fig', d: 'cungPlacer', title: 'Thử an 12 cung' },
    { t: 'example', i: 'target', title: 'Tháng 8, giờ Dần', x: ['Từ Dần đếm 8 cung: tới Dậu.', 'Dậu là giờ Tý, đếm nghịch: Thân là Sửu, Mùi là Dần. **Mệnh ở Mùi**.', 'Đếm thuận: Tuất là Sửu, Hợi là Dần. **Thân ở Hợi**, tức cung Quan.'] },
    { t: 'h', x: 'Bước 1b: lập Cục', i: 'layers' },
    { t: 'table', head: ['Cung Mệnh', 'Giáp Kỷ', 'Ất Canh', 'Bính Tân', 'Đinh Nhâm', 'Mậu Quý'], rows: [
      ['Tý Sửu', 'Thủy 2', 'Hỏa 6', 'Thổ 5', 'Mộc 3', 'Kim 4'], ['Dần Mão, Tuất Hợi', 'Hỏa 6', 'Thổ 5', 'Mộc 3', 'Kim 4', 'Thủy 2'], ['Thìn Tỵ', 'Mộc 3', 'Kim 4', 'Thủy 2', 'Hỏa 6', 'Thổ 5'],
      ['Ngọ Mùi', 'Thổ 5', 'Mộc 3', 'Kim 4', 'Thủy 2', 'Hỏa 6'], ['Thân Dậu', 'Kim 4', 'Thủy 2', 'Hỏa 6', 'Thổ 5', 'Mộc 3']
    ], cap: 'Cột là Can năm sinh. Ghi Cục vào giữa lá số.' },
    { t: 'h', x: 'Bước 2a: an Tử Vi', i: 'star' },
    { t: 'p', x: 'Tìm ngày sinh âm lịch trong cột của Cục, cung ở đầu hàng là chỗ của Tử Vi.' },
    { t: 'table', head: ['Tử Vi ở', 'Thủy 2', 'Mộc 3', 'Kim 4', 'Thổ 5', 'Hỏa 6'], rows: [
      ['Tý', '22, 23', '25', '5', '7', '9, 19'],
      ['Sửu', '1, 24, 25', '2, 28', '3, 9', '4, 12', '5, 15, 25'],
      ['Dần', '2, 3, 26, 27', '3, 5', '4, 7, 13', '5, 9, 17', '6, 11, 21'],
      ['Mão', '4, 5, 28, 29', '6, 8', '8, 11, 17', '10, 14, 22', '12, 17, 27'],
      ['Thìn', '6, 7, 30', '1, 9, 11', '2, 12, 15, 21', '3, 15, 19, 27', '4, 18, 23'],
      ['Tỵ', '8, 9', '4, 12, 14', '6, 16, 19, 25', '8, 20, 24', '10, 24, 29'],
      ['Ngọ', '10, 11', '7, 15, 17', '10, 20, 23, 29', '1, 13, 25, 29', '2, 16, 30'],
      ['Mùi', '12, 13', '10, 18, 20', '14, 24, 27', '6, 18, 30', '8, 22'],
      ['Thân', '14, 15', '13, 21, 23', '18, 28', '11, 23', '14, 28'],
      ['Dậu', '16, 17', '16, 24, 26', '22', '16, 28', '1, 20'],
      ['Tuất', '18, 19', '19, 27, 29', '26', '21', '7, 26'],
      ['Hợi', '20, 21', '22, 30', '1, 30', '2, 26', '3, 13']
    ], cap: 'Ví dụ Thủy Nhị Cục, sinh ngày 28: Tử Vi ở Mão.' },
    { t: 'p', x: 'Không có bảng thì tính:' },
    { t: 'steps', items: [
      { t: 'Cộng số X nhỏ nhất cho chia hết số Cục', x: 'Chia ra được thương T. Chia hết sẵn thì X bằng 0.' }, { t: 'Từ Dần đếm thuận đến T', x: 'Dần là 1.' }, { t: 'X lẻ thì lùi X cung, X chẵn thì tiến X cung', x: 'Dừng ở đâu là chỗ của Tử Vi.' }
    ] },
    { t: 'example', i: 'calc', title: 'Ngày 19, Thổ Ngũ Cục', x: ['19 + 1 = 20, chia 5 được 4. X = 1.', 'Từ Dần đếm 4 cung: Tỵ.', 'X lẻ, lùi 1: **Tử Vi ở Thìn**.'] },
    { t: 'h', x: 'Bước 2b: 13 chính tinh còn lại', i: 'stars' },
    { t: 'kv', items: [
      ['Chòm Tử Vi, đi thuận', 'Tử Vi, (bỏ 3 cung), Liêm Trinh, (bỏ 2 cung), Thiên Đồng, Vũ Khúc, Thái Dương, (bỏ 1 cung), Thiên Cơ.'],
      ['Thiên Phủ', 'Đối xứng với Tử Vi qua trục Dần Thân. Tử Vi ở Mão thì Phủ ở Sửu. Tử Vi ở Thìn thì Phủ ở Tý. Ở Dần Thân thì hai sao cùng cung.'],
      ['Chòm Thiên Phủ, đi thuận', 'Thiên Phủ, Thái Âm, Tham Lang, Cự Môn, Thiên Tướng, Thiên Lương, Thất Sát, (bỏ 3 cung), Phá Quân.']
    ] },
    { t: 'note', tone: 'key', title: 'Tự kiểm', items: ['Phá Quân phải chiếu Thiên Tướng, Thất Sát phải chiếu Thiên Phủ.', 'Thái Âm, Thái Dương đối xứng qua trục Sửu Mùi.', 'Nhớ ghi miếu, vượng, đắc, hãm cạnh mỗi sao. Phần này rất quan trọng.'] }
  ],
  remember: ['Từ Dần: thuận đến tháng, nghịch ra Mệnh, thuận ra Thân.', 'Cục tra theo Can năm và cung Mệnh.', 'X lẻ lùi, X chẵn tiến.', 'Tử Vi và Thiên Phủ đối xứng qua trục Dần Thân.']
}

export default lesson
