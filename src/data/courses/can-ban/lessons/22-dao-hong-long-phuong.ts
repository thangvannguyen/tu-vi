import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'dao-hong-long-phuong',
  title: 'Đào Hồng, Riêu, Long Phượng, Hoa Cái', sub: 'Các sao về nhan sắc, tình cảm và dáng vẻ', i: 'heart', min: 13,
  goals: ['Tra được các sao tình duyên.', 'Phân biệt cái đẹp của Đào với cái duyên của Hồng.', 'Biết khi nào nét lãng mạn thành rắc rối.'],
  blocks: [
    { t: 'lead', x: 'Đào Hoa và Hồng Loan đều chỉ nhan sắc và sự lãng mạn, nhưng người xưa quý Hồng hơn Đào.' },
    { t: 'compare', cols: [{ t: 'Đào Hoa', i: 'star', tone: 'red', items: ['Xinh đẹp, đa tình, ít phúc hậu hơn Hồng', 'Sách ghi hay nói dối dù không có lý do', 'Có nhiều sao đứng đắn thì giữ được hành động, còn trong lòng vẫn đa tình'] }, { t: 'Hồng Loan', i: 'heart', tone: 'jade', items: ['Có thể không đẹp nhưng dễ nhìn, có duyên', 'Đoan chính, nếu không gặp quá nhiều dâm tinh'] }] },
    { t: 'note', tone: 'warn', title: 'Đừng nói oan cho người khác', x: 'Phải xét đủ các sao mới biết một người buông thả hay đứng đắn. Nhìn một sao rồi phán là làm oan người ta.' },
    { t: 'h', x: 'Đào Hoa, Hồng Loan', i: 'heart' },
    { t: 'saoNm', star: 'Đào Hoa' },
    { t: 'h', x: 'Thiên Riêu', i: 'moon' },
    { t: 'saoNm', star: 'Thiên Riêu' },
    { t: 'h', x: 'Long Trì, Phượng Các', i: 'sparkle' },
    { t: 'saoNm', star: 'Long Trì' },
    { t: 'h', x: 'Hoa Cái', i: 'crown' },
    { t: 'saoNm', star: 'Hoa Cái' }
  ],
  remember: ['Đào Hoa đẹp lộ, Hồng Loan có duyên và đức.', 'Gặp sao đứng đắn thì hành động được giữ lại.', 'Không phán dâm hay đoan chính từ một sao.', 'Long Phượng, Hoa Cái thuộc bộ Tứ Linh.']
}

export default lesson
