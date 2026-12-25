/* Độ sáng của một chính tinh ở 12 cung: lá số tô màu bên trái, thang điểm bên phải; chọn bên này thì bên kia sáng theo */
import { useState } from 'react'
import { CHINH_SCORE, brightAt, type ChinhTinh } from '@/data/stars'
import { CHI } from '@/domain/dia-chi'
import { BRIGHT, BRIGHT_ORDER, type BrightId } from '@/domain/la-so'
import { Board } from '@/figures/ui/Board'
import { BrightBadge } from '@/figures/ui/display'
import { BRIGHT_BG, BRIGHT_SOFT } from '@/figures/ui/tones'
import { cn } from '@/lib/utils'
import { shortName } from './star-kin'

export function StarBright({ star }: { star: ChinhTinh }) {
  const [level, setLevel] = useState<BrightId | null>(null), [chi, setChi] = useState<number | null>(null)
  const score = CHINH_SCORE[star.sg]
  const pick = (l: BrightId) => { setChi(null); setLevel(level === l ? null : l) }
  return (
    <div className="grid items-center gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,31rem)_minmax(0,1fr)]">
      <div className="@container">
        <Board
          title={chi == null ? shortName(star) : CHI[chi]}
          note={chi == null ? 'Chạm một cung để xem' : <>{shortName(star)} {BRIGHT[brightAt(star, chi)].name}<br />{score[brightAt(star, chi)] ?? '–'} điểm</>}
          selected={chi}
          onSelect={(c) => { const same = c === chi; setChi(same ? null : c); setLevel(same ? null : brightAt(star, c)) }}
          cell={(c) => {
            const l = brightAt(star, c)
            return { className: cn(BRIGHT_SOFT[l], level && level !== l && 'opacity-30'), body: <><BrightBadge level={l} className="@md:size-7 @md:text-base" /><span className="text-muted-foreground">{BRIGHT[l].name}</span></> }
          }}
        />
      </div>
      <ul>
        {BRIGHT_ORDER.map((l) => {
          const at = star.b[l], point = score[l]
          return (
            <li key={l} className="border-b first:border-t">
              <button type="button" disabled={!at.length} aria-pressed={level === l} onClick={() => pick(l)}
                className={cn('grid w-full grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-x-3.5 px-2 py-3 text-left transition-colors', at.length ? 'hover:bg-sun-soft' : 'opacity-55', level === l && 'bg-sun-soft')}>
                <BrightBadge level={l} className="size-7 text-base" />
                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-2"><b>{BRIGHT[l].name}</b><span className="text-sm text-muted-foreground">{at.length ? at.map((c) => CHI[c]).join(', ') : l === 'H' ? 'Sao này không hãm ở cung nào' : 'Không có cung nào'}</span></span>
                  <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-muted"><span className={cn('block h-full rounded-full', BRIGHT_BG[l])} style={{ width: `${(point ?? 0) * 10}%` }} /></span>
                </span>
                <span className="w-14 text-right"><span className="font-heading text-3xl leading-none font-bold">{point ?? '–'}</span>{point != null && <span className="text-xs text-muted-foreground"> điểm</span>}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
