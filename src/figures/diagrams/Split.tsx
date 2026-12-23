import { Icon } from '@/components/icons'
import { cn } from '@/lib/utils'
import type { FigureOptions, SplitPart } from '@/types/content'

const THIEN: SplitPart = ['Thiên định', 'Phần trời định: lá số, hoàn cảnh sinh ra', 'stars', 50]
const NHAN: SplitPart = ['Nhân định', 'Phần do ta: suy nghĩ, lựa chọn, nỗ lực, tu tâm', 'hand', 50]

function Side({ part: [title, desc, icon, percent], className, iconClass }: { part: SplitPart; className: string; iconClass: string }) {
  return (
    <div className={cn('flex basis-0 flex-col items-center gap-1 p-4.5 text-center', className)} style={{ flexGrow: percent }}>
      <Icon name={icon} className={cn('size-7.5', iconClass)} />
      <b>{title} · {percent}%</b>
      <span className="text-sm leading-relaxed opacity-90">{desc}</span>
    </div>
  )
}

/** Hai phần thiên định và nhân định */
export function Split({ a = THIEN, b = NHAN }: FigureOptions['split']) {
  return (
    <div className="flex overflow-hidden rounded-lg">
      <Side part={a} className="bg-panel text-panel-foreground" iconClass="text-sun" />
      <Side part={b} className="bg-sun text-sun-foreground" iconClass="text-sun-foreground" />
    </div>
  )
}
