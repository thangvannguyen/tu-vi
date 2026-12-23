import { Icon } from '@/components/icons'
import { BRIGHT, BRIGHT_ORDER } from '@/domain/la-so'
import { cn } from '@/lib/utils'
import { BRIGHT_BG } from '../ui/tones'

/** Năm mức sáng của sao */
export function BrightScale() {
  return (
    <>
      <div className="grid grid-cols-5 gap-0.5 overflow-hidden rounded-lg">
        {BRIGHT_ORDER.map((k) => (
          <div key={k} className={cn('flex flex-col items-center px-1 py-3 text-center text-on-color', BRIGHT_BG[k])}>
            <b className="text-3xl leading-none font-bold">{BRIGHT[k].sign}</b>
            <span className="mt-1.5 text-sm font-semibold">{BRIGHT[k].name}</span>
            <small className="hidden text-xs opacity-90 @md:block">{BRIGHT[k].desc}</small>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between text-sm text-muted-foreground"><span>Sáng – tốt</span><Icon name="right" /><span>Tối – kém</span></div>
    </>
  )
}
