import { useId, useState } from 'react'
import { HANH, KHAC, SINH, khacBoi, sinhBoi, type HanhId } from '@/domain/ngu-hanh'
import { cn } from '@/lib/utils'
import { SvgButton } from '../ui/controls'
import { HanhText, Hint, InfoBox, InfoTitle, Pill, SideBySide } from '../ui/display'
import { arcPath, polar, round1 } from '../ui/geometry'

/* Theo chiều kim đồng hồ, bắt đầu từ đỉnh */
const ORDER: HanhId[] = ['hoa', 'tho', 'kim', 'thuy', 'moc']
const CX = 200, CY = 185, R = 125, NODE_R = 34
const angle = (h: HanhId) => -90 + ORDER.indexOf(h) * 72
const center = (h: HanhId) => polar(CX, CY, R, angle(h))
/* Góc chừa ra để mũi tên không đè lên nút */
const GAP = ((NODE_R + 7) / R) * (180 / Math.PI)

function khacLine(h: HanhId) {
  const [x1, y1] = center(h), [x2, y2] = center(KHAC[h])
  const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const a = NODE_R + 4, b = NODE_R + 7
  return { x1: round1(x1 + ux * a), y1: round1(y1 + uy * a), x2: round1(x2 - ux * b), y2: round1(y2 - uy * b) }
}

const Arrow = ({ id, className }: { id: string; className: string }) => (
  <marker id={id} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" className={className} /></marker>
)

/** Vòng tương sinh, tương khắc; bấm một hành để xem quan hệ */
export function NguHanh() {
  const [sel, setSel] = useState<HanhId | null>(null)
  const id = useId()
  const relClass = (from: HanhId, to: HanhId) => cn('fill-none transition-opacity', sel && (from === sel || to === sel ? 'stroke-[3.2]' : 'opacity-15'))

  return (
    <SideBySide figure={
      <svg viewBox="0 0 400 370" role="img" aria-label="Sơ đồ ngũ hành tương sinh tương khắc" className="w-full">
        <defs><Arrow id={`${id}sinh`} className="fill-jade" /><Arrow id={`${id}khac`} className="fill-bad" /></defs>
        <circle cx={CX} cy={CY} r={R} className="fill-none stroke-input [stroke-dasharray:3_5]" />
        {ORDER.map((h) => (
          <path key={h} d={arcPath(polar(CX, CY, R, angle(h) + GAP), polar(CX, CY, R, angle(h) + 72 - GAP), R)} markerEnd={`url(#${id}sinh)`} className={cn('stroke-jade stroke-[2.4]', relClass(h, SINH[h]))} />
        ))}
        {ORDER.map((h) => (
          <line key={h} {...khacLine(h)} markerEnd={`url(#${id}khac)`} className={cn('stroke-bad stroke-[1.8] [stroke-dasharray:6_5]', relClass(h, KHAC[h]))} />
        ))}
        {ORDER.map((h) => {
          const [x, y] = center(h)
          return (
            <SvgButton key={h} label={HANH[h].name} pressed={sel === h} onPress={() => setSel(h)}>
              <circle cx={x} cy={y} r={NODE_R} fill={HANH[h].color} className={cn('stroke-3 transition-colors group-hover:stroke-foreground group-focus-visible:stroke-foreground', sel === h ? 'stroke-foreground' : 'stroke-card')} />
              <text x={x} y={y + 6} textAnchor="middle" className="fill-on-color text-[17px] font-bold">{HANH[h].name}</text>
            </SvgButton>
          )
        })}
      </svg>
    }>
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-foreground/80">
        <span className="flex items-center gap-2"><i className="w-5.5 border-t-[2.5px] border-jade" />Tương sinh (vòng ngoài)</span>
        <span className="flex items-center gap-2"><i className="w-5.5 border-t-[2.5px] border-dashed border-bad" />Tương khắc (ngôi sao bên trong)</span>
      </div>
      <InfoBox>
        {sel ? (
          <>
            <InfoTitle icon={sel}>Hành <HanhText h={sel} /> <small>· {HANH[sel].nature}</small></InfoTitle>
            <ul className="space-y-1.5">
              <li><Pill tone="good">được sinh</Pill> <HanhText h={sinhBoi(sel)} /> sinh <HanhText h={sel} /></li>
              <li><Pill tone="mid">sinh ra</Pill> <HanhText h={sel} /> sinh <HanhText h={SINH[sel]} /></li>
              <li><Pill tone="warn">khắc</Pill> <HanhText h={sel} /> khắc <HanhText h={KHAC[sel]} /></li>
              <li><Pill tone="bad">bị khắc</Pill> <HanhText h={khacBoi(sel)} /> khắc <HanhText h={sel} /></li>
            </ul>
          </>
        ) : <Hint icon="hand">Bấm vào một hành để xem nó sinh – khắc với hành nào.</Hint>}
      </InfoBox>
    </SideBySide>
  )
}
