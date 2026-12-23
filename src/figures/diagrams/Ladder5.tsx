import { Icon, type IconName } from '@/components/icons'
import { cn } from '@/lib/utils'

const STEPS: { title: string; text: string; icon: IconName; given?: boolean }[] = [
  { title: 'Nhất Mệnh', text: 'Số mệnh khi sinh ra', icon: 'star', given: true },
  { title: 'Nhì Vận', text: 'Vận hạn từng giai đoạn', icon: 'timeline', given: true },
  { title: 'Tam Phong thủy', text: 'Môi trường sống, nơi ở', icon: 'compass' },
  { title: 'Tứ tích Âm đức', text: 'Làm việc thiện, tích phúc', icon: 'heart' },
  { title: 'Ngũ Độc thư', text: 'Học hỏi, mở mang trí tuệ', icon: 'course' },
]
const tone = (given?: boolean) => (given ? 'bg-panel text-panel-foreground' : 'bg-sun text-sun-foreground')

/** Năm yếu tố làm nên một đời người, xếp thành bậc thang */
export function Ladder5() {
  return (
    <>
      <div className="flex flex-col gap-1.5 @lg:h-65 @lg:flex-row @lg:items-end">
        {STEPS.map((s, i) => (
          <div key={s.title} style={{ '--h': `${40 + i * 14}%` } as React.CSSProperties} className={cn('flex flex-1 items-center gap-2.5 rounded-t px-2.5 py-3 @lg:h-(--h) @lg:flex-col @lg:gap-1 @lg:text-center', tone(s.given))}>
            <Icon name={s.icon} className={cn('size-6', s.given ? 'text-sun' : 'text-sun-foreground')} />
            <b className="text-sm leading-tight">{s.title}</b>
            <span className="ml-auto text-right text-xs leading-snug opacity-90 @lg:ml-0 @lg:text-center">{s.text}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm">
        <span className="flex items-center gap-1.5"><i className="size-3 rounded-sm bg-panel" />Trời cho — biết để thuận theo</span>
        <span className="flex items-center gap-1.5"><i className="size-3 rounded-sm bg-sun" />Do mình — làm để cải thiện</span>
      </div>
    </>
  )
}
