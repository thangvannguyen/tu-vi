/* Lá số trên trang chủ: mười hai bức tranh xếp quanh khung trời đêm. Cung đang chọn sáng lên cùng hai cung tam hợp và cung xung chiếu.
   Tự đi vòng qua các cung cho tới khi người xem chạm vào. Sao lấy từ lá số giả định trong sách: nam, tuổi Mậu Tý, Mệnh tại Mão. */
import { AnimatePresence, motion, useInView, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { Container } from '@/components/common'
import { CHINH, brightAt } from '@/data/stars'
import { CHI, CHI_POS, tamHop, xungChieu } from '@/domain/dia-chi'
import { BRIGHT, cungAt as cungOf } from '@/domain/la-so'
import { cn } from '@/lib/utils'
import { CungArt } from './cung-art'

const MENH = 3
const POS: Record<string, number> = { 'tu-vi': 5, 'thien-co': 4, 'thai-duong': 2, 'vu-khuc': 1, 'thien-dong': 0, 'liem-trinh': 9, 'thien-phu': 11, 'thai-am': 0, 'tham-lang': 1, 'cu-mon': 2, 'thien-tuong': 3, 'thien-luong': 4, 'that-sat': 5, 'pha-quan': 9 }
const ASK: Record<string, string> = {
  'Mệnh': 'Mình là người thế nào?', 'Phụ Mẫu': 'Cha mẹ và mình ra sao?', 'Phúc Đức': 'Dòng họ để lại phúc gì?', 'Điền Trạch': 'Nhà cửa, đất đai thế nào?',
  'Quan Lộc': 'Hợp nghề gì?', 'Nô Bộc': 'Bạn bè có giúp mình?', 'Thiên Di': 'Ra ngoài thuận hay khó?', 'Tật Ách': 'Cần giữ sức khỏe ở đâu?',
  'Tài Bạch': 'Tiền đến từ đâu?', 'Tử Tức': 'Con cái thế nào?', 'Phu Thê': 'Hôn nhân ra sao?', 'Huynh Đệ': 'Anh chị em có hòa thuận?',
}
const cungAt = (chi: number) => cungOf(chi, MENH).name
const starsAt = (chi: number) => CHINH.filter((s) => POS[s.id] === chi).map((s) => ({ id: s.id, name: s.name.replace(/ \(.*\)/, ''), bright: BRIGHT[brightAt(s, chi)].name.toLowerCase() }))
/** Điểm của một cung trên mép ô giữa (lưới 4 × 4) */
const edge = (chi: number) => CHI_POS[chi].map((v) => Math.min(3, Math.max(1, v + 0.5)))
const line = (chis: number[]) => 'M' + chis.map((c) => edge(c).join(' ')).join('L')
const rand = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v) }
const DUST = Array.from({ length: 60 }, (_, i) => [1.08 + rand(i + 1) * 1.84, 1.08 + rand(i + 101) * 1.84, 0.004 + rand(i + 201) ** 3 * 0.012])
const EASE = [0.22, 1, 0.36, 1] as const

