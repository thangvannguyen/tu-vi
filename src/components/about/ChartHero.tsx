/* Đầu trang: nhập ngày giờ sinh là thấy lá số của mình; đổi một dữ kiện thì các sao bay sang chỗ mới */
import { LayoutGroup, motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Container } from '@/components/common'
import { ConGiap } from '@/components/home/con-giap'
import { Sign } from '@/components/stars/Sign'
import { glowOf } from '@/components/stars/star-kin'
import { CHINH, type ChinhTinh } from '@/data/stars'
import { CHI, CHI_POS } from '@/domain/dia-chi'
import { cungAt } from '@/domain/la-so'
import { hanhName } from '@/domain/ngu-hanh'
import { cn } from '@/lib/utils'
import { HOURS, MONTHS, YEARS, daysIn, type BirthChart } from './birth'

/** Lá số ghi tên gọn; từ điển ghi "Thái Âm (Nguyệt)" nên so phần đầu tên */
const starOf = (name: string) => CHINH.find((s) => s.name.startsWith(name))!
const FIELD = 'h-12 w-full min-w-0 rounded border border-white/35 bg-[#35102d] px-1.5 text-base sm:px-2.5 font-semibold text-white outline-none transition-colors hover:border-white focus-visible:border-sun focus-visible:ring-3 focus-visible:ring-sun/40'

function Pick({ label, value, options, onChange, className }: { label: string; value: number; options: readonly (readonly [number, string])[]; onChange: (v: number) => void; className?: string }) {
  return (
    <label className={className}>
      <span className="mb-1.5 block text-sm text-panel-muted">{label}</span>
      <select value={value} onChange={(e) => onChange(Number(e.target.value))} className={FIELD}>{options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
    </label>
  )
}

function StarChip({ star: s, still }: { star: ChinhTinh; still: boolean }) {
  return (
    <motion.span layoutId={s.id} transition={still ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 16 }} className="relative z-10 flex w-fit items-center gap-[clamp(.125rem,1vw,.25rem)] sm:gap-2 lg:max-xl:gap-1.5">
      <span style={{ color: glowOf(s), '--card': '#2f0e29' } as React.CSSProperties} className="shrink-0"><Sign star={s} className="size-[clamp(.6875rem,3.6vw,1rem)] sm:size-5.5 lg:max-xl:size-4.5" /></span>
      <span className="text-[clamp(9.5px,2.9vw,12px)] leading-tight font-medium tracking-tight whitespace-nowrap sm:tracking-normal sm:text-[calc(.9375rem/var(--k))] lg:max-xl:text-sm">{s.name.replace(/ \(.*\)/, '')}</span>
    </motion.span>
  )
}

