/* Lớp màu dùng chung. Tailwind cần thấy tên lớp đầy đủ nên không ghép chuỗi */
import type { BrightId } from '@/domain/la-so'
import type { Rank } from '@/domain/ngu-hanh'

/* Mức 1 (tốt nhất) → 5 (xấu nhất) */
export const RANK_BG: Record<Rank, string> = { 1: 'bg-jade', 2: 'bg-vuong', 3: 'bg-tho', 4: 'bg-warn', 5: 'bg-bad' }
export const RANK_TEXT: Record<Rank, string> = { 1: 'text-jade', 2: 'text-vuong', 3: 'text-tho', 4: 'text-warn', 5: 'text-bad' }

export const BRIGHT_BG: Record<BrightId, string> = { M: 'bg-mieu', V: 'bg-vuong', D: 'bg-dac', B: 'bg-binh', H: 'bg-ham' }
export const BRIGHT_SOFT: Record<BrightId, string> = { M: 'bg-mieu/15', V: 'bg-vuong/12', D: 'bg-dac/12', B: '', H: 'bg-ham/11' }

/** Màu cho điểm thang 10 */
export const scoreBg = (score: number) => (score >= 7 ? 'bg-jade' : score >= 5 ? 'bg-tho' : 'bg-bad')
