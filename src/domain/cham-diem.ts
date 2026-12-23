/* Chấm điểm một cung theo chính tinh trong tam phương tứ chính */
import { CHINH_SCORE, chinhTinh } from '@/data/stars'
import type { BrightId } from './la-so'

/* star = null: dòng tự nhập điểm */
export interface ScoreRow { star: string | null; bright: BrightId; weight: number; custom: number }

export function rowScore({ star, bright, custom }: ScoreRow) {
  if (!star) return custom
  const table = CHINH_SCORE[chinhTinh(star)!.sg]
  return table[bright] ?? table.B
}

export function palaceScore(rows: ScoreRow[]) {
  const weight = rows.reduce((sum, r) => sum + r.weight, 0)
  const points = rows.reduce((sum, r) => sum + rowScore(r) * r.weight, 0)
  return { weight, points, total: weight ? points / weight : 0 }
}

export const scoreVerdict = (total: number) => (total >= 8 ? 'Rất tốt' : total >= 6.5 ? 'Khá tốt' : total >= 5 ? 'Trung bình' : 'Kém tốt')