export function ChartHero({ chart, children }: { chart: BirthChart; children: ReactNode }) {
  const { v, set, lunar, laSo, oldClock, isNow } = chart, still = !!useReducedMotion(), b = laSo.birth
  return (
    <section className="overflow-hidden bg-[#1d0519] text-panel-foreground">
      <Container className="grid items-center gap-x-14 gap-y-8 py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] wide:py-12">
        <div>
          {children}
          <p className="mt-7 font-semibold">Ngày sinh dương lịch</p>
          <div role="group" aria-label="Ngày giờ sinh dương lịch" className="mt-2.5 grid max-w-lg grid-cols-[1fr_1.5fr_1.2fr] gap-x-2 gap-y-3">
            <Pick label="Ngày" value={v.d} options={Array.from({ length: daysIn(v.m, v.y) }, (_, i) => [i + 1, String(i + 1)] as const)} onChange={(d) => set({ d })} />
            <Pick label="Tháng" value={v.m} options={MONTHS} onChange={(m) => set({ m })} />
            <Pick label="Năm" value={v.y} options={YEARS} onChange={(y) => set({ y })} />
            <Pick label="Giờ sinh" value={v.gio} options={HOURS} onChange={(gio) => set({ gio })} className="col-span-2" />
            <div role="group" aria-label="Giới tính">
              <span className="mb-1.5 block text-sm text-panel-muted">Giới tính</span>
              <div className="grid h-12 grid-cols-2 overflow-hidden rounded border border-white/35">
                {([['nu', 'Nữ'], ['nam', 'Nam']] as const).map(([k, t]) => <button key={k} type="button" aria-pressed={v.sex === k} onClick={() => set({ sex: k })} className={cn('font-semibold transition-colors focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-sun', v.sex === k ? 'bg-sun text-sun-foreground' : 'hover:bg-white/14')}>{t}</button>)}
              </div>
            </div>
          </div>
          {isNow && <p className="mt-4 max-w-lg font-semibold text-sun">Đang xem lá số của giờ này, hôm nay. Chọn ngày giờ sinh để xem lá số của bạn.</p>}
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-panel-muted">
            Âm lịch: <b className="text-panel-foreground">ngày {lunar.day} tháng {lunar.month}{lunar.leap && ' nhuận'} năm {b.name}</b>. Ngày sinh chỉ dùng ngay trên máy bạn, không lưu và không gửi đi đâu.
            {oldClock && <> Sinh năm này có thể phải <Link to="/cong-cu/doi-gio" className="font-semibold text-sun underline underline-offset-4">đổi giờ sinh</Link> vì Việt Nam từng đổi múi giờ.</>}
          </p>
        </div>

        <LayoutGroup>
          <div role="group" aria-label={`Lá số ${b.name}`} className="grid grid-cols-4 grid-rows-[repeat(4,minmax(4.75rem,auto))] gap-px bg-[#6b3a5e] p-px max-sm:-mx-4 max-sm:px-0 sm:aspect-[4/3] lg:max-xl:aspect-[6/5] sm:w-full sm:grid-rows-4 lg:max-w-[44rem] lg:justify-self-end">
            {CHI.map((chi, i) => {
              const [c, r] = CHI_POS[i], menh = i === laSo.menh
              return (
                <div key={chi} style={{ gridColumn: c + 1, gridRow: r + 1 }} className={cn('flex min-w-0 flex-col bg-[#2f0e29] px-[clamp(.1875rem,1.6vw,.5rem)] py-2 sm:p-3.5 lg:max-xl:p-2.5', menh && 'z-[1] outline-3 outline-sun max-sm:-outline-offset-3')}>
                  <p className={cn('font-heading text-xs leading-tight font-bold whitespace-nowrap sm:text-base', menh ? 'text-sun' : 'text-[#c9a3b9]')}>{cungAt(i, laSo.menh).name}</p>
                  <div className="mt-1.5 grid content-start gap-1 sm:mt-2.5 sm:gap-2">{laSo.palaces[i].chinh.map((n) => <StarChip key={n} star={starOf(n)} still={still} />)}</div>
                </div>
              )
            })}
            <div className="col-span-2 col-start-2 row-span-2 row-start-2 flex flex-col items-center justify-center bg-[#fff6dc] p-2 text-center text-[#2b0a24]" aria-live="polite">
              <motion.span key={b.chi} initial={still ? false : { scale: 0.6, rotate: -12 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 12 }}><ConGiap chi={b.chi} className="size-16 sm:size-28 lg:max-xl:size-22" /></motion.span>
              <p className="mt-1 font-heading text-2xl leading-none font-extrabold sm:mt-3 sm:text-5xl lg:max-xl:mt-2 lg:max-xl:text-4xl">{b.name}</p>
              <p className="mt-1 text-xs font-semibold sm:mt-2 sm:text-base">Mệnh {hanhName(b.hanh)}, {b.napAm}</p>
              <p className="text-xs sm:text-base">{laSo.cuc.name}</p>
            </div>
          </div>
        </LayoutGroup>
      </Container>
    </section>
  )
}
