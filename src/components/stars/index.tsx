/* Hiển thị sao: chấm màu ngũ hành, nhãn tính chất, thẻ sao */
import { Link } from 'react-router'
import { NATURE_LABEL, type Nature, type Star } from '@/data/stars'
import { hanhColor, hanhName, type HanhId } from '@/domain/ngu-hanh'
import { plainText } from '@/lib/text'
import { cn } from '@/lib/utils'

const NATURE_CLASS: Record<Nature, string> = { cat: 'bg-jade-soft text-jade', hung: 'bg-bad-soft text-bad', binh: 'bg-gold-soft text-gold' }

export const HanhDot = ({ h, className }: { h?: HanhId | ''; className?: string }) => (
  <span className={cn('size-2.5 shrink-0 rounded-full', className)} style={{ background: hanhColor(h) }} />
)

export const NatureBadge = ({ nature, className }: { nature: Nature; className?: string }) => (
  <span className={cn('shrink-0 rounded px-2 py-0.5 text-xs font-semibold', NATURE_CLASS[nature], className)}>{NATURE_LABEL[nature]}</span>
)

/** Một dòng trong từ điển sao */
export function StarRow({ star: s }: { star: Star }) {
  return (
    <Link to={`/tra-cuu/${s.id}`} className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 px-2 py-3 transition-colors hover:bg-sun-soft md:grid-cols-[12rem_5rem_minmax(0,1fr)_8rem] md:py-3.5">
      <span className="text-base font-bold group-hover:text-primary">{s.name}</span>
      <span className="hidden items-center gap-2 text-sm md:flex">{s.hanh && <><HanhDot h={s.hanh} />{hanhName(s.hanh)}</>}</span>
      <span className="order-last col-span-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground md:order-none md:col-span-1 md:line-clamp-1">{plainText(s.short)}</span>
      <span className="flex items-center gap-2.5 md:justify-end"><span className="flex items-center gap-1.5 text-sm text-muted-foreground md:hidden">{s.hanh && <><HanhDot h={s.hanh} />{hanhName(s.hanh)}</>}</span><NatureBadge nature={s.nature} /></span>
    </Link>
  )
}
