import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'vong-trang-sinh-day-du',
  title: 'Vòng Tràng Sinh: tra đầy đủ', sub: 'Mười hai chặng từ nảy mầm đến ươm lại', i: 'seed', min: 16,
  goals: ['Tra được các sao trong vòng Tràng Sinh.', 'Biết bốn nhóm tam hợp của vòng này.'],
  blocks: [
    { t: 'lead', x: 'Vòng này kể một chu kỳ: Tràng Sinh, Mộc Dục, Quan Đới, Lâm Quan, Đế Vượng, Suy, Bệnh, Tử, Mộ, Tuyệt, Thai, Dưỡng.' },
    { t: 'fig', d: 'ring', o: { ring: 'truongSinh' }, title: 'Vòng Tràng Sinh' },
    { t: 'table', head: ['Tam hợp ở Mệnh', 'Cách sống'], rows: [['Tràng Sinh, Đế Vượng, Mộ', 'Đàng hoàng, ngay thẳng, chết được yên mồ mả'], ['Mộc Dục, Suy, Tuyệt', 'Ham sống vội, chạy theo cái trước mắt, đời trôi qua không để lại gì'], ['Quan Đới, Bệnh, Thai', 'Lên cao rồi xuống, trải đủ cảnh thịnh suy'], ['Lâm Quan, Tử, Dưỡng', 'Có lúc lên xuống vẫn giữ phong cách, uy tín']] },
    { t: 'note', tone: 'info', title: 'Sao Bệnh', x: 'Bệnh và Bệnh Phù được sách luận chung, xem ở [bài #](#/hoc/cntv-q1/vong-bac-si-day-du).' },
    { t: 'h', x: 'Tràng Sinh', i: 'seed' },
    { t: 'saoNm', star: 'Tràng Sinh' },
    { t: 'h', x: 'Mộc Dục', i: 'thuy' },
    { t: 'saoNm', star: 'Mộc Dục' },
    { t: 'h', x: 'Quan Đới', i: 'crown' },
    { t: 'saoNm', star: 'Quan Đới' },
    { t: 'h', x: 'Lâm Quan', i: 'c_quan' },
    { t: 'saoNm', star: 'Lâm Quan' },
    { t: 'h', x: 'Đế Vượng', i: 'sun' },
    { t: 'saoNm', star: 'Đế Vượng' },
    { t: 'h', x: 'Suy', i: 'hourglass' },
    { t: 'saoNm', star: 'Suy' },
    { t: 'h', x: 'Tử', i: 'moon' },
    { t: 'saoNm', star: 'Tử' },
    { t: 'h', x: 'Mộ', i: 'c_dien' },
    { t: 'saoNm', star: 'Mộ' },
    { t: 'h', x: 'Tuyệt', i: 'ban' },
    { t: 'saoNm', star: 'Tuyệt' },
    { t: 'h', x: 'Thai', i: 'seed' },
    { t: 'saoNm', star: 'Thai' },
    { t: 'h', x: 'Dưỡng', i: 'heart' },
    { t: 'saoNm', star: 'Dưỡng' }
  ],
  remember: ['An theo Cục.', 'Thịnh ở Tràng Sinh, Lâm Quan, Đế Vượng.', 'Suy ở Bệnh, Tử, Tuyệt.', 'Chỉ là phụ tinh nhỏ, đừng sợ tên gọi.']
}

export default lesson
