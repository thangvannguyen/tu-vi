import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'tuan-triet-khong-ma-hinh',
  title: 'Tuần Triệt, Thiên Không, Thiên Mã, Thiên Hình', sub: 'Những sao làm đổi thế cờ', i: 'lock', min: 12,
  goals: ['Tra được các sao chặn, sao mất và sao động.', 'Biết Tuần, Triệt mạnh ở giai đoạn nào.', 'Biết Thiên Mã, Thiên Hình kỵ gì.'],
  blocks: [
    { t: 'lead', x: 'Nhóm này nhỏ về số lượng nhưng thường quyết định cách đọc cả một cung: chặn lại, làm mất đi, hay làm cho chuyển động.' },
    { t: 'table', head: ['Sao', 'Vai trò', 'Mạnh khi'], rows: [['Triệt', 'Khóa cửa cung nó đóng', 'Nửa đầu đời, dưới 3x tuổi'], ['Tuần', 'Làm vơi cung nó đóng', 'Nửa sau đời'], ['Thiên Không', 'Được rồi mất', 'Cả đời, rõ nhất khi vào hạn'], ['Thiên Mã', 'Đi lại, đổi thay, nghị lực', 'Hợp hành với bản mệnh'], ['Thiên Hình', 'Kỷ luật, dao kéo, pháp luật', 'Đắc ở Dần Thân Mão Dậu']] },
    { t: 'note', tone: 'info', title: 'Nhiều sao Không ở cung trống', x: 'Khi một cung không có chính tinh, càng gặp nhiều sao Không càng khác thường. Nhưng hai sao Tuần, Triệt chỉ góp phần **trong thời gian chúng còn hiệu lực**.' },
    { t: 'h', x: 'Tuần, Triệt', i: 'lock' },
    { t: 'saoNm', star: 'Tuần' },
    { t: 'h', x: 'Thiên Không', i: 'door' },
    { t: 'saoNm', star: 'Thiên Không' },
    { t: 'h', x: 'Thiên Mã', i: 'compass' },
    { t: 'saoNm', star: 'Thiên Mã' },
    { t: 'h', x: 'Thiên Hình', i: 'kim' },
    { t: 'saoNm', star: 'Thiên Hình' }
  ],
  remember: ['Triệt mạnh lúc trẻ, Tuần mạnh lúc già.', 'Tuần Triệt giảm chứ không đảo.', 'Thiên Mã, Thiên Hình, Thiên Tướng rất kỵ Triệt.', 'Bốn sao Không: Tuần, Triệt, Thiên Không, Địa Không.']
}

export default lesson
