import { useState, type ReactNode } from 'react'
import { Icon } from '@/components/icons'
import { HANH, HANH_ORDER, REL, relation, type HanhId, type RelationId } from '@/domain/ngu-hanh'
import { cn } from '@/lib/utils'
import type { FigureOptions } from '@/types/content'
import { HanhText, RankResult } from '../ui/display'

function HanhPicker({ label, value, onChange }: { label: string; value: HanhId; onChange: (h: HanhId) => void }) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-muted-foreground">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {HANH_ORDER.map((h) => (
          <button key={h} type="button" aria-pressed={h === value} onClick={() => onChange(h)} style={{ '--c': HANH[h].color } as React.CSSProperties}
            className={cn('flex min-w-14 flex-col items-center gap-0.5 rounded-lg border px-2 py-2 text-sm font-semibold transition-colors', h === value ? 'border-(--c) bg-(--c) text-on-color' : 'bg-card text-(--c) hover:border-(--c)')}>
            <Icon name={h} className="size-6" /><span className={cn(h !== value && 'text-foreground/80')}>{HANH[h].name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function explain(rel: RelationId, a: ReactNode, b: ReactNode) {
  switch (rel) {
    case 'hoa': return <>{a} gặp {b}: cùng hành.</>
    case 'sinhnhap': return <>{b} sinh {a}: ta được nuôi dưỡng.</>
    case 'sinhxuat': return <>{a} sinh {b}: ta phải hao sức nuôi cái khác.</>
    case 'khacxuat': return <>{a} khắc {b}: ta phải “đánh” cái khác.</>
    case 'khacnhap': return <>{b} khắc {a}: ta bị chèn ép.</>
  }
}

/** Quan hệ sinh khắc giữa hai hành */
export function Relation({ a: initialA = 'kim', b: initialB = 'thuy', labelA = 'Hành của ta (bản mệnh)', labelB = 'Hành gặp phải (cung, năm, cục…)' }: FigureOptions['relation']) {
  const [a, setA] = useState<HanhId>(initialA)
  const [b, setB] = useState<HanhId>(initialB)
  const id = relation(a, b), rel = REL[id]
  return (
    <div className="space-y-4">
      <div className="grid gap-4 @lg:grid-cols-2">
        <HanhPicker label={labelA} value={a} onChange={setA} />
        <HanhPicker label={labelB} value={b} onChange={setB} />
      </div>
      <RankResult rank={rel.rank} value={rel.rank} max={5}>
        <b className="text-base">{rel.name} — {rel.label}</b>
        <p>{explain(id, <HanhText h={a} />, <HanhText h={b} />)} {rel.desc}</p>
      </RankResult>
    </div>
  )
}
