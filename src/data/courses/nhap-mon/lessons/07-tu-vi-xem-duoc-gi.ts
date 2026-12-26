import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tu-vi-xem-duoc-gi',
  title: 'Tử Vi xem được gì? Chính xác đến đâu?', sub: 'Thiên định – Nhân định và bài toán 518.400 lá số', i: 'target', min: 8,
  goals: ['Biết 12 mặt đời sống mà lá số phản ánh.', 'Hiểu Tử Vi chỉ cho thấy **phần trời định**; kết quả thực tế còn do **phần người định**.', 'Biết những yếu tố quyết định độ chính xác khi xem.'],
  blocks: [
    { t: 'lead', x: 'Nhìn vào lá số, người hiểu Tử Vi đọc được tính cách, tướng mạo và mức tốt xấu của từng mặt đời sống, cùng các giai đoạn thuận – nghịch của cả cuộc đời.' },
    { t: 'fig', d: 'cungGrid', title: '12 cung — 12 mặt đời sống' },
    { t: 'p', x: 'Ngoài 12 cung, lá số còn chia cuộc đời thành các **đại vận 10 năm**, rồi đến từng năm, tháng, ngày.' },
    { t: 'h', x: 'Cốt lõi: âm dương ngũ hành của vũ trụ tác động lên con người', i: 'yinyang' },
    { t: 'p', x: 'Tử Vi xem con người như một **tiểu vũ trụ** chịu ảnh hưởng của **đại vũ trụ** qua âm dương ngũ hành. Tính chất ấy được thể hiện qua hơn 100 sao nằm trong 12 cung, tác động qua lại để cho ra kết quả tốt xấu.' },
    { t: 'fig', d: 'split', title: 'Thiên định và Nhân định' },
    { t: 'p', x: 'Lá số cho thấy **phần [[Thiên định]]** — bối cảnh trời dành cho ta, ta không chọn được thời khắc chào đời. Còn chuyện thực sự xảy ra là **phần [[Nhân định]]** của ta (lựa chọn, hành vi, tâm thái, phúc – tội đời này) diễn ra *trong* bối cảnh ấy.' },
    { t: 'example', i: 'calendar', title: 'Cha mẹ chọn giờ sinh cho con thì sao?', x: ['Chọn thì chọn, nhưng sinh có đúng giờ ấy không, và lá số ra đẹp hay không vẫn còn tùy. Trên các diễn đàn có nhiều lá số “giờ chọn” không đẹp, có khi còn xấu. Theo tác giả, thời khắc chào đời do Nhân Quả tự vận hành: ai có quả đẹp sẽ ra đời đúng lúc có lá số đẹp. Phần [xem cho trẻ nhỏ](#/hoc/nhap-mon/xem-cho-tre-nho) nói kỹ hơn.'] },
    { t: 'h', x: 'Tử Vi KHÔNG cho biết điều gì?', i: 'ban' },
    { t: 'ul', items: ['**Con số cụ thể**: lá số cho thấy một người giàu, nhưng không nói được người đó có bao nhiêu tiền.', '**Lựa chọn quá chi tiết**: ví dụ nên vào công ty A hay công ty B cùng ngành.', '**Cách người đó sẽ sống** trong đời này: tích phúc hay tạo nghiệp, sửa tính hay không.'] },
    { t: 'h', x: 'Độ chính xác phụ thuộc vào đâu?', i: 'scale' },
    { t: 'steps', items: [
      { t: 'Trình độ người luận', x: 'Hiểu biết, kinh nghiệm sống, sự thấu hiểu đạo lý. Người giỏi có thể đúng **trên 90%**.' },
      { t: 'Cách sống của đương số', x: 'Sống bình thường thì thực tế khá giống lá số. Sống **quá thiện** hay **quá ác** sẽ làm tổng Nhân Quả đổi đi, thực tế sẽ lệch khỏi lá số.' },
      { t: 'Lựa chọn của đương số', x: 'Cùng một vận xấu: người buông bớt tham cầu thì ít thành tựu vật chất nhưng thân khỏe tâm an; người cố “chịu đấm ăn xôi” có thể được vật chất nhưng trả giá bằng sức khỏe.' },
      { t: 'Đúng lá số', x: 'Phải đúng canh giờ sinh và không thuộc các trường hợp khó ([bài #](#/hoc/nhap-mon/dieu-kien-va-truong-hop-kho)).' }
    ] },
    { t: 'h', x: 'Nửa triệu lá số cho 8 tỷ người', i: 'users' },
    { t: 'fig', d: 'count518', title: 'Có bao nhiêu lá số Tử Vi?' },
    { t: 'p', x: 'Như vậy trung bình khoảng 16.000 người có chung một lá số. Họ có chung **mức độ tốt xấu** của từng cung và cùng gặp thuận – nghịch vào những thời điểm giống nhau. Nhưng đó là **mức độ**, không phải con số: cùng là “giàu” mà quy ra tiền thì mỗi vùng, mỗi nước, mỗi nền văn hóa một khác. Kết quả cụ thể cũng khác nhau, vì:' },
    { t: 'table', head: ['Tử Vi cho biết', 'Tử Vi không cho biết'], rows: [
      ['Phần Thiên định: quả dự kiến sẽ trổ trong đời này', 'Phần Nhân định: lựa chọn, hành động, nỗ lực của từng người'],
      ['Thời vận 10 năm, 1 năm, 1 tháng… thuận hay nghịch', 'Nghiệp duyên cụ thể của từng linh hồn'],
      ['Mức độ (định tính) tốt xấu của 12 cung', 'Môi trường sống: quốc gia, văn hóa, gia đình…']
    ] },
    { t: 'note', tone: 'heart', title: 'Điều đáng mừng', x: 'Vũ trụ luôn để con người **tự quyết định** cách mình sống trong bối cảnh đã định — và luật Nhân Quả sẽ ghi nhận.' }
  ],
  remember: ['Lá số phản ánh 12 mặt đời sống và các giai đoạn vận.', 'Lá số = phần Thiên định; kết quả thực tế = Nhân định diễn ra trong Thiên định.', 'Tử Vi không định lượng được và không chọn giúp những việc quá chi tiết.', '12 × 30 × 12 × 60 × 2 = 518.400 lá số; người cùng lá số vẫn sống khác nhau.']
}

export default lesson
