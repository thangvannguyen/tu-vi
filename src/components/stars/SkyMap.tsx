/* Bản đồ trời: 111 sao xếp thành các vòng quanh Tử Vi, càng quan trọng càng gần tâm và càng to.
   Rê chuột hay chạm thì chọn sao gần nhất và nối với các sao cùng bộ. Sao không khớp bộ lọc thì mờ đi.
   Chỉ để ngắm và mở nhanh; danh sách bên dưới có đủ các sao cho bàn phím và trình đọc màn hình. */
import { useMemo, useRef } from 'react'
import { useNavigate } from 'react-router'
import { STARS, type Star, type StarCat } from '@/data/stars'
import { cn } from '@/lib/utils'
import { glowOf, kinOf, shortName } from './star-kin'

const RINGS: { cats: StarCat[]; r: number; size: number; turn: number }[] = [
  { cats: ['chinh'], r: 78, size: 9.5, turn: 0 },
  { cats: ['tq'], r: 128, size: 6.8, turn: 9 },
  { cats: ['ti'], r: 178, size: 5, turn: 3 },
  { cats: ['vong'], r: 225, size: 4.2, turn: 7 },
  { cats: ['phu', 'tt'], r: 270, size: 3.8, turn: 0 },
]
interface Spot { star: Star; x: number; y: number; size: number }
const SPOTS: Spot[] = RINGS.flatMap(({ cats, r, size, turn }) => {
  const stars = STARS.filter((s) => cats.includes(s.cat) && s.id !== 'tu-vi')
  return stars.map((star, i) => {
    const a = ((i * 360) / stars.length + turn - 90) * (Math.PI / 180), k = r + ((i * 7) % 5 - 2) * 3
    return { star, x: k * Math.cos(a), y: k * Math.sin(a), size }
  })
})
SPOTS.unshift({ star: STARS[0], x: 0, y: 0, size: 17 })
const AT = new Map(SPOTS.map((p) => [p.star.id, p]))

/** Bốn cánh nhọn như ánh sao */
const ray = (r: number) => `M0 ${-r}Q${r * 0.12} ${-r * 0.12} ${r} 0Q${r * 0.12} ${r * 0.12} 0 ${r}Q${-r * 0.12} ${r * 0.12} ${-r} 0Q${-r * 0.12} ${-r * 0.12} 0 ${-r}Z`

export function SkyMap({ active, onActive, shown, className }: { active: Star; onActive: (s: Star) => void; shown: Set<string>; className?: string }) {
  const svg = useRef<SVGSVGElement>(null), nav = useNavigate(), touch = useRef(false)
  const kin = useMemo(() => new Set(kinOf(active).stars.map((s) => s.id)), [active])
  const near = (e: React.PointerEvent | React.MouseEvent) => {
    const r = svg.current!.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * 600 - 300, y = ((e.clientY - r.top) / r.height) * 600 - 300
    let best: Spot | null = null, far = 34
    for (const p of SPOTS) { if (!shown.has(p.star.id)) continue; const d = Math.hypot(p.x - x, p.y - y); if (d < far) { far = d; best = p } }
    return best?.star
  }
  const pick = (e: React.PointerEvent | React.MouseEvent) => { const s = near(e); if (s) onActive(s); return s }
  const me = AT.get(active.id)!, center = active.id === 'tu-vi', left = me.x > 0
  return (
    <svg ref={svg} viewBox="-300 -300 600 600" aria-hidden className={cn('sky-map w-full cursor-pointer select-none', className)}
      onPointerDown={(e) => { touch.current = e.pointerType !== 'mouse' }}
      onPointerMove={(e) => { if (e.pointerType === 'mouse') pick(e) }}
      onClick={(e) => { const s = pick(e); if (s && !touch.current) nav(`/tra-cuu/${s.id}`) }}>
      {RINGS.map(({ r }) => <circle key={r} r={r} fill="none" stroke="#fff3d0" strokeOpacity=".13" />)}
      <g stroke="#ffc928" strokeOpacity=".55" strokeWidth="1.3">
        {[...kin].filter((id) => id !== active.id && shown.has(id)).map((id) => { const p = AT.get(id)!; return <line key={id} x1={me.x} y1={me.y} x2={p.x} y2={p.y} /> })}
      </g>
      {SPOTS.map(({ star, x, y, size }, i) => {
        const on = star.id === active.id, mate = kin.has(star.id), show = shown.has(star.id)
        return (
          <g key={star.id} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} fill={glowOf(star)} opacity={show ? 1 : 0.13} className="transition-opacity duration-300">
            {size > 6 || on || mate ? <path d={ray(size * (on ? 2.3 : 1.7))} className="sky-ray" style={{ animationDelay: `${-(i % 9) * 0.7}s` }} /> : null}
            <circle r={on ? size * 1.15 : size * 0.72} />
          </g>
        )
      })}
      <circle cx={me.x} cy={me.y} r={me.size + 11} fill="none" stroke="#fff" strokeWidth="1.6" />
      <text x={center ? 0 : me.x + (left ? -1 : 1) * (me.size + 18)} y={center ? 50 : me.y + 6} textAnchor={center ? 'middle' : left ? 'end' : 'start'} fill="#fff" stroke="#1d0519" strokeWidth="6" paintOrder="stroke" className="font-heading text-[21px] font-bold">{shortName(active)}</text>
    </svg>
  )
}
