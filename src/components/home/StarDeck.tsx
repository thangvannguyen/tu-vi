/* 14 chính tinh như một bộ bài xòe: máy tính rê vào lá nào lá ấy nhô lên, màn hình hẹp thì vuốt ngang. Màu lá bài là ngũ hành của sao */
import { useInView } from 'motion/react'
import { useRef, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Container } from '@/components/common'
import { CHINH, PHU } from '@/data/stars'
import { HANH_ORDER, hanhName, type HanhId } from '@/domain/ngu-hanh'
import { cn } from '@/lib/utils'

const LOOK: Record<HanhId, [bg: string, ink: string]> = { kim: ['#d8d2de', '#2b0a24'], thuy: ['#1f5699', '#fff3d0'], moc: ['#23734a', '#fff3d0'], hoa: ['#c9371f', '#fff3d0'], tho: ['#ffc928', '#2b0a24'] }
const ray = (r1: number, r2: number, n: number) => Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n; return `M${(50 + r1 * Math.cos(a)).toFixed(1)} ${(50 + r1 * Math.sin(a)).toFixed(1)}L${(50 + r2 * Math.cos(a)).toFixed(1)} ${(50 + r2 * Math.sin(a)).toFixed(1)}` }).join('')

/** Biểu tượng theo vai của từng sao, một màu mực (currentColor) */
const SIGN: Record<string, ReactNode> = {
  'tu-vi': <path d="M12 78V34L32 54L50 20L68 54L88 34V78ZM12 84H88V92H12Z" fill="currentColor" />,
  'thien-phu': <><path d="M10 40L50 12L90 40V46H10ZM16 52H84V90H16Z" fill="currentColor" /><circle cx="50" cy="70" r="12" fill="var(--card)" /><path d="M46 66h8v8h-8z" fill="currentColor" /></>,
  'vu-khuc': <><circle cx="50" cy="50" r="40" fill="currentColor" /><circle cx="50" cy="50" r="33" fill="none" stroke="var(--card)" strokeWidth="2.500" /><path d="M37 37H63V63H37Z" fill="var(--card)" /></>,
  'thien-tuong': <><path d="M36 10H64V34H78V58H22V34H36ZM14 64H86V90H14Z" fill="currentColor" /><path d="M24 73H76M24 81H76" stroke="var(--card)" strokeWidth="3.500" /></>,
  'thien-co': <><path d={ray(30, 45, 12)} stroke="currentColor" strokeWidth="9" /><circle cx="50" cy="50" r="33" fill="currentColor" /><circle cx="50" cy="50" r="12" fill="var(--card)" /></>,
  'thai-am': <><path d="M64 10A36 36 0 1 0 86 58A30 30 0 1 1 64 10Z" fill="currentColor" /><path d="M20 90q8 -7 15 0t15 0t15 0t15 0" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" /></>,
  'thien-dong': <><path d="M50 88C24 88 8 70 6 50C22 50 34 58 40 66C30 48 34 26 50 10C66 26 70 48 60 66C66 58 78 50 94 50C92 70 76 88 50 88Z" fill="currentColor" /><path d="M50 26V82M40 66L50 84L60 66" stroke="var(--card)" strokeWidth="3" fill="none" /></>,
  'thien-luong': <><path d="M50 8C76 12 92 30 94 50H6C8 30 24 12 50 8Z" fill="currentColor" /><path d="M6 50v12M23 50v8M77 50v8M94 50v12M50 50V94" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /><path d="M50 12C40 24 34 38 34 50M50 12C60 24 66 38 66 50" stroke="var(--card)" strokeWidth="3" fill="none" /></>,
  'that-sat': <path d="M50 4L59 20V62H41V20ZM24 62H76V71H24ZM45 71H55V88H45ZM50 86a6 6 0 1 1 0 12a6 6 0 0 1 0 -12Z" fill="currentColor" />,
  'pha-quan': <path d="M6 88C6 48 28 14 62 14C82 14 94 28 92 44C86 34 72 32 66 42C60 54 72 64 84 60C78 74 60 76 50 66C46 76 54 88 66 88Z" fill="currentColor" />,
  'liem-trinh': <><path d="M52 6C58 26 82 36 80 62C79 82 66 94 50 94S21 82 20 62C19 46 30 40 34 26C42 32 44 38 44 44C52 34 54 20 52 6Z" fill="currentColor" /><path d="M50 88C38 88 36 74 50 58C64 74 62 88 50 88Z" fill="var(--card)" /></>,
  'tham-lang': <>{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M50 50C34 38 36 14 50 8C64 14 66 38 50 50Z" fill="currentColor" transform={`rotate(${a} 50 50)`} />)}<circle cx="50" cy="50" r="9" fill="var(--card)" /><circle cx="50" cy="50" r="4" fill="currentColor" /></>,
  'cu-mon': <><path d="M4 22H96V34H4ZM12 40H88V48H12ZM16 48H28V94H16ZM72 48H84V94H72Z" fill="currentColor" /><path d="M34 54H48V94H34ZM52 54H66V94H52Z" fill="currentColor" opacity=".55" /></>,
  'thai-duong': <><circle cx="50" cy="50" r="24" fill="currentColor" /><path d={ray(32, 47, 16)} stroke="currentColor" strokeWidth="5" strokeLinecap="round" /></>,
}
const Sign = ({ id, className }: { id: string; className?: string }) => <svg viewBox="0 0 100 100" aria-hidden className={className}>{SIGN[id]}</svg>

export function StarDeck() {
  const ref = useRef<HTMLUListElement>(null), open = useInView(ref, { amount: 0.35, once: true })
  return (
    <section className="overflow-hidden bg-[#1d0519] text-panel-foreground">
      <Container className="pt-16 sm:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 className="text-4xl leading-[1.06] font-bold sm:text-5xl">14 chính tinh</h2>
          <Link to="/tra-cuu" className="font-semibold underline decoration-1 underline-offset-4 hover:decoration-2">Từ điển {CHINH.length + PHU.length} sao</Link>
        </div>
      </Container>
      <Container className="max-lg:px-0 sm:max-lg:px-0">
        <ul ref={ref} className="deck mt-8 flex gap-3 max-lg:snap-x max-lg:overflow-x-auto max-lg:scroll-px-4 max-lg:px-4 max-lg:pb-5 sm:max-lg:scroll-px-6 sm:max-lg:px-6 lg:relative lg:mt-0 lg:h-[33rem]">
          {CHINH.map((s, i) => {
            const d = i - 6.5, [bg, ink] = LOOK[s.hanh], name = s.name.replace(/ \(.*\)/, ''), [ruler, who] = s.role.split(' — ')
            return (
              // Vùng rê chuột chỉ là dải lá bài nhìn thấy, nên đi ngang qua không bị nhảy lá
              <li key={s.id} style={{ '--x': `${open ? 4.5 + i * 5.95 : 41}%`, '--r': `${d * (open ? 1.8 : 0.7)}deg`, '--y': `${open ? d * d * 1.6 : 0}px`, '--card': bg, color: ink } as CSSProperties}
                className="group shrink-0 snap-start transition-[left,translate,rotate] duration-900 ease-out focus-within:z-20 hover:z-20 lg:absolute lg:top-24 lg:left-(--x) lg:h-88 lg:w-[5.95%] lg:origin-bottom lg:translate-y-(--y) lg:rotate-(--r) lg:last:w-52">
                <Link to={`/tra-cuu/${s.id}`} aria-label={`${name}, hành ${hanhName(s.hanh)}: ${s.role}`} className="block h-full rounded-[6px] outline-none">
                  <span className="relative flex h-72 w-44 overflow-hidden rounded-[6px] border border-[#1d0519]/60 bg-(--card) transition-[translate,rotate,scale] duration-300 ease-out group-focus-within:outline-3 group-focus-within:outline-white lg:pointer-events-none lg:h-88 lg:w-54 lg:group-focus-within:-translate-y-14 lg:group-focus-within:scale-108 lg:group-hover:-translate-y-14 lg:group-hover:scale-108 lg:group-hover:rotate-[calc(var(--r)*-1)]">
                    <span className="flex w-18 shrink-0 flex-col items-center gap-4 pt-4 lg:w-20"><Sign id={s.id} className="size-11 lg:size-13" /><span className="font-heading text-[1.9rem] leading-none font-extrabold whitespace-nowrap [writing-mode:vertical-rl] lg:text-[2.35rem]">{name}</span></span>
                    <span className="relative flex min-w-0 flex-1 flex-col justify-end pr-3 pb-4">
                      <Sign id={s.id} className="absolute top-3 -right-12 size-40 opacity-16" />
                      <span className="text-sm leading-snug font-medium">{ruler}</span>
                      <span className="mt-0.5 text-lg leading-tight font-bold">{who}</span>
                      <span className="mt-2 text-sm">Hành {hanhName(s.hanh)}</span>
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </Container>
      <Container className="pt-2 pb-16 sm:pb-20"><p className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-panel-muted">Màu lá bài theo ngũ hành: {HANH_ORDER.map((h) => <span key={h} className="inline-flex items-center gap-1.5"><span className={cn('size-3 rounded-[2px]')} style={{ background: LOOK[h][0] }} />{hanhName(h)}</span>)}</p></Container>
    </section>
  )
}
