/* Đồng hồ 12 con giáp chạy theo giờ trên máy người xem: Tý ở đỉnh (nửa đêm), Ngọ ở đáy (giữa trưa) */
import { ConGiap } from '@/components/home/con-giap'
import { CHI, GIO, hourToChi } from '@/domain/dia-chi'
import { cn } from '@/lib/utils'

const at = (r: number, deg: number) => [50 + r * Math.sin((deg * Math.PI) / 180), 50 - r * Math.cos((deg * Math.PI) / 180)]
const pad = (n: number) => String(n).padStart(2, '0')

export function NowClock({ now, className }: { now: Date; className?: string }) {
  const h = now.getHours(), m = now.getMinutes(), chi = hourToChi(h, m), deg = (h + m / 60) * 15
  const [a, b] = [at(27, 90), at(27, 270)]
  return (
    <div role="img" aria-label={`${pad(h)}:${pad(m)}, giờ ${CHI[chi]}, ${GIO[chi].text}`} className={cn('relative aspect-square', className)}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
        <circle cx="50" cy="50" r="49" fill="#35102d" />
        {/* Vành trong: nửa đêm phía trên, nửa ngày phía dưới */}
        <path d={`M${b}A27 27 0 0 1 ${a}`} fill="none" stroke="#7d5a9e" strokeWidth="3" /><path d={`M${a}A27 27 0 0 1 ${b}`} fill="none" stroke="#ffc928" strokeWidth="3" />
        {CHI.map((c, i) => { const [x, y] = at(27, i * 30 + 15); return <circle key={c} cx={x} cy={y} r=".9" fill="#1d0519" /> })}
        <g transform={`rotate(${deg} 50 50)`}><path d="M50 25.500L53.500 32H46.500Z" fill="#fff" /></g>
      </svg>
      {CHI.map((c, i) => {
        const [x, y] = at(39, i * 30), on = i === chi
        return <div key={c} style={{ left: `${x}%`, top: `${y}%` }} className={cn('absolute w-[15%] -translate-1/2 rounded-full transition-[scale,opacity] duration-500', on ? 'z-10 scale-140 ring-4 ring-sun' : 'opacity-85')}><ConGiap chi={i} className="block w-full" /></div>
      })}
      <div className="absolute inset-[27%] flex flex-col items-center justify-center text-center text-white">
        <p className="font-heading text-[clamp(2.5rem,9.5vw,4.5rem)] leading-none font-extrabold tabular-nums lg:text-[clamp(3rem,5vw,4.5rem)]">{pad(h)}:{pad(m)}</p>
        <p className="mt-1 text-sm font-medium text-panel-muted sm:text-base">{h < 6 || h >= 18 ? 'Ban đêm' : 'Ban ngày'}</p>
      </div>
    </div>
  )
}
