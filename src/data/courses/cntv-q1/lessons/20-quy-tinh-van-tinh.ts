import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'quy-tinh-van-tinh',
  title: 'Quý tinh và văn tinh: tra đầy đủ', sub: 'Tả Hữu, Khôi Việt, Xương Khúc và các sao danh', i: 'cap', min: 14,
  goals: ['Tra được các cặp trợ lực và các sao học hành.', 'Phân biệt sao làm việc giỏi với sao học giỏi.', 'Biết các sao danh nhỏ góp phần ra sao.'],
  blocks: [
    { t: 'lead', x: 'Nhóm này trả lời câu hỏi: người ấy có **tài, học, danh** và có người nâng đỡ không?' },
    { t: 'note', tone: 'tip', title: 'Nhớ theo cặp', x: 'Tả Hữu, Khôi Việt, Xương Khúc, Thai Tọa, Thai Cáo đều phải đủ đôi trong 4 cung mới phát huy trọn.' },
    { t: 'h', x: 'Tả Phù, Hữu Bật', i: 'users' },
    { t: 'saoNm', star: 'Tả Phù' },
    { t: 'h', x: 'Thiên Khôi, Thiên Việt', i: 'trophy' },
    { t: 'saoNm', star: 'Thiên Khôi' },
    { t: 'h', x: 'Văn Xương, Văn Khúc', i: 'pen' },
    { t: 'saoNm', star: 'Văn Xương' },
    { t: 'h', x: 'Lưu Niên Văn Tinh', i: 'lesson' },
    { t: 'saoNm', star: 'Lưu Niên Văn Tinh' },
    { t: 'h', x: 'Quốc Ấn', i: 'crown' },
    { t: 'saoNm', star: 'Quốc Ấn' },
    { t: 'h', x: 'Phong Cáo, Thai Phụ', i: 'check' },
    { t: 'saoNm', star: 'Phong Cáo' },
    { t: 'h', x: 'Tam Thai, Bát Tọa', i: 'layers' },
    { t: 'saoNm', star: 'Bát Tọa' },
    { t: 'h', x: 'Đường Phù', i: 'scale' },
    { t: 'saoNm', star: 'Đường Phù' }
  ],
  remember: ['Khôi Việt là làm được việc, Xương Khúc là chữ nghĩa.', 'Tả Hữu tiếp sức cho cả tốt lẫn xấu.', 'Khôi Việt hội vào Tài: rất giỏi kiếm tiền.', 'Các sao danh nhỏ chỉ góp thêm.']
}

export default lesson
