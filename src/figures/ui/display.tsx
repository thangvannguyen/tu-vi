/* Khung thông tin, nhãn và kết quả dùng chung cho sơ đồ và công cụ */
import type { ReactNode } from 'react'
import { Icon, type IconName } from '@/components/icons'
import { BRIGHT, type BrightId } from '@/domain/la-so'
import { HANH, type HanhId, type Rank } from '@/domain/ngu-hanh'
import { cn } from '@/lib/utils'
import { BRIGHT_BG, RANK_BG } from './tones'

/** Hình bên trái, thông tin bên phải; khung hẹp thì xếp dọc */
export function SideBySide({ figure, children }: { figure: ReactNode; children: ReactNode }) {
  return (
    <div className="grid items-center gap-5 @xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div className="min-w-0">{figure}</div>
      <div className="flex min-w-0 flex-col gap-3">{children}</div>
    </div>
  )
}

export function InfoBox({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('space-y-2 rounded bg-muted p-4 text-[calc(0.93rem/var(--k))] leading-relaxed', className)}>{children}</div>
}
export function InfoTitle({ icon, children }: { icon?: IconName; children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-base font-semibold [&_small]:font-normal [&_small]:text-muted-foreground">
      {icon && <Icon name={icon} className="text-primary" />}<span>{children}</span>
    </p>
  )
}
export function Hint({ icon = 'info', children }: { icon?: IconName; children: ReactNode }) {
  return <p className="flex gap-2"><Icon name={icon} className="mt-0.5 size-4.5 text-muted-foreground" /><span>{children}</span></p>
}
export const Muted = ({ children, className }: { children: ReactNode; className?: string }) => <span className={cn('text-sm text-muted-foreground', className)}>{children}</span>
export const Inset = ({ children }: { children: ReactNode }) => <div className="rounded bg-background px-3 py-2.5 text-sm leading-relaxed">{children}</div>
export const Caption = ({ children }: { children: ReactNode }) => <p className="mt-4 text-center text-sm leading-relaxed text-muted-foreground [&_b]:text-foreground">{children}</p>
export const Tag = ({ children }: { children: ReactNode }) => <span className="inline-flex items-center gap-1 rounded-md border bg-muted px-2 py-0.5 text-sm text-foreground/80">{children}</span>

export type PillTone = 'good' | 'mid' | 'soft' | 'warn' | 'bad'
const PILL: Record<PillTone, string> = {
  good: 'bg-jade-soft text-jade', mid: 'bg-gold-soft text-gold', soft: 'bg-muted text-muted-foreground', warn: 'bg-warn/12 text-warn', bad: 'bg-bad-soft text-bad',
}
export const Pill = ({ tone, children }: { tone: PillTone; children: ReactNode }) => (
  <span className={cn('inline-block rounded px-2 py-0.5 text-xs font-semibold whitespace-nowrap', PILL[tone])}>{children}</span>
)

export const HanhText = ({ h }: { h: HanhId }) => <b className="font-bold" style={{ color: HANH[h].color }}>{HANH[h].name}</b>
export const HanhDot = ({ h }: { h: HanhId }) => <span className="inline-block size-2 shrink-0 rounded-full" style={{ background: HANH[h].color }} />

export const BrightBadge = ({ level, className }: { level: BrightId; className?: string }) => (
  <span className={cn('inline-grid size-5.5 shrink-0 place-items-center rounded text-[calc(0.8125rem/var(--k))] font-bold text-on-color', BRIGHT_BG[level], className)}>{BRIGHT[level].sign}</span>
)

/** Kết quả có vòng tròn điểm bên trái, màu theo mức 1 (tốt) → 5 (xấu) */
export function RankResult({ rank, value, max, children }: { rank: Rank; value: number; max: number; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 border border-rule bg-card p-4 leading-relaxed">
      <div className={cn('flex size-16 shrink-0 items-baseline justify-center rounded-full pt-3 font-heading text-3xl font-bold text-on-color', RANK_BG[rank])}>{value}<small className="text-xs opacity-80">/{max}</small></div>
      <div className="min-w-0 space-y-1 text-[calc(0.93rem/var(--k))]">{children}</div>
    </div>
  )
}

/** Kết quả chính của công cụ, có icon lớn; color: màu CSS */
export function ResultCard({ icon, color = 'var(--gold)', title, children }: { icon: IconName; color?: string; title: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 border border-rule bg-card p-4 sm:px-5" style={{ '--c': color } as React.CSSProperties}>
      <span className="grid size-16 shrink-0 place-items-center rounded bg-(--c) text-on-color sm:size-20"><Icon name={icon} className="size-10" /></span>
      <div className="min-w-0 flex-1 space-y-2 text-[calc(0.93rem/var(--k))] leading-relaxed">
        <p className="font-heading text-3xl leading-tight font-bold sm:text-4xl">{title}</p>
        {children}
      </div>
    </div>
  )
}

export function DataTable({ head, children }: { head: ReactNode[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto border border-rule">
      <table className="w-full border-collapse text-sm [&_td]:px-1.5 [&_td]:py-2 [&_th]:px-1.5 [&_th]:py-2 @md:[&_td]:px-3 @md:[&_th]:px-3 [&_tbody_tr]:border-t">
        <thead className="bg-muted/60 text-left"><tr>{head.map((h, i) => <th key={i} className="font-semibold">{h}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}
