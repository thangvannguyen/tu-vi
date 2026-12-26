/* Nguồn gốc Tử Vi trên một cuộn tranh giấy ngà, vẽ mực tía và son. Màn hình rộng là cuộn ngang, tới nơi thì mở ra; điện thoại là trục treo dọc, tranh trên lời dưới */
import { motion, useInView, useReducedMotion } from 'motion/react'
import { useId, useRef } from 'react'
import { Container } from '@/components/common'
import { ORIGIN } from '@/data/about'
import { cn } from '@/lib/utils'

const P = '#3a1132', G = '#ffc928', R = '#c9371f', PAPER = '#fbefcf'
const X = 750, Y = 214
const spark = (x: number, y: number, r: number) => `M${x} ${y - r}Q${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y}Q${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r}Q${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y}Q${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r}Z`
const at = (r: number, deg: number) => [X + r * Math.cos((deg * Math.PI) / 180), Y + r * Math.sin((deg * Math.PI) / 180)].map((n) => +n.toFixed(1))
/* Vệt sao: mỗi vòng vài cung, đầu cung là một ngôi sao */
const TRAILS = Array.from({ length: 24 }, (_, i) => {
  const r = 96 + i * 29, n = 3 + (i % 3)
  return Array.from({ length: n }, (_, k) => {
    const from = i * 67 + (k * 360) / n, to = from + 26 + ((i * 7 + k * 13) % 5) * 9, c = (i + k * 2) % 5
    const [x1, y1] = at(r, from), [x2, y2] = at(r, to)
    return { d: `M${x1} ${y1}A${r} ${r} 0 0 1 ${x2} ${y2}`, x: x2, y: y2, c: c === 0 ? R : c < 3 ? '#efa91f' : P, big: (i + k) % 3 === 0 }
  })
}).flat()

/* Một người ngồi ngắm sao: ngôi sao giữa trời đứng yên, cả bầu trời xoay quanh nó */
function Scene({ className }: { className?: string }) {
  const mist = useId()
  return (
    <svg viewBox="0 0 1500 600" preserveAspectRatio="xMidYMid slice" aria-hidden className={className}>
      <defs><linearGradient id={mist} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={PAPER} stopOpacity="0" /><stop offset="1" stopColor={PAPER} /></linearGradient></defs>
      <g className="origin-sky">
        {TRAILS.map((t) => <g key={t.d}><path d={t.d} fill="none" stroke={t.c} strokeWidth="3" strokeLinecap="round" opacity=".55" />{t.big ? <path d={spark(t.x, t.y, 13)} fill={t.c} /> : <circle cx={t.x} cy={t.y} r="4.500" fill={t.c} />}</g>)}
      </g>
      <circle cx={X} cy={Y} r="70" fill={G} opacity=".35" /><circle cx={X} cy={Y} r="50" fill={G} /><path d={spark(X, Y, 44)} fill={R} />
      <path d="M0 600V566Q380 540 560 492Q750 446 940 492Q1120 540 1500 566V600Z" fill={P} />
      {/* Người ngồi, nhìn từ sau lưng */}
      <path d="M654 486C656 462 684 456 698 444C700 402 716 380 750 378C784 380 800 402 802 444C816 456 844 462 846 486Q750 506 654 486Z" fill={R} />
      <path d="M700 446Q712 462 716 484M800 446Q788 462 784 484" fill="none" stroke="#8f2413" strokeWidth="4" strokeLinecap="round" /><path d="M707 430Q750 444 793 430L796 444Q750 459 704 444Z" fill={G} />
      <path d="M740 364H760V382Q750 390 740 382Z" fill="#e9b48b" /><ellipse cx="750" cy="348" rx="25" ry="26" fill={P} /><circle cx="750" cy="317" r="12" fill={P} /><path d="M738 326H762" stroke={G} strokeWidth="6" strokeLinecap="round" />
      <rect y="520" width="1500" height="82" fill={`url(#${mist})`} />
    </svg>
  )
}

const WOOD = 'absolute rounded-full bg-[#7b2a1c] shadow-[0_3px_10px_rgb(43_10_36/.35)] before:absolute before:rounded-full before:bg-[#ffc928] after:absolute after:rounded-full after:bg-[#ffc928]'
/* Trục đứng hai đầu cuộn ngang, và trục nằm trên dưới bức treo */
const SIDE = cn(WOOD, '-inset-y-3 z-10 w-6 max-md:hidden before:inset-x-1 before:-top-2.5 before:h-4 after:inset-x-1 after:-bottom-2.5 after:h-4')
const BAR = cn(WOOD, '-inset-x-1.5 z-10 h-5 md:hidden before:inset-y-1 before:-left-1.5 before:w-3 after:inset-y-1 after:-right-1.5 after:w-3')

export function Origin() {
  const ref = useRef<HTMLDivElement>(null), seen = useInView(ref, { amount: 0.25, once: true }), still = useReducedMotion()
  const open = seen || still, move = { duration: still ? 0 : 1.5, ease: [0.65, 0, 0.2, 1] as const }
  return (
    <section className="overflow-hidden">
      <Container className="py-10 sm:py-14 wide:py-18">
        <h2 className="text-5xl leading-[.95] font-extrabold text-balance text-primary sm:text-6xl">Tử Vi từ đâu mà có?</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">Từ một người ngắm sao hơn nghìn năm trước.</p>
        <div ref={ref} className="relative mt-8 md:mx-3 md:mt-9 wide:mt-14">
          <span aria-hidden className={cn(SIDE, '-left-3')} /><span aria-hidden className={cn(BAR, '-top-2.5')} />
          {/* Điện thoại luôn mở sẵn: chỉ cuộn ngang mới có cảnh mở tranh */}
          <motion.div initial={false} animate={{ '--cut': open ? '0%' : '92%' }} transition={move} className="bg-[#fbefcf] text-[#3a1132] md:[clip-path:inset(0_var(--cut)_0_0)]">
            <div className="md:border-y-8 md:border-[#c9371f]">
              <Scene className="block w-full max-md:aspect-[4/3] lg:max-wide:h-[min(22rem,48svh)]" />
              <ol className="grid md:grid-cols-3 md:gap-x-6 md:px-7 md:pt-2 md:pb-7 lg:gap-x-12 lg:px-12 wide:pb-12">
                {ORIGIN.map((o) => (
                  <li key={o.when}>
                    <div className="max-md:px-5 max-md:pt-1 max-md:pb-5">
                      <p className="font-heading text-[clamp(1.9rem,3.4vw,4.25rem)] leading-none font-extrabold text-[#b32c17]">{o.when}</p>
                      <h3 className="mt-1.5 font-heading text-xl leading-tight font-extrabold text-balance lg:text-2xl wide:mt-3 wide:text-3xl">{o.t}</h3>
                      <p className="mt-1.5 max-w-md leading-relaxed wide:text-lg">{o.x}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
          <motion.span aria-hidden initial={false} animate={{ right: open ? '0%' : '92%' }} transition={move} className={cn(SIDE, 'translate-x-1/2')} /><span aria-hidden className={cn(BAR, '-bottom-2.5')} />
        </div>
      </Container>
    </section>
  )
}
