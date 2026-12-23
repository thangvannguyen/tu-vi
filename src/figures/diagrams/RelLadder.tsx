import { REL, RELATION_ORDER } from '@/domain/ngu-hanh'
import { cn } from '@/lib/utils'
import type { FigureOptions } from '@/types/content'
import { RANK_BG, RANK_TEXT } from '../ui/tones'

/** Năm quan hệ ngũ hành xếp từ tốt đến xấu; desc: lời giải thích thay thế, cùng thứ tự */
export function RelLadder({ desc }: FigureOptions['relLadder']) {
  return (
    <ol className="space-y-1.5 text-sm">
      {RELATION_ORDER.map((id, i) => {
        const { name, label, rank, desc: text } = REL[id]
        return (
          <li key={id} className="grid grid-cols-[1.9rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 rounded-lg border bg-card px-3 py-2.5 @xl:grid-cols-[1.9rem_7rem_5rem_minmax(0,1fr)]">
            <span className={cn('grid size-7 place-items-center rounded font-bold text-on-color', RANK_BG[rank])}>{rank}</span>
            <b>{name}</b>
            <span className={cn('text-xs font-bold', RANK_TEXT[rank])}>{label}</span>
            <p className="col-span-2 col-start-2 leading-relaxed text-foreground/80 @xl:col-span-1 @xl:col-start-4">{desc?.[i] ?? text}</p>
          </li>
        )
      })}
    </ol>
  )
}
