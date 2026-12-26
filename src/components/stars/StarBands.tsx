/* Danh sách sao kiểu áp phích trên nền trắng. Màu luôn là ngũ hành: hình sao mang màu hành của nó. Rê chuột: --hb nền, --hi mực. */
import { useState, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Container } from '@/components/common'
import { Icon, type IconName } from '@/components/icons'
import { NATURE_LABEL, type ChinhTinh, type Nature, type RINGS, type Star } from '@/data/stars'
import { hanhColor, hanhName } from '@/domain/ngu-hanh'
import { plainText } from '@/lib/text'
import { cn } from '@/lib/utils'
import { Sign } from './Sign'
import { glowOf, lookOf, ringStar, shortName } from './star-kin'

const hoverVars = (s: Star) => { const [bg, ink] = lookOf(s); return { '--hb': bg, '--hi': ink, '--tint': s.hanh ? hanhColor(s.hanh) : 'currentColor' } as CSSProperties }
const HOVER = 'group rounded-[8px] transition-colors duration-200 [--card:var(--background)] hover:bg-(--hb) hover:text-(--hi) hover:[--card:var(--hb)] focus-visible:outline-3 focus-visible:outline-current'
const NATURE_ICON: Record<Nature, IconName> = { cat: 'check', hung: 'close', binh: 'scale' }

/** Một bộ sao; tên bộ đứng yên bên trái khi cuộn */
export function Band({ title, note, children, wide }: { title: ReactNode; note?: ReactNode; children: ReactNode; wide?: boolean }) {
  return (
    <section className="border-t border-rule first:border-t-0">
      <Container className={cn('py-8 sm:py-10 wide:py-18', !wide && 'lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] wide:grid-cols-[17rem_minmax(0,1fr)] lg:gap-x-10')}>
        <header className={cn(!wide && 'lg:sticky lg:top-40 lg:self-start')}>
          <h2 className="text-5xl leading-[.95] font-extrabold text-balance text-primary sm:text-6xl">{title}</h2>
          {note && <p className="mt-3 max-w-md leading-relaxed font-medium">{note}</p>}
        </header>
        <div className="mt-5 min-w-0 lg:mt-0">{children}</div>
      </Container>
    </section>
  )
}

/** Ô sao. big: bộ quan trọng, hình to và có nghĩa ngắn */
export function StarPoster({ star: s, big }: { star: Star; big?: boolean }) {
  return (
    <Link to={`/tra-cuu/${s.id}`} style={hoverVars(s)}
      className={cn(HOVER, 'flex h-full min-w-0 flex-col outline-offset-2', big ? 'p-1.5 sm:p-3 wide:p-4' : 'p-1.5 sm:p-2.5 wide:p-3')}>
      <Sign star={s} className={cn('origin-bottom-left text-(--tint) transition-[scale,rotate] duration-300 ease-out group-hover:scale-112 group-hover:text-(--hi) group-hover:-rotate-4', big ? 'size-14 sm:size-18 wide:size-26' : 'size-11 sm:size-13 wide:size-16')} />
      <span className={cn('font-heading font-extrabold text-balance', big ? 'mt-3 text-lg leading-none sm:text-[1.75rem] wide:mt-4 wide:text-[2.25rem]' : 'mt-2 text-[calc(.9375rem/var(--k))] leading-none sm:text-xl wide:text-2xl')}>{shortName(s)}</span>
      <span className="mt-1.5 flex flex-wrap items-center gap-x-1.5 text-xs font-semibold sm:text-sm"><Icon name={NATURE_ICON[s.nature]} className="size-3.5" />{s.nature === 'binh' ? 'Tùy lúc' : NATURE_LABEL[s.nature]}{s.hanh && <span className="font-normal">{hanhName(s.hanh)}</span>}</span>
      {big && <span className="mt-2 line-clamp-3 text-sm leading-relaxed max-sm:hidden">{plainText(s.short)}</span>}
    </Link>
  )
}

