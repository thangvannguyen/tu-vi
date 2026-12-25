/* 14 chính tinh như một bộ bài xòe: máy tính rê vào lá nào lá ấy nhô lên, màn hình hẹp thì vuốt ngang. Màu lá bài là ngũ hành của sao */
import { useInView } from 'motion/react'
import { useRef, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { Container } from '@/components/common'
import { Sign } from '@/components/stars/Sign'
import { LOOK } from '@/components/stars/star-kin'
import { CHINH, PHU } from '@/data/stars'
import { HANH_ORDER, hanhName } from '@/domain/ngu-hanh'
import { cn } from '@/lib/utils'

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
                    <span className="flex w-18 shrink-0 flex-col items-center gap-4 pt-4 lg:w-20"><Sign star={s} className="size-11 lg:size-13" /><span className="font-heading text-[1.9rem] leading-none font-extrabold whitespace-nowrap [writing-mode:vertical-rl] lg:text-[2.35rem]">{name}</span></span>
                    <span className="relative flex min-w-0 flex-1 flex-col justify-end pr-3 pb-4">
                      <Sign star={s} className="absolute top-3 -right-12 size-40 opacity-16" />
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
