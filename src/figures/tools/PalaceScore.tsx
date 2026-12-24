import { useState } from 'react'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { CHINH } from '@/data/stars'
import { palaceScore, rowScore, scoreVerdict, type ScoreRow } from '@/domain/cham-diem'
import { BRIGHT, BRIGHT_ORDER } from '@/domain/la-so'
import { NumberInput, Select } from '../ui/controls'
import { round2 } from '../ui/geometry'

const CUSTOM = 'khac'
const STAR_OPTIONS = [...CHINH.map((s) => [s.id, s.name] as const), [CUSTOM, 'Khác (tự nhập)'] as const]
const BRIGHT_OPTIONS = BRIGHT_ORDER.map((k) => [k, BRIGHT[k].name] as const)
const WEIGHT_OPTIONS = [[1, 'Chính cung (100%)'], [0.8, 'Xung chiếu (80%)'], [0.6, 'Tam hợp (60%)']] as const

type Row = ScoreRow & { key: number }
let nextKey = 0
const newRow = (star: string, bright: ScoreRow['bright'], weight: number): Row => ({ key: nextKey++, star, bright, weight, custom: 5 })
/* Ví dụ trong sách */
const example = () => [newRow('thien-phu', 'D', 1), newRow('tu-vi', 'M', 0.8), newRow('that-sat', 'V', 0.8), newRow('thien-tuong', 'H', 0.6)]

const GRID = 'grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] items-center gap-2 @xl:grid-cols-[1.4fr_1fr_1.3fr_4.75rem_2.5rem]'

/** Chấm điểm một cung theo chính tinh trong tam phương tứ chính */
export function PalaceScore() {
  const [rows, setRows] = useState<Row[]>(example)
  const update = (key: number, patch: Partial<ScoreRow>) => setRows((all) => all.map((r) => (r.key === key ? { ...r, ...patch } : r)))
  const { weight, points, total } = palaceScore(rows)

  return (
    <div className="space-y-2">
      <div className={`${GRID} hidden! px-0.5 text-sm font-semibold text-muted-foreground @xl:grid!`}><span>Sao</span><span>Độ sáng</span><span>Vị trí</span><span>Điểm</span><span /></div>
      {rows.map((r) => (
        <div key={r.key} className={`${GRID} rounded-lg border bg-muted/40 p-2 @xl:border-0 @xl:bg-transparent @xl:p-0`}>
          <Select label="Sao" options={STAR_OPTIONS} value={r.star ?? CUSTOM} onChange={(v) => update(r.key, { star: v === CUSTOM ? null : v })} />
          <Select label="Độ sáng" options={BRIGHT_OPTIONS} value={r.bright} disabled={!r.star} onChange={(bright) => update(r.key, { bright })} />
          <Select label="Vị trí" options={WEIGHT_OPTIONS} value={r.weight} onChange={(w) => update(r.key, { weight: w })} />
          <div className="flex gap-2 @xl:contents">
            <NumberInput label="Điểm" min={0} max={10} step={0.5} value={rowScore(r)} disabled={!!r.star} onChange={(custom) => update(r.key, { custom })} className="text-center font-semibold disabled:bg-muted disabled:opacity-100" />
            <Button variant="outline" size="icon" aria-label="Xóa dòng" title="Xóa dòng" onClick={() => setRows(rows.filter((x) => x !== r))}><Icon name="close" /></Button>
          </div>
        </div>
      ))}
      <div className="flex flex-wrap gap-2 pt-2">
        <Button variant="outline" size="sm" onClick={() => setRows([...rows, newRow('thai-duong', 'V', 0.6)])}><Icon name="star" /> Thêm sao</Button>
        <Button variant="outline" size="sm" onClick={() => setRows(example())}><Icon name="refresh" /> Ví dụ mẫu</Button>
        <Button variant="outline" size="sm" onClick={() => setRows([])}><Icon name="close" /> Xóa hết</Button>
      </div>
      {rows.length > 0 && (
        <div className="flex items-center gap-5 rounded-lg border bg-card p-4" aria-live="polite">
          <p className="font-heading text-5xl font-bold text-primary @md:text-5xl">{round2(total).toFixed(2)}<small className="text-sm text-muted-foreground">/10</small></p>
          <div className="min-w-0 flex-1 space-y-1.5">
            <b className="text-lg">{scoreVerdict(total)}</b>
            <p className="font-mono text-xs leading-relaxed [overflow-wrap:anywhere] text-foreground/80">({rows.map((r) => `${rowScore(r)}×${r.weight}`).join(' + ')}) ÷ ({rows.map((r) => r.weight).join(' + ')}) = {round2(points)} ÷ {round2(weight)}</p>
            <div className="h-3 overflow-hidden rounded-sm border bg-muted"><div className="h-full bg-linear-90 from-bad via-tho to-jade transition-[width]" style={{ width: `${total * 10}%` }} /></div>
          </div>
        </div>
      )}
    </div>
  )
}
