import { IconGlyph, type IconName } from '@/components/icons'
import { arcPath, polar } from '../ui/geometry'

const NODES: { title: string; sub: string; icon: IconName }[] = [
  { title: 'Thân – Khẩu – Ý', sub: 'việc làm, lời nói, ý nghĩ', icon: 'hand' },
  { title: 'Gieo nhân', sub: 'thiện hay bất thiện', icon: 'seed' },
  { title: 'Tàng thức', sub: 'cất giữ như hạt giống', icon: 'brain' },
  { title: 'Đủ duyên', sub: 'hạt giống nảy mầm', icon: 'hourglass' },
  { title: 'Trổ quả', sub: 'hoàn cảnh, vận mệnh', icon: 'star' },
]
const CX = 200, CY = 175, R = 125
const angle = (i: number) => -90 + i * 72

/** Vòng nhân quả 5 chặng */
export function CauseCycle() {
  return (
    <svg viewBox="0 0 400 350" role="img" aria-label="Vòng nhân quả" className="mx-auto w-full max-w-xl" textAnchor="middle">
      <defs>
        <marker id="cause-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" className="fill-gold" /></marker>
      </defs>
      {NODES.map((n, i) => (
        <path key={n.title} d={arcPath(polar(CX, CY, R, angle(i) + 17), polar(CX, CY, R, angle(i + 1) - 17), R)} markerEnd="url(#cause-arrow)" className="fill-none stroke-primary stroke-2 [stroke-dasharray:4_4]" />
      ))}
      {NODES.map((n, i) => (
        <g key={n.title} transform={`translate(${polar(CX, CY, R, angle(i)).join(' ')})`}>
          <circle r="30" className="fill-panel stroke-sun stroke-2" />
          <IconGlyph name={n.icon} transform="translate(-11 -11) scale(.92)" className="text-white" />
          <text y={i === 0 ? -49 : 46} className="fill-foreground text-[14px] font-bold">{n.title}</text>
          <text y={i === 0 ? -36 : 59} className="fill-muted-foreground text-[10.5px]">{n.sub}</text>
        </g>
      ))}
      <g className="fill-primary text-[22px] font-bold"><text x={CX} y={CY - 4}>NHÂN</text><text x={CX} y={CY + 20}>QUẢ</text></g>
    </svg>
  )
}
