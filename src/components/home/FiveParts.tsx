/* Hai phần trời cho rủ xuống từ mép trên, ba phần do mình mọc lên từ mép dưới */
import { motion, useInView, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router'
import { Container } from '@/components/common'
import { cn } from '@/lib/utils'

const FIVE = [
  { n: 'Nhất', t: 'Mệnh', x: 'Tính cách, phúc phần mang theo khi sinh ra.', at: 'max-lg:col-span-3 h-44 lg:col-start-1 lg:h-[64%]', troi: true },
  { n: 'Nhì', t: 'Vận', x: 'Từng chặng 10 năm thuận hay nghịch.', at: 'max-lg:col-span-3 h-38 lg:col-start-2 lg:h-[50%]', troi: true },
  { n: 'Tam', t: 'Phong thủy', x: 'Nơi ở sạch, sáng, thông thoáng.', at: 'max-lg:col-span-2 h-44 lg:col-start-3 lg:h-[44%]' },
  { n: 'Tứ', t: 'Âm đức', x: 'Phúc tích từ việc thiện mỗi ngày.', at: 'max-lg:col-span-2 h-50 lg:col-start-4 lg:h-[53%]' },
  { n: 'Ngũ', t: 'Độc thư', x: 'Học hỏi, rèn kỹ năng và tư duy.', at: 'max-lg:col-span-2 h-56 lg:col-start-5 lg:h-[62%]' },
]
const DUST = Array.from({ length: 26 }, (_, i) => [(i * 37) % 97, (i * i * 13 + i * 29) % 92, 0.4 + (i % 4) * 0.28])

export function FiveParts() {
  const ref = useRef<HTMLElement>(null), seen = useInView(ref, { amount: 0.3, once: true }), still = useReducedMotion()
  return (
    <section ref={ref} className="overflow-hidden bg-sun text-sun-foreground">
      <Container className="grid grid-cols-6 gap-x-2 sm:gap-x-4 lg:h-[min(46rem,max(32rem,calc(100svh-6rem)))] lg:grid-cols-5 lg:grid-rows-1">
        <div className="col-span-6 row-start-2 pt-10 lg:col-span-3 lg:col-start-3 lg:row-start-1 lg:pt-11 wide:pt-16">
          <h2 className="text-[clamp(2rem,4vw,4.25rem)] leading-[1.04] font-extrabold">Hai phần trời cho,<br />ba phần do mình</h2>
        </div>
        <ol className="contents">
          {FIVE.map((f, i) => (
            <motion.li key={f.t} initial={false} animate={{ y: seen || still ? 0 : f.troi ? '-102%' : '102%' }} transition={{ duration: still ? 0 : 0.95, ease: [0.22, 1, 0.36, 1], delay: still ? 0 : i * 0.13 }}
              className={cn('relative flex flex-col overflow-hidden p-3 sm:p-5', f.at, f.troi ? 'row-start-1 justify-end self-start rounded-b-[3px] bg-[#1d0519] text-panel-foreground' : 'row-start-4 self-end rounded-t-[3px] bg-[#fff6dc] text-[#2b0a24] lg:row-start-1')}>
              {f.troi && <svg viewBox="0 0 100 160" preserveAspectRatio="xMidYMin slice" aria-hidden className="absolute inset-0 size-full">{DUST.map(([x, y, r], k) => <circle key={k} className={y > 38 ? 'max-lg:hidden' : undefined} cx={(x + i * 41) % 100} cy={y} r={r} fill={k % 5 ? '#fff3d0' : '#ffc928'} opacity={0.35 + (k % 3) * 0.3} />)}</svg>}
              <p className="relative text-sm font-medium">{f.n}</p>
              <p className="relative mt-1 font-heading text-[clamp(1.35rem,2.5vw,2.9rem)] leading-[1.04] font-extrabold">{f.t}</p>
              <p className="relative mt-2 text-sm leading-relaxed lg:text-base">{f.x}</p>
            </motion.li>
          ))}
        </ol>
        <p className="col-span-6 row-start-3 mt-4 mb-10 max-w-xl leading-relaxed lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:mb-12 lg:max-w-sm lg:self-end">Lá số cho thấy rõ hai điều đầu, để biết mình đang cầm gì trong tay và dồn sức vào ba điều sau. <Link to="/hoc/nhap-mon/giai-phap-cai-so-toan-dien" className="font-semibold underline underline-offset-4">Đọc bài về cải số</Link></p>
      </Container>
    </section>
  )
}
