/* Màu và dấu cho nghĩa tốt, vừa, xấu của sao ở một cung */
import type { IconName } from '@/components/icons'
import type { SaoRow, SaoTone } from '@/data/sao-o-cung'

export const MAP_TONE: Record<SaoTone, { label: string; sign: string; icon: IconName; text: string; soft: string; solid: string }> = {
  '+': { label: 'Tốt', sign: '+', icon: 'check', text: 'text-jade', soft: 'bg-jade-soft text-jade', solid: 'bg-jade text-on-color' },
  '~': { label: 'Vừa', sign: '~', icon: 'scale', text: 'text-gold', soft: 'bg-sun-soft text-gold', solid: 'bg-tho text-on-color' },
  '-': { label: 'Xấu', sign: '−', icon: 'close', text: 'text-bad', soft: 'bg-bad-soft text-bad', solid: 'bg-bad text-on-color' },
}

/** Màu nền của mỗi Chi: ưu tiên dòng chỉ nói vị trí, sau đó tới dòng nói sao đi cùng */
export function baseTones(rows: Pick<SaoRow, 'tone' | 'chi' | 'base'>[]) {
  const tones: (SaoTone | undefined)[] = Array(12).fill(undefined)
  for (const level of [1, 2]) for (const r of rows) if (r.base === level) for (const c of r.chi) tones[c] ??= r.tone
  return tones
}
