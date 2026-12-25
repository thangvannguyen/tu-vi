/* Hiển thị sao: chấm màu ngũ hành, nhãn tính chất, thẻ sao */
import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { NATURE_LABEL, type ChinhTinh, type Nature, type Star } from '@/data/stars'
import { hanhColor, hanhName, type HanhId } from '@/domain/ngu-hanh'
import { plainText } from '@/lib/text'
import { cn } from '@/lib/utils'
import { Emblem, Sign } from './Sign'
import { lookOf, shortName } from './star-kin'

const NATURE_CLASS: Record<Nature, string> = { cat: 'bg-jade-soft text-jade', hung: 'bg-bad-soft text-bad', binh: 'bg-gold-soft text-gold' }

export const HanhDot = ({ h, className }: { h?: HanhId | ''; className?: string }) => (
  <span className={cn('size-2.5 shrink-0 rounded-full', className)} style={{ background: hanhColor(h) }} />
)

export const NatureBadge = ({ nature, className }: { nature: Nature; className?: string }) => (
  <span className={cn('shrink-0 rounded px-2 py-0.5 text-xs font-semibold', NATURE_CLASS[nature], className)}>{NATURE_LABEL[nature]}</span>
)

/** Lá bài chính tinh: nền là màu ngũ hành */
export function StarCard({ star: s, className }: { star: ChinhTinh; className?: string }) {
  const [bg, ink] = lookOf(s), [ruler, who] = s.role.split(' — ')
  return (
    <Link to={`/tra-cuu/${s.id}`} style={{ '--card': bg, color: ink } as CSSProperties}
      className={cn('group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-[6px] bg-(--card) p-3.5 outline-offset-3 transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl hover:shadow-foreground/20 focus-visible:outline-3 focus-visible:outline-primary lg:min-h-64', className)}>
      <Sign star={s} className="absolute -right-7 -bottom-6 size-32 opacity-14 transition-transform duration-500 ease-out group-hover:scale-115 group-hover:-rotate-6 lg:size-40" />
      <span className="flex items-start justify-between gap-2"><Sign star={s} className="size-11 lg:size-13" /><span className="text-xs font-semibold">{hanhName(s.hanh)}</span></span>
      <span className="relative">
        <span className="block font-heading text-2xl leading-none font-extrabold lg:text-[1.7rem]">{shortName(s)}</span>
        <span className="mt-1.5 block text-xs leading-snug font-medium">{ruler}</span>
        <span className="block text-sm leading-snug font-bold">{who}</span>
      </span>
    </Link>
  )
}

/** Ô phụ tinh: biểu tượng, tên, tốt xấu; màn hình rộng có thêm nghĩa ngắn */
export function StarTile({ star: s, on }: { star: Star; on?: boolean }) {
  return (
    <Link to={`/tra-cuu/${s.id}`} aria-current={on ? 'page' : undefined}
      className={cn('group flex min-w-0 items-start gap-2.5 rounded-[6px] border p-2 transition-colors hover:border-primary hover:bg-sun-soft sm:gap-3 sm:p-3', on && 'border-primary bg-sun-soft')}>
      <Emblem star={s} className="size-10 transition-transform duration-300 group-hover:scale-108 sm:size-13" />
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span className="text-sm leading-tight font-bold sm:text-base">{shortName(s)}</span>
          <NatureBadge nature={s.nature} className="hidden sm:inline" />
        </span>
        <span className={cn('mt-0.5 block text-xs font-semibold sm:hidden', NATURE_CLASS[s.nature], 'bg-transparent')}>{s.nature === 'binh' ? 'Tùy lúc' : NATURE_LABEL[s.nature]}</span>
        <span className="mt-1 line-clamp-2 text-sm leading-snug text-muted-foreground max-sm:hidden">{plainText(s.short)}</span>
      </span>
    </Link>
  )
}
