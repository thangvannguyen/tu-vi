/* Chọn năm sinh: hai vòng Can (10) và Chi (12) xoay như ổ khóa số, khớp nhau ở kim chỉ. Cả mảng nền đổi theo hành của bản mệnh */
import { motion, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Container } from '@/components/common'
import { Icon } from '@/components/icons'
import { BIRTH_YEARS, CAN, tetOf, THIS_YEAR, yearInfo } from '@/domain/can-chi'
import { CHI, tamHop } from '@/domain/dia-chi'
import { hanhName, type HanhId } from '@/domain/ngu-hanh'
import { useWide } from '@/lib/use-wide'
import { cn } from '@/lib/utils'
import { ConGiap } from './con-giap'

const FLOOD: Record<HanhId, string> = { kim: '#5a5568', thuy: '#1c4a85', moc: '#1f6540', hoa: '#ad2c1a', tho: '#86560a' }
const CON = ['chuột', 'trâu', 'hổ', 'mèo', 'rồng', 'rắn', 'ngựa', 'dê', 'khỉ', 'gà', 'chó', 'lợn']
const FIELD = 'h-12 rounded border-2 border-white/45 bg-black/20 px-3 text-lg font-semibold text-white outline-none hover:border-white focus-visible:border-sun focus-visible:ring-3 focus-visible:ring-sun/50 [&>option]:bg-white [&>option]:text-black'

/** Vị trí trên vòng, tính theo % của khung */
const spot = (r: number, deg: number) => ({ left: `${50 + r * Math.cos((deg * Math.PI) / 180)}%`, top: `${50 + r * Math.sin((deg * Math.PI) / 180)}%` })