/** Lá bài chính tinh: nền đêm; khung, biểu tượng, hào quang và tên hành mang màu ngũ hành; rê chuột thì phủ cả lá */
export function TarotCard({ star: s }: { star: ChinhTinh }) {
  const who = s.role.split(' — ')[1], [bg, ink] = lookOf(s)
  return (
    <Link to={`/tra-cuu/${s.id}`} style={{ '--hb': bg, '--hi': ink, '--tint': glowOf(s) } as CSSProperties}
      className="group relative flex aspect-[5/8] flex-col items-center rounded-[10px] bg-(--card) p-2 outline-offset-3 transition-[translate,background-color,color,box-shadow] duration-300 ease-out [--card:#35102d] hover:-translate-y-3 hover:text-(--hi) hover:shadow-2xl hover:shadow-black hover:[--card:var(--hb)] focus-visible:outline-3 focus-visible:outline-primary">
      <span className="flex size-full flex-col items-center rounded-[6px] border border-current/70 p-[3px] text-(--tint) transition-colors duration-300 group-hover:text-(--hi)"><span className="relative flex size-full flex-col items-center overflow-hidden rounded-[4px] border border-current/35 px-1.5 pb-3 text-center">
        <span className="relative grid w-full flex-1 place-items-center">
          <svg viewBox="-50 -50 100 100" aria-hidden className="tarot-halo absolute size-[118%] max-w-none">
            {Array.from({ length: 24 }, (_, i) => <path key={i} d={i % 2 ? 'M0 -36V-43' : 'M0 -36V-49'} stroke="currentColor" strokeWidth=".9" strokeOpacity=".5" transform={`rotate(${i * 15})`} />)}
            <circle r="33" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth=".7" />
          </svg>
          <Sign star={s} className="relative size-[42%] transition-transform duration-300 group-hover:scale-112" />
        </span>
        <span className="font-heading text-[1.15rem] leading-[.95] font-extrabold text-[#fff3d0] transition-colors duration-300 group-hover:text-(--hi) lg:text-[1.55rem] wide:text-[1.8rem]">{shortName(s)}</span>
        <span className="mt-1.5 text-xs leading-tight font-semibold text-[#f3dfc0] transition-colors duration-300 group-hover:text-(--hi)">{who}</span>
        <span className="mt-0.5 text-xs leading-tight font-semibold">Hành {hanhName(s.hanh)}</span>
      </span></span>
    </Link>
  )
}

type Ring = (typeof RINGS)[keyof typeof RINGS]
const spot = (i: number, r: number) => { const a = ((i * 30 - 90) * Math.PI) / 180; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)] }
/** Bánh xe 12 sao của một vòng. Trỏ vào sao nào thì ba sao cùng nhóm nối thành tam giác, lời giải hiện ở giữa */
export function RingWheel({ ring }: { ring: Ring }) {
  const [g, setG] = useState(0), group = ring.groups[g]
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem] wide:max-w-[42rem]">
      <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full text-primary">
        <circle cx="50" cy="50" r="30.500" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth=".25" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${[i, i + 4, i + 8].map((n) => spot(n, 30.5).join(' ')).join('L')}Z`} fill="currentColor" fillOpacity={i === g ? 0.1 : 0} stroke="currentColor" strokeWidth={i === g ? 0.5 : 0} className="transition-all duration-300" />)}
        {ring.stars.map((name, i) => { const [cx, cy] = spot(i, 30.5); return <circle key={name} cx={cx} cy={cy} r={i % 4 === g ? 1.3 : 0.6} fill="currentColor" className="transition-all duration-300" /> })}
      </svg>
      <div aria-live="polite" className="absolute inset-[35.5%] flex flex-col items-center justify-center text-center">
        <p className="font-heading text-lg leading-none font-extrabold text-balance">{group.name}</p>
        <p className="mt-1.5 text-xs leading-snug text-balance">{group.text}</p>
      </div>
      <ol>
        {ring.stars.map((name, i) => {
          const [left, top] = spot(i, 42), s = ringStar(name)
          return s && (
            <li key={name} className="absolute w-[17%] -translate-1/2" style={{ left: `${left}%`, top: `${top}%` }}>
              <Link to={`/tra-cuu/${s.id}`} onPointerEnter={() => setG(i % 4)} onFocus={() => setG(i % 4)}
                style={hoverVars(s)} className={cn(HOVER, 'flex flex-col items-center p-1.5 text-center')}>
                <Sign star={s} className={cn('size-12 wide:size-15 text-(--tint) transition-[scale] duration-300 group-hover:text-(--hi)', i % 4 === g && 'scale-115')} />
                <span className="mt-1 font-heading leading-none wide:text-lg font-extrabold">{shortName(s)}</span>
                {ring.meanings && <span className="mt-0.5 text-xs">{ring.meanings[i]}</span>}
              </Link>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
