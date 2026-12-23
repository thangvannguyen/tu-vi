import type { BarTone, FigureOptions } from '@/types/content'
import { cn } from '@/lib/utils'

const TONE: Record<BarTone, string> = { gold: 'bg-gold', jade: 'bg-jade', red: 'bg-bad', blue: 'bg-thuy', muted: 'bg-input' }

/** Biểu đồ thanh ngang so sánh tỷ trọng */
export function Bars({ rows, max }: FigureOptions['bars']) {
  return (
    <div className="space-y-2.5 text-sm">
      {rows.map(([label, value, tone, text]) => (
        <div key={label} className="grid grid-cols-[minmax(0,1fr)_3.75rem] items-center gap-x-3 gap-y-1 @lg:grid-cols-[13rem_minmax(0,1fr)_3.75rem]">
          <span className="col-span-2 @lg:col-span-1">{label}</span>
          <div className="h-3.5 bg-muted"><div className={cn('h-full', TONE[tone])} style={{ width: `${(value / max) * 100}%` }} /></div>
          <b className="text-right text-base font-bold">{text ?? `${value}%`}</b>
        </div>
      ))}
    </div>
  )
}