export function HomeChart() {
  const [sel, setSel] = useState(MENH), [auto, setAuto] = useState(true)
  const still = useReducedMotion(), board = useRef<HTMLDivElement>(null)
  const seen = useInView(board, { amount: 0.4 }), dealt = useInView(board, { amount: 0.25, once: true })
  const [, a, b] = tamHop(sel), xc = xungChieu(sel), stars = starsAt(sel)
  const move = { duration: still ? 0 : 0.55, ease: EASE }
  const rx = useSpring(0, { stiffness: 120, damping: 18 }), ry = useSpring(0, { stiffness: 120, damping: 18 })

  useEffect(() => {
    if (!auto || !seen || still) return
    const id = setInterval(() => setSel((s) => (s + 1) % 12), 3200)
    return () => clearInterval(id)
  }, [auto, seen, still])
  const pick = (chi: number) => { setAuto(false); setSel(chi) }
  // Bàn lá số nghiêng nhẹ theo chuột
  const tilt = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || still) return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 9); rx.set((0.5 - (e.clientY - r.top) / r.height) * 9)
  }

  return (
    <section className="overflow-hidden bg-[#1d0519] text-panel-foreground">
      <Container className="grid gap-x-16 gap-y-8 py-16 sm:py-24 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-rows-[auto_1fr]">
        <div className="lg:pt-6">
          <h2 className="text-4xl leading-[1.06] font-bold text-balance sm:text-5xl lg:text-4xl xl:text-5xl">Mười hai ô, mười hai câu hỏi về đời mình</h2>
          <p className="mt-4 max-w-md leading-relaxed text-panel-muted">Mỗi ô trên lá số là một cung. Chọn một ô để xem cung ấy trả lời điều gì, và phải đọc cùng những cung nào.</p>
        </div>

        {/* Điện thoại: lời giải nằm ngay dưới lá số để chạm là thấy */}
        <div aria-live={auto ? 'off' : 'polite'} className="min-h-60 max-lg:order-last lg:self-end lg:pb-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={sel} initial={{ opacity: 0, y: still ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: still ? 0 : -8 }} transition={{ duration: still ? 0 : 0.22 }}>
              <p className="text-lg font-semibold">Cung {cungAt(sel)}</p>
              <p className="mt-1 max-w-[11em] font-heading text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.08] font-bold text-balance text-sun">{ASK[cungAt(sel)]}</p>
              <dl className="mt-5 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-y-1.5">
                <dt className="text-panel-muted">Chính tinh</dt>
                <dd className="font-semibold">{stars.length ? stars.map((s, i) => <span key={s.id}>{i > 0 && ', '}<Link to={`/tra-cuu/${s.id}`} className="underline decoration-1 underline-offset-4 hover:text-sun">{s.name}</Link> <span className="font-normal text-panel-muted">{s.bright}</span></span>) : 'Không có, gọi là vô chính diệu'}</dd>
                <dt className="text-panel-muted">Tam hợp</dt><dd>{cungAt(a)}, {cungAt(b)}</dd>
                <dt className="text-panel-muted">Xung chiếu</dt><dd>{cungAt(xc)}</dd>
              </dl>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1" style={{ perspective: 1400 }} onPointerMove={tilt} onPointerLeave={() => { rx.set(0); ry.set(0) }}>
          <motion.div ref={board} style={{ rotateX: rx, rotateY: ry }} className="relative grid aspect-square w-full grid-cols-4 grid-rows-4 gap-1 sm:gap-2">
            {CHI.map((name, chi) => {
              const [col, row] = CHI_POS[chi]
              const isSel = chi === sel, lit = isSel || chi === a || chi === b || chi === xc
              return (
                <motion.button key={name} type="button" onClick={() => pick(chi)} onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) pick(chi) }} onPointerEnter={(e) => { if (e.pointerType === 'mouse') pick(chi) }}
                  aria-pressed={isSel} style={{ gridColumn: col + 1, gridRow: row + 1 }}
                  initial={false} animate={{ rotateY: dealt || still ? 0 : -100, opacity: dealt || still ? 1 : 0, scale: isSel ? 1.07 : 1 }}
                  transition={{ duration: still ? 0 : 0.6, ease: EASE, delay: 0, rotateY: { duration: still ? 0 : 0.7, ease: EASE, delay: still ? 0 : chi * 0.07 }, opacity: { duration: 0.2, delay: still ? 0 : chi * 0.07 } }}
                  className={cn('relative min-w-0 overflow-hidden rounded-[3px] text-left outline-offset-2', isSel && 'z-10 outline-3 outline-sun')}>
                  <CungArt cung={cungAt(chi)} />
                  <span aria-hidden className={cn('absolute inset-0 bg-[#1d0519] transition-opacity duration-500', lit ? 'opacity-0' : 'opacity-50')} />
                </motion.button>
              )
            })}
            <svg viewBox="0 0 4 4" aria-hidden className="pointer-events-none absolute inset-0 z-20 size-full text-sun" fill="none" stroke="currentColor" strokeLinejoin="round">
              <g fill="#fff3d0" stroke="none">{DUST.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} opacity={0.25 + (i % 5) * 0.13} />)}</g>
              <motion.path initial={false} animate={{ d: line([sel, a, b, sel]) }} transition={move} strokeWidth=".12" opacity=".16" />
              <motion.path initial={false} animate={{ d: line([sel, a, b, sel]) }} transition={move} strokeWidth=".025" fill="currentColor" fillOpacity=".14" />
              <motion.path initial={false} animate={{ d: line([sel, xc]) }} transition={move} strokeWidth=".018" strokeDasharray=".06 .05" stroke="#ffb0dc" />
              {[sel, a, b, xc].map((chi, i) => {
                const [x, y] = edge(chi), k = i ? 0.09 : 0.15
                return <motion.g key={i} initial={false} animate={{ x, y }} transition={move} style={{ transformBox: 'view-box', transformOrigin: '0 0' }}><path d={`M0 ${-k}L${k * 0.2} ${-k * 0.2}L${k} 0L${k * 0.2} ${k * 0.2}L0 ${k}L${-k * 0.2} ${k * 0.2}L${-k} 0L${-k * 0.2} ${-k * 0.2}Z`} fill={i === 3 ? '#ffb0dc' : '#fffbea'} stroke="none" /></motion.g>
              })}
            </svg>
          </motion.div>
          <p className="mt-4 text-sm text-panel-muted">Lá số ví dụ trong sách: nam, tuổi Mậu Tý.</p>
        </div>
      </Container>
    </section>
  )
}
