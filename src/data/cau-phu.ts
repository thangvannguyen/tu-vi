/* Gom câu phú theo sao từ các bảng câu phú của Quyển 3 (bài 55–60), để trang của mỗi sao đọc được luôn */
import type { Block, Lesson } from '@/types/content'
import p55 from './courses/chuyen-sau/lessons/55-phu-tu-phu-vu-tuong'
import p56 from './courses/chuyen-sau/lessons/56-phu-sat-pha-liem-tham'
import p57 from './courses/chuyen-sau/lessons/57-phu-dong-luong-cu-nhat'
import p58 from './courses/chuyen-sau/lessons/58-phu-van-tinh-quy-tinh'
import p59 from './courses/chuyen-sau/lessons/59-phu-dao-hong-khoc-hinh-rieu'
import p60 from './courses/chuyen-sau/lessons/60-phu-sat-tinh-tuan-triet'
import { saoNhac } from './sao-goi-tat'

/** muc: mục sao mà sách xếp câu này vào; cung: sao hoặc vị trí đi cùng */
export interface CauPhu { muc: string; cung: string; phu: string; nghia: string; lesson: string; sao: Set<string> }

const isPhu = (b: Block): b is Extract<Block, { t: 'table' }> => b.t === 'table' && b.head[1] === 'Câu phú'
const read = (l: Lesson) => {
  let muc = ''
  return l.blocks.flatMap((b): CauPhu[] => {
    if (b.t === 'h') muc = b.x
    if (!isPhu(b)) return []
    return b.rows.map((r) => { const [cung, phu, nghia] = r.map(String); return { muc, cung, phu, nghia, lesson: l.id, sao: saoNhac(`${muc}; ${cung}`) } })
  })
}
const CAU_PHU = [p55, p56, p57, p58, p59, p60].flatMap(read)

const words = (s: string) => new Set(s.toLowerCase().match(/\p{L}+/gu))
/** Cùng một câu, chép hơi khác nhau ở hai chỗ */
const same = (a: string, b: string) => { const x = words(a), y = words(b); let n = 0; for (const w of x) if (y.has(w)) n++; return n / Math.max(x.size, y.size) > 0.8 }

/** Câu viết trong mục của sao đứng trước, câu của sao khác có nhắc tới sao này đứng sau. shown: câu đã hiện ở chỗ khác trong trang */
export const cauPhuCua = (star: string, shown: string[] = []) => {
  const all = CAU_PHU.filter((c) => c.sao.has(star) && !shown.some((x) => same(x, c.phu))), own = (c: CauPhu) => saoNhac(c.muc).has(star)
  return [...all.filter(own), ...all.filter((c) => !own(c))]
}
