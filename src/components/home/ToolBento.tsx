/* Năm công cụ hay dùng, mỗi ô một hình động mô tả đúng việc nó làm. Phần còn lại ở trang Công cụ */
import { useInView } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Container, SectionTitle, TextLink } from '@/components/common'
import { TOOLS } from '@/data/tools'
import { CHI_POS } from '@/domain/dia-chi'
import { cn } from '@/lib/utils'

const G = '#ffc928', C = '#fff3d0', P = '#2b0a24'
const GRID = 'M0 0H100V100H0ZM25 0V100M75 0V100M0 25H100M0 75H100M50 0V25M50 75V100M0 50H25M75 50H100'
const mid = (chi: number) => CHI_POS[chi].map((v) => v * 25 + 12.5)

/** Sao rơi dần vào 12 cung */
const Chart = () => (
  <svg viewBox="-2 -2 104 104" aria-hidden className="size-full" fill="none">
    <path d={GRID} stroke={G} strokeWidth=".7" />
    {[5, 4, 2, 1, 0, 9, 11, 0, 1, 2, 3, 4, 5, 9].map((chi, i) => { const [x, y] = mid(chi), k = i > 6 ? 5 : -4; return <path key={i} d="M0 -4.500L1 -1L4.500 0L1 1L0 4.500L-1 1L-4.500 0L-1 -1Z" fill={i % 3 ? C : G} className="tl-pop" style={{ '--tx': `${x + (i % 2 ? 4 : -4)}px`, '--ty': `${y + k}px`, animationDelay: `${i * 0.22}s` } as React.CSSProperties} /> })}
    <path d="M25 62.500L62.500 25L75 75Z" stroke={G} strokeWidth=".8" fill={G} fillOpacity=".14" />
  </svg>
)
const Clock = () => (
  <svg viewBox="0 0 100 100" aria-hidden className="size-full"><circle cx="50" cy="50" r="46" fill={C} /><path d={Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `M${50 + 37 * Math.cos(a)} ${50 + 37 * Math.sin(a)}L${50 + 42 * Math.cos(a)} ${50 + 42 * Math.sin(a)}` }).join('')} stroke={P} strokeWidth="3" /><path d="M50 50V29" stroke={P} strokeWidth="6" strokeLinecap="round" className="tl-hour" /><path d="M50 50V17" stroke="#c9371f" strokeWidth="3.500" strokeLinecap="round" className="tl-min" /><circle cx="50" cy="50" r="5" fill={P} /></svg>
)
const Life = () => (
  <svg viewBox="0 0 100 100" aria-hidden className="size-full">{[34, 52, 44, 70, 90, 62, 78].map((h, i) => <rect key={i} x={3 + i * 14} y={98 - h} width="10" height={h} fill={i === 4 ? '#c9371f' : P} className="tl-bar" style={{ animationDelay: `${i * 0.18}s` }} />)}</svg>
)
const Roam = () => (
  <svg viewBox="-2 -2 104 104" aria-hidden className="size-full" fill="none"><path d={GRID} stroke={C} strokeWidth="1.500" /><path d="M0 -11L2.600 -2.600L11 0L2.600 2.600L0 11L-2.600 2.600L-11 0L-2.600 -2.600Z" fill={G} className="tl-roam" /></svg>
)
const Trine = () => (
  <svg viewBox="0 0 100 100" aria-hidden className="size-full" fill="none"><circle cx="50" cy="50" r="44" stroke={C} strokeWidth="1.500" />{Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return <circle key={i} cx={50 + 44 * Math.cos(a)} cy={50 + 44 * Math.sin(a)} r="3" fill={C} /> })}<g className="tl-turn"><path d="M50 6L88.100 72L11.900 72Z" fill={G} fillOpacity=".25" stroke={G} strokeWidth="3" strokeLinejoin="round" /><path d="M50 6V94" stroke={C} strokeWidth="2" strokeDasharray="4 4" /><circle cx="50" cy="6" r="6" fill={G} /></g></svg>
)
const TILES: { id: string; bg: string; ink: string; art: ReactNode; big?: boolean }[] = [
  { id: 'an-sao', bg: '#431238', ink: C, art: <Chart />, big: true },
  { id: 'doi-gio', bg: '#1f5699', ink: C, art: <Clock /> },
  { id: 'dai-van', bg: G, ink: P, art: <Life /> },
  { id: 'sao-o-cung', bg: '#c9371f', ink: C, art: <Roam /> },
  { id: 'tam-phuong', bg: '#23734a', ink: C, art: <Trine /> },
]

export function ToolBento() {
  const ref = useRef<HTMLElement>(null), seen = useInView(ref)
  return (
    <section ref={ref} className={cn(seen && 'tl-run')}>
      <Container className="py-11 sm:py-14 wide:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <SectionTitle className="sm:text-5xl">Công cụ tính sẵn</SectionTitle>
          <TextLink to="/cong-cu">Xem cả {TOOLS.length} công cụ</TextLink>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4 md:grid-rows-2 wide:mt-10">
          {TILES.map(({ id, bg, ink, art, big }) => {
            const t = TOOLS.find((x) => x.id === id)!
            return (
              <li key={id} className={cn(big && 'col-span-2 md:row-span-2')}>
                <Link to={`/cong-cu/${id}`} style={{ background: bg, color: ink }} className={cn('group flex h-full flex-col justify-between gap-5 overflow-hidden rounded-[3px] p-4 wide:p-6', big && 'sm:p-6 wide:p-8')}>
                  <span className={cn('block transition-transform duration-500 ease-out group-hover:scale-105', big ? 'w-full max-w-60 self-center lg:max-w-72 wide:max-w-88' : 'w-20 lg:w-24 wide:w-32')}><span className="block aspect-square">{art}</span></span>
                  <span>
                    <span className={cn('block font-heading leading-[1.1] font-bold', big ? 'text-2xl sm:text-3xl wide:text-4xl' : 'text-lg lg:text-xl wide:text-2xl')}>{t.title}</span>
                    <span className={cn('mt-2 text-sm leading-relaxed', big ? 'block max-w-md sm:text-base' : 'hidden lg:block')}>{t.desc}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
