import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tam-buoc-luan',
  title: 'Tám bước luận một lá số', sub: 'Quy trình đầy đủ gói trong một trang', i: 'steps', min: 12,
  goals: ['Đi đúng thứ tự mà không bỏ sót.', 'Biết bước nào nặng, bước nào lướt.', 'Có bảng kiểm để mang theo.'],
  blocks: [
    { t: 'lead', x: 'Quyển Căn Bản chia 14 bước nhỏ. Quyển Chuyên Sâu gom lại thành 8 bước. Nội dung như nhau, cách này gọn hơn khi đã quen.' },
    { t: 'steps', items: [
      { t: 'Âm dương, Cục và Mệnh', x: 'Thuận hay nghịch lý. Cục sinh, hòa hay khắc Mệnh. Lướt nhanh.' },
      { t: 'Vị trí cung Mệnh', x: 'Sinh, Vượng, Bại, Tuyệt địa. Tứ Sinh, Tứ Chính hay Tứ Mộ.' },
      { t: 'Ba vòng sao', x: 'Thái Tuế cho thái độ, Lộc Tồn cho cách hưởng, Tràng Sinh cho nhịp.' },
      { t: 'Mệnh và Thân', x: 'Chính tinh, cách cục, trung tinh, nhị hợp cho hay nhận. **Bước nặng nhất.**' },
      { t: 'Các cung còn lại', x: 'Phúc, Tài, Quan, Di, Điền, Ách trước; Nô, Phối, Tử, Phụ, Bào sau.' },
      { t: 'Đại hạn', x: 'Thiên thời, Địa lợi, Nhân hòa. So nhóm sao với Mệnh.' },
      { t: 'Một năm', x: 'Can Chi, lưu niên đại hạn, tiểu hạn, sao lưu.' },
      { t: 'Lời khuyên', x: 'Điều gì nên phát huy, điều gì nên giữ, việc gì làm được ngay.' }
    ] },
    { t: 'h', x: 'Nên dành thời gian vào đâu?', i: 'hourglass' },
    { t: 'fig', d: 'bars', o: { rows: [['Bước 1 đến 3', 10, 'blue', '10%'], ['Bước 4: Mệnh, Thân', 30, 'gold', '30%'], ['Bước 5: các cung', 25, 'jade', '25%'], ['Bước 6: đại hạn', 15, 'jade', '15%'], ['Bước 7: một năm', 5, 'blue', '5%'], ['Bước 8: lời khuyên', 15, 'gold', '15%']], max: 30 }, title: 'Gợi ý chia thời gian', cap: 'Tỷ lệ do người biên soạn đề xuất để tập, không phải số trong sách.' },
    { t: 'h', x: 'Bảng kiểm trước khi kết luận', i: 'check' },
    { t: 'ul', items: ['Đã đối chiếu quá khứ, khớp trên 6 phần 10 chưa?', 'Đã nhìn đủ bốn cung cho mỗi cung chưa?', 'Đã tính Tuần Triệt trước khi nói sao sáng chưa?', 'Các cặp sao đã đủ đôi chưa?', 'Với mỗi điều khó, đã tìm sao giải chưa?', 'Lời khuyên có làm được trong tháng này không?'] },
    { t: 'h', x: 'Năm lỗi hay gặp', i: 'alert' },
    { t: 'table', head: ['Lỗi', 'Sửa'], rows: [
      ['Đọc từng sao nhỏ rồi cộng lại', 'Bắt đầu từ chính tinh và cách cục'],
      ['Thấy sát tinh là kêu xấu', 'Xem đắc hay hãm, có hợp nhóm sao không'],
      ['Xem năm mà quên đại hạn', 'Luôn đặt năm vào trong mười năm'],
      ['Nói chung chung ai nghe cũng đúng', 'Mỗi nhận xét gắn với một cung, một bộ sao'],
      ['Kết thúc bằng điều xấu', 'Kết bằng việc nên làm']
    ] },
    { t: 'note', tone: 'heart', title: 'Lời nói của người xem', x: 'Người tìm đến thường đang yếu lòng. Một câu vô ý có thể đi theo họ nhiều năm. Nếu chưa biết nói sao cho đúng, hãy nói: “Chỗ này tôi chưa chắc”.' }
  ],
  remember: ['Tám bước: nền, vị trí, vòng sao, Mệnh Thân, các cung, đại hạn, năm, lời khuyên.', 'Nặng nhất là Mệnh Thân.', 'Kiểm cặp sao và Tuần Triệt.', 'Kết bằng việc làm được.']
}

export default lesson
