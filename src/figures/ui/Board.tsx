/* Lá số 4×4: 12 ô cung quanh viền, ô giữa để ghi chú, có thể nối các ô bằng đường */
import type { ReactNode } from 'react'
import { CHI, CHI_HANH, CHI_POS } from '@/domain/dia-chi'
import { cungAt } from '@/domain/la-so'
import { cn } from '@/lib/utils'
import type { BoardCell, BoardLine } from './board-parts'
import { HanhDot } from './display'

/* Đầu đường nối nằm ở mép trong của ô */
const inner = (n: number) => Math.min(3, Math.max(1, n + 0.5))
const anchor = (chi: number) => CHI_POS[chi].map(inner)

interface Props {
  title: ReactNode
  note: ReactNode
  cell?: (chi: number) => BoardCell
  /* có menh: ghi tên cung ở từng ô */
  menh?: number
  selected?: number | null
  lines?: BoardLine[]
  onSelect?: (chi: number) => void
}

export function Board({ title, note, cell, menh, selected, lines = [], onSelect }: Props) {
  return (
    <div className="relative mx-auto grid aspect-square w-full max-w-[35rem] grid-cols-4 grid-rows-[repeat(4,minmax(min-content,1fr))] gap-px border border-rule bg-rule">
      {CHI.map((name, chi) => {
        const [col, row] = CHI_POS[chi], { className, corner, body } = cell?.(chi) ?? {}
        const Cell = onSelect ? 'button' : 'div'
        return (
          <div key={chi} style={{ gridColumn: col + 1, gridRow: row + 1 }} className="grid min-h-16 min-w-0 bg-card">
            <Cell
              {...(onSelect && { type: 'button', onClick: () => onSelect(chi), 'aria-pressed': selected === chi })}
              className={cn('flex min-w-0 flex-col px-1.5 py-1 text-left text-[calc(0.7rem/var(--k))] transition-[background-color,opacity] @md:px-2 @md:text-[calc(0.8rem/var(--k))]', onSelect && 'hover:bg-sun-soft', className, selected === chi && 'inset-ring-2 inset-ring-primary')}
            >
              <span className="flex w-full items-center justify-between gap-1">
                <span className="flex items-center gap-1 font-semibold whitespace-nowrap text-foreground/80"><HanhDot h={CHI_HANH[chi]} />{name}</span>
                {corner && <span className="font-semibold text-muted-foreground">{corner}</span>}
              </span>
              {menh != null && <span className="font-heading text-[calc(0.7rem/var(--k))] leading-tight font-semibold text-primary @md:text-[calc(0.95rem/var(--k))]">{cungAt(chi, menh).name}</span>}
              <span className="flex w-full flex-1 flex-col items-center justify-center gap-0.5 text-center leading-tight">{body}</span>
            </Cell>
          </div>
        )
      })}
      <div className="col-start-2 col-end-4 row-start-2 row-end-4 bg-panel" />
      <svg viewBox="0 0 4 4" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
        {lines.map(({ from, to, kind }) => {
          const [x1, y1] = anchor(from), [x2, y2] = anchor(to)
          return <line key={`${kind}-${from}-${to}`} x1={x1} y1={y1} x2={x2} y2={y2} vectorEffect="non-scaling-stroke" strokeWidth="2" className={cn('opacity-45', kind === 'xung' ? 'stroke-panel-foreground [stroke-dasharray:6_4]' : 'stroke-sun')} />
        })}
      </svg>
      <div className="relative col-start-2 col-end-4 row-start-2 row-end-4 flex flex-col items-center justify-center gap-1 p-1.5 text-center text-[calc(0.7rem/var(--k))] leading-snug text-panel-foreground/85 @md:p-3 [&_*]:text-inherit! @md:text-sm @md:leading-relaxed">
        <p className="font-heading text-lg leading-tight font-bold @md:text-3xl">{title}</p>
        <div className="space-y-1.5">{note}</div>
      </div>
    </div>
  )
}
