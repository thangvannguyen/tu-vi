/* Danh mục khóa học */
import type { Course } from '@/types/content'

export const COURSES: Course[] = [
  {
    id: 'tvnkc', status: 'open', level: 'Nhập môn', short: 'Tử Vi cho người không chuyên', icon: 'compass', hours: 8,
    title: 'Tử Vi cho người không chuyên',
    sub: 'Giải pháp cải số toàn diện',
    desc: 'Hiểu vận mệnh, biết tự đọc lá số ở mức cơ bản và biết cách cải thiện cuộc đời đúng đắn, không mê tín.',
    long: 'Khóa nhập môn dành cho người chưa biết gì về Tử Vi. Bạn sẽ hiểu vận mệnh từ góc nhìn nhân quả, biết lá số gồm những gì, cách chấm điểm từng cung, từng đại vận theo một phương pháp đơn giản — và quan trọng nhất là biết cách “cải số” đúng đắn, tránh bị lừa.',
    audience: 'Người mới bắt đầu',
    forWho: ['Người tò mò muốn hiểu Tử Vi một cách khoa học, không mê tín.', 'Người muốn tự xem lá số của mình và người thân ở mức cơ bản.', 'Người đang gặp giai đoạn khó khăn, muốn biết nên làm gì để cải thiện.'],
    outcomes: [
      'Hiểu vận mệnh từ đâu mà có và vì sao có thể thay đổi được.',
      'Biết các dữ kiện cần để lập lá số và những trường hợp khó.',
      'Đọc được cấu trúc lá số: 12 cung, chính tinh, phụ tinh, độ sáng.',
      'Nắm âm dương, ngũ hành, can chi và quan hệ sinh – khắc.',
      'Chấm điểm một cung và từng đại vận theo phương pháp đơn giản.',
      'Biết cách cải số toàn diện và nhận diện các “giải pháp” lừa đảo.'
    ],
    source: {
      book: 'Tử Vi cho người không chuyên – Giải pháp cải số toàn diện',
      author: 'Dương Tố Dung (Saigon Trẻ)',
      year: 2024,
      note: 'Bài học đi hết nội dung sách, viết lại bằng lời mới, kèm sơ đồ và công cụ minh họa.'
    }
  },
  {
    id: 'cntv-q1', status: 'open', level: 'Cơ bản', short: 'Cẩm nang tự học – Quyển 1', icon: 'course', hours: 9,
    title: 'Cẩm nang tự học xem Tử Vi – Quyển 1',
    sub: 'Nền tảng bài bản',
    desc: 'Đủ chính tinh và phụ tinh, các cách cục, 14 bước luận giải và năm lá số thật.',
    long: 'Khóa cơ bản cho người đã biết lá số là gì và muốn tự đọc cho có bài bản. Bạn đi qua 14 chính tinh và các phụ tinh, nhận ra cách cục và mẫu người hay gặp, học 14 bước luận giải, rồi xem cách luận năm lá số thật có đối chiếu với đời thật.',
    audience: 'Người đã học khóa nhập môn',
    forWho: ['Người đã học xong khóa Tử Vi cho người không chuyên.', 'Người đã đọc rải rác về sao mà chưa biết ghép lại.', 'Người muốn tự luận lá số của mình theo một trình tự rõ ràng.'],
    outcomes: [
      'Nói được nét chính của 14 chính tinh khi sáng và khi tối.',
      'Đọc phụ tinh theo cặp, theo nhóm thay vì học từng sao.',
      'Nhận ra các cách cục nền và những mẫu người thường gặp.',
      'Đi hết 14 bước luận giải, từ kiểm tra giờ sinh đến lời khuyên.',
      'Chấm đại hạn, xem tiểu hạn và sao lưu của một năm.',
      'Biết nên làm gì khi một cung trên lá số xấu.'
    ],
    source: {
      book: 'Cẩm nang tự học xem Tử Vi – Quyển 1',
      author: 'Dương Tố Dung (Saigon Trẻ)',
      year: 2020,
      note: 'Bài học đi hết nội dung sách, viết lại bằng lời mới. Năm lá số thật ở Phần V đã bỏ tên và ngày giờ sinh.'
    }
  },
  {
    id: 'cntv-q2', status: 'open', level: 'Nâng cao', short: 'Cẩm nang tự học – Quyển 2', icon: 'crown', hours: 19,
    title: 'Cẩm nang tự học xem Tử Vi – Quyển 2',
    sub: 'Luận giải chuyên sâu',
    desc: 'Tự an sao, chấm điểm đủ trung tinh, đọc sao ở từng cung, cách cục, câu phú và vận hạn.',
    long: 'Khóa nâng cao dạy cách ghép: ghép cung với cung, sao với sao, vận với Mệnh. Bạn tự an được một lá số bằng tay, chấm điểm một cung có đủ trung tinh, đọc cách cục và câu phú mà không bị dắt đi, rồi luận trọn một lá số theo 8 bước.',
    audience: 'Người đã học Quyển 1',
    forWho: ['Người đã nắm tính chất 14 chính tinh và các phụ tinh chính.', 'Người muốn hiểu từng sao đến từ đâu, không chỉ dùng phần mềm.', 'Người hay xem giúp bạn bè và muốn nói cho đúng, cho có ích.'],
    outcomes: [
      'Tự an sao từ ngày giờ sinh và phát hiện lá số an sai.',
      'Chấm một cung với đủ chính tinh, trung tinh và trọng số.',
      'Đọc sao ở từng cung thành một câu chuyện liền mạch.',
      'Tra đủ nghĩa của mọi sao ở 11 cung và khi vào hạn.',
      'Nhận ra cách đẹp, cách khó và sao hóa giải.',
      'Xem một năm qua Can Chi, tiểu hạn và sao lưu.',
      'Luận trọn một lá số theo 8 bước, kết bằng lời khuyên làm được.'
    ],
    source: {
      book: 'Cẩm nang tự học xem Tử Vi – Quyển 2',
      author: 'Dương Tố Dung (Saigon Trẻ)',
      year: 2021,
      note: 'Bài học đi hết nội dung sách, viết lại bằng lời mới. Hai lá số có thật ở Phần X đã bỏ tên và ngày sinh.'
    }
  }
]
