import { useState } from 'react'
import type { Rank } from '@/domain/ngu-hanh'
import { cn } from '@/lib/utils'
import { Hint, RankResult } from '../ui/display'

const PAIRS = [['Tang Môn', 'Bạch Hổ'], ['Thiên Khốc', 'Thiên Hư'], ['Kình Dương', 'Đà La']]
/* Mỗi sao có bản lưu ("L.") và bản cố định */
const versions = (name: string) => [`L.${name}`, name]

/** Luật "đủ cặp": chỉ đếm khi có mặt cả hai sao của cặp */
function countPairs(chosen: string[]) {
  let total = 0
  const notes: string[] = []
  for (const [a, b] of PAIRS) {
    const [countA, countB] = [a, b].map((name) => versions(name).filter((v) => chosen.includes(v)).length)
    if (countA && countB) {
      total += countA + countB
      notes.push(`${a} – ${b}: đủ cặp → đếm ${countA + countB}`)
    } else if (countA || countB) notes.push(`${countA ? a : b}: thiếu sao cặp → không đếm`)
  }
  return { total, notes }
}
function verdict(total: number): [Rank, string] {
  if (total === 0) return [1, 'Không có cặp sao lưu xấu nào — nếu có “động” thì thường không phiền.']
  if (total <= 4) return [3, 'Có chút phiền muộn, trắc trở nhỏ.']
  if (total <= 8) return [4, 'Khá nhiều phiền toái, nên cẩn trọng, chủ động phòng tránh.']
  return [5, 'Rất nhiều sao xấu hội tụ — lĩnh vực này dễ “te tua” trong năm; càng nên tích phúc, giữ gìn.']
}

/** Đếm sao lưu xấu trong tam phương tứ chính */
export function SaoLuu() {
  const [chosen, setChosen] = useState(['L.Thiên Khốc', 'Thiên Khốc', 'L.Thiên Hư', 'L.Tang Môn'])
  const { total, notes } = countPairs(chosen), [rank, text] = verdict(total)
  const toggle = (star: string) => setChosen(chosen.includes(star) ? chosen.filter((s) => s !== star) : [...chosen, star])

  return (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground"><Hint icon="hand">Bấm chọn những sao đang có mặt trong tam phương tứ chính của cung bạn xem (sao lưu có “L.”).</Hint></div>
      <div className="grid gap-2.5 @lg:grid-cols-3">
        {PAIRS.map((pair) => (
          <div key={pair[0]} className="flex flex-wrap content-start gap-1.5 rounded-lg border bg-muted/40 p-2.5">
            {pair.flatMap(versions).map((star) => (
              <button key={star} type="button" aria-pressed={chosen.includes(star)} onClick={() => toggle(star)}
                className={cn('min-h-10 rounded border border-input px-3 text-sm font-medium transition-colors', star.startsWith('L.') && 'border-dashed', chosen.includes(star) ? 'border-bad bg-bad text-on-color' : 'border-input bg-card hover:bg-muted')}>
                {star}
              </button>
            ))}
          </div>
        ))}
      </div>
      <RankResult rank={rank} value={total} max={12}>
        <b>{text}</b>
        {notes.length > 0 && <ul className="list-disc space-y-0.5 pl-5 text-sm marker:text-primary">{notes.map((n) => <li key={n}>{n}</li>)}</ul>}
      </RankResult>
    </div>
  )
}