export function YearWheel() {
  const [year, setYear] = useState(THIS_YEAR), y = yearInfo(year), tet = tetOf(year)
  const still = useReducedMotion(), base = useWide() ? 180 : -90
  // Mỗi năm Chi nhích 30°, Can nhích 36°: đúng cách 60 hoa giáp ghép với nhau
  const chiTo = base - (year - 4) * 30, canTo = base - (year - 4) * 36
  const spring = { stiffness: 38, damping: 13 }
  const chi = useSpring(chiTo, spring), can = useSpring(canTo, spring)
  const chiBack = useTransform(chi, (v) => -v), canBack = useTransform(can, (v) => -v)
  useEffect(() => { if (still) { chi.jump(chiTo); can.jump(canTo) } else { chi.set(chiTo); can.set(canTo) } }, [chi, can, chiTo, canTo, still])
  const th = tamHop(y.chi)

  return (
    <section className="relative overflow-hidden text-white transition-colors duration-1000" style={{ background: FLOOD[y.hanh] }}>
      <Container className="relative grid gap-y-6 pt-11 sm:pt-14 md:min-h-[34rem] md:grid-cols-2 md:content-center md:py-12 lg:min-h-[min(48rem,max(36rem,calc(100svh-3.5rem)))]">
        <div className="relative z-10">
          <h2 className="text-3xl leading-[1.08] font-bold text-balance sm:text-4xl">Bạn sinh năm nào?</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <label className="text-sm"><span className="mb-1.5 block font-medium">Năm sinh (dương lịch)</span>
              <select className={cn(FIELD, 'w-40')} value={year} onChange={(e) => setYear(Number(e.target.value))}>{BIRTH_YEARS.map((v) => <option key={v}>{v}</option>)}</select>
            </label>
          </div>
          <div aria-live="polite" className="mt-6 wide:mt-12">
            <p className="text-lg font-medium">Tuổi con {CON[y.chi]}</p>
            <motion.p key={y.name} initial={still ? false : { y: 26, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 }} className="mt-2 font-heading text-[clamp(3.5rem,7vw,8.5rem)] leading-[1.1] font-extrabold whitespace-nowrap">{y.name}</motion.p>
            <p className="mt-2 text-lg leading-snug wide:text-xl font-semibold">Mệnh {hanhName(y.hanh)}, {y.napAm}</p>
            <p className="mt-1.5 max-w-md leading-relaxed">Nghĩa là “{y.napAmMeaning.toLowerCase()}”. Hợp với tuổi {th.slice(1).map((c) => CHI[c]).join(' và ')}.</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85">Riêng người sinh trước Tết, ngày {tet.day}/{tet.month}/{year}, vẫn là tuổi {yearInfo(year - 1).name}.</p>
            <Link to="/cong-cu/can-chi" className="mt-5 inline-block py-1 font-semibold underline decoration-1 underline-offset-4 hover:decoration-2">Xem bảng 60 năm</Link>
          </div>
        </div>
      </Container>

      <div aria-hidden className="relative mx-auto -mb-[38%] aspect-square w-[118%] max-w-[46rem] max-md:left-1/2 max-md:mt-8 max-md:-translate-x-1/2 md:absolute md:top-1/2 md:left-[52%] md:mb-0 md:w-[36rem] md:-translate-y-1/2 lg:left-[max(50%,31rem)] lg:w-[max(52vw,44rem)] lg:max-w-[60rem] wide:w-[58vw]">
        <div className="absolute inset-0 rounded-full border-2 border-white/40 bg-black/15" />
        <div className="absolute inset-[24%] rounded-full border-2 border-white/40 bg-black/20" />
        <div className="absolute inset-[37.500%] grid place-items-center rounded-full bg-white"><span style={{ color: FLOOD[y.hanh] }} className="transition-colors duration-1000"><Icon name={y.hanh} className="size-[clamp(3rem,7vw,6rem)]" /></span></div>
        {/* Vòng Chi */}
        <motion.div style={{ rotate: chi }} className="absolute inset-0">
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" fill="none" stroke="#fff"><path d={CHI.map((_, i) => { const a = ((i + 0.5) * Math.PI) / 6; return `M${50 + 26 * Math.cos(a)} ${50 + 26 * Math.sin(a)}L${50 + 50 * Math.cos(a)} ${50 + 50 * Math.sin(a)}` }).join('')} strokeWidth=".15" opacity=".5" /></svg>
          {CHI.map((name, i) => (
            <div key={name} className="absolute w-[15%] -translate-1/2" style={spot(38.5, i * 30)}>
              <motion.div style={{ rotate: chiBack }}>
                <div className={cn('transition-[scale,opacity] duration-700', i === y.chi ? 'scale-96 lg:scale-108' : th.includes(i) ? 'scale-90 lg:scale-100' : 'scale-80 lg:scale-86')}>
                  <ConGiap chi={i} className={cn('block w-full ring-white transition-shadow duration-500', i === y.chi ? 'ring-4 lg:ring-6' : 'ring-2 lg:ring-3')} />
                  <p className={cn('text-center font-heading text-[clamp(.8rem,1.5vw,1.3rem)] leading-none font-bold', i === y.chi ? 'mt-2 lg:mt-1' : 'mt-1.5')}>{name}</p>
                </div>
              </motion.div>
            </div>
          ))}
        </motion.div>
        {/* Vòng Can */}
        <motion.div style={{ rotate: can }} className="absolute inset-0">
          {CAN.map((name, i) => <div key={name} className="absolute -translate-1/2" style={spot(19, i * 36)}><motion.p style={{ rotate: canBack }} className={cn('font-heading text-[clamp(.75rem,1.4vw,1.25rem)] leading-none font-bold transition-[scale,color,opacity] duration-500', i === y.can ? 'scale-150 text-sun' : 'opacity-60')}>{name}</motion.p></div>)}
        </motion.div>
        {/* Kim chỉ */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full"><path d="M3 -1.8L-1.200 0L3 1.800Z" fill="#ffc928" transform={`translate(50 50) rotate(${base}) translate(47 0)`} /></svg>
      </div>
    </section>
  )
}
