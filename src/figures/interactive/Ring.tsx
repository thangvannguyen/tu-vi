import { useState } from 'react'
import { RINGS } from '@/data/stars'
import { mod12, tamHop } from '@/domain/dia-chi'
import { cn } from '@/lib/utils'
import type { FigureOptions, RingId } from '@/types/content'
import { Board } from '../ui/Board'
import { triangle } from '../ui/board-parts'
import { Segmented } from '../ui/controls'
import { Hint, InfoBox, InfoTitle, SideBySide } from '../ui/display'

const RING_OPTIONS = (['thaiTue', 'truongSinh', 'bacSi'] as const).map((id) => [id, RINGS[id].name] as const)
/* Màu của 4 nhóm tam hợp */
const GROUP_TONE = [
  { cell: 'bg-gold/13', chip: 'border-b-gold', on: 'border-gold bg-gold' },
  { cell: 'bg-jade/12', chip: 'border-b-jade', on: 'border-jade bg-jade' },
  { cell: 'bg-bad/10', chip: 'border-b-bad', on: 'border-bad bg-bad' },
  { cell: 'bg-thuy/11', chip: 'border-b-thuy', on: 'border-thuy bg-thuy' },
]

/** Ba vòng sao trên lá số, xem theo nhóm tam hợp */
export function Ring({ ring: initialRing = 'thaiTue', start: initialStart = 0 }: FigureOptions['ring']) {
  const [ringId, setRingId] = useState<RingId>(initialRing)
  const [start, setStart] = useState(initialStart)
  const [group, setGroup] = useState<number | null>(null)
  const ring = RINGS[ringId]

  return (
    <div className="space-y-4">
      <Segmented options={RING_OPTIONS} value={ringId} onChange={(id) => { setRingId(id); setGroup(null) }} />
      <SideBySide figure={
        <Board
          title={ring.name}
          note={<><p>{ring.basis}</p><p className="text-foreground">Bấm ô để đổi vị trí khởi đầu</p></>}
          lines={group == null ? [] : triangle(tamHop(mod12(start + group)))}
          onSelect={setStart}
          cell={(chi) => {
            const i = mod12(chi - start), g = i % 4
            return {
              className: cn(GROUP_TONE[g].cell, group != null && group !== g && 'opacity-35'),
              body: <><b className="font-semibold">{ring.stars[i]}</b>{ring.meanings && <span className="text-muted-foreground">{ring.meanings[i]}</span>}</>,
            }
          }}
        />
      }>
        <div className="flex flex-wrap gap-1.5">
          {ring.groups.map((g, i) => (
            <button key={g.name} type="button" aria-pressed={group === i} onClick={() => setGroup(group === i ? null : i)}
              className={cn('min-h-10 rounded-lg border border-b-3 px-3 py-1.5 text-left text-sm font-medium', group === i ? cn(GROUP_TONE[i].on, 'text-on-color') : cn(GROUP_TONE[i].chip, 'bg-card hover:bg-muted'))}>
              {g.name}
            </button>
          ))}
        </div>
        <InfoBox>
          {group == null
            ? <Hint>12 sao của vòng nối nhau theo chiều kim đồng hồ. Ba sao cách nhau 4 cung luôn ở thế tam hợp — chọn một nhóm để xem.</Hint>
            : <><InfoTitle>{ring.groups[group].name}</InfoTitle><p>{ring.groups[group].text}</p></>}
        </InfoBox>
      </SideBySide>
    </div>
  )
}
