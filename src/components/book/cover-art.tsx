/* Hình bìa ba quyển, khung 300 × 400. Nét vẽ dùng màu mực của bìa (currentColor), điểm nhấn dùng --hot */
import { CHI, CHI_POS } from '@/domain/dia-chi'

const pt = (cx: number, cy: number, r: number, deg: number) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)] as const
const n = (x: number) => x.toFixed(1)
const rays = (cx: number, cy: number, r1: number, r2: number, count: number, off = 0) =>
  Array.from({ length: count }, (_, i) => { const a = off + (i * 360) / count, [x1, y1] = pt(cx, cy, r1, a), [x2, y2] = pt(cx, cy, r2, a); return `M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}` }).join('')

/** Tờ lá số: 12 ô, cung Mệnh sáng, tam giác tam hợp và đường xung chiếu */
function Board() {
  const X = 56, Y = 200, S = 59, cell = (chi: number) => CHI_POS[chi].map((v, i) => (i ? Y : X) + v * S)
  const lit = [3, 7, 11]
  return (
    <g>
      {CHI.map((c, i) => {
        const [x, y] = cell(i)
        return (
          <g key={c}>
            <rect x={x} y={y} width={S} height={S} fill={i === 3 ? 'var(--hot)' : lit.includes(i) ? 'currentColor' : 'none'} fillOpacity={i === 3 ? 1 : 0.2} stroke="currentColor" strokeWidth="1.6" />
            <text x={x + 7} y={y + 17} fontSize="12" fontWeight="600" fill={i === 3 ? 'var(--cover)' : 'currentColor'} className="font-heading">{c}</text>
          </g>
        )
      })}
      <path d={`M${X + S} ${Y + S * 2.5}L${X + S * 2.5} ${Y + S}L${X + S * 3} ${Y + S * 3}Z`} fill="var(--hot)" stroke="var(--hot)" strokeWidth="3" strokeLinejoin="round" />
      <path d={`M${X + S} ${Y + S * 2.5}L${X + S * 3} ${Y + S * 1.5}`} stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" />
    </g>
  )
}

/** Bắc Đẩu quay quanh Bắc Cực, vệt sao thành vòng */
function Dipper() {
  const cx = 262, cy = 372
  const s = [[58, 262], [66, 316], [119, 322], [130, 276], [168, 256], [199, 236], [246, 222]]
  const poly = (o: number[]) => 'M' + o.map((i) => s[i].join(' ')).join('L')
  return (
    <g fill="none" stroke="currentColor">
      {[34, 62, 90, 118, 146, 174, 202, 230].map((r, i) => <circle key={r} cx={cx} cy={cy} r={r} strokeWidth={i % 3 ? 1 : 2} strokeDasharray={`${r * (0.7 + (i % 3) * 0.35)} ${r * 0.16}`} transform={`rotate(${i * 47} ${cx} ${cy})`} opacity=".5" />)}
      <path d={`M${s[1].join(' ')}L${s[0].join(' ')}`} />
      <path d={poly([3, 0, 1, 2, 3, 4, 5, 6])} strokeWidth="4" strokeLinejoin="round" />
      {s.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 3 ? 7 : 10.5} fill="var(--hot)" stroke="var(--cover)" strokeWidth="3.5" />)}
      <path d={`M${cx} ${cy - 22}L${cx + 6} ${cy - 6}L${cx + 22} ${cy}L${cx + 6} ${cy + 6}L${cx} ${cy + 22}L${cx - 6} ${cy + 6}L${cx - 22} ${cy}L${cx - 6} ${cy - 6}Z`} fill="var(--hot)" stroke="none" />
    </g>
  )
}

/** La bàn: bát quái, 12 Chi, 28 tú, vạch độ. Hào dưới cùng nằm sát tâm */
const QUAI = [[1, 1, 1], [1, 1, 0], [0, 1, 0], [1, 0, 0], [0, 0, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1]]
function Compass() {
  const cx = 180, cy = 352
  return (
    <g fill="none" stroke="currentColor">
      <circle cx={cx} cy={cy} r="150" strokeWidth="3" />
      <path d={rays(cx, cy, 140, 150, 120)} strokeWidth="1" />
      <circle cx={cx} cy={cy} r="140" strokeWidth="1" />
      <path d={rays(cx, cy, 120, 140, 28)} strokeWidth="1" opacity=".8" />
      {Array.from({ length: 28 }, (_, i) => { const [x, y] = pt(cx, cy, 130, (i + 0.5) * (360 / 28)); return <circle key={i} cx={n(x)} cy={n(y)} r={i % 7 ? 2 : 4} fill={i % 7 ? 'currentColor' : 'var(--hot)'} stroke="none" /> })}
      <circle cx={cx} cy={cy} r="120" strokeWidth="2" />
      <path d={rays(cx, cy, 88, 120, 12, 15)} strokeWidth="1.2" />
      {CHI.map((c, i) => {
        const a = 90 + i * 30, [x, y] = pt(cx, cy, 104, a)
        return <text key={c} x={n(x)} y={n(y)} fontSize="15" fontWeight="700" textAnchor="middle" dominantBaseline="central" fill={i === 6 ? 'var(--hot)' : 'currentColor'} stroke="none" transform={`rotate(${a + 90} ${n(x)} ${n(y)})`} className="font-heading">{c}</text>
      })}
      <circle cx={cx} cy={cy} r="88" strokeWidth="2" />
      {QUAI.map((q, i) => (
        <g key={i} transform={`rotate(${i * 45} ${cx} ${cy})`} strokeWidth="4.2">
          {q.map((yang, j) => { const y = cy - 54 - j * 9; return <path key={j} d={yang ? `M${cx - 15} ${y}h30` : `M${cx - 15} ${y}h12m6 0h12`} /> })}
        </g>
      ))}
      <circle cx={cx} cy={cy} r="42" strokeWidth="2" />
      <path d={`M${cx} ${cy - 40}L${cx + 8} ${cy}H${cx - 8}Z`} fill="var(--hot)" stroke="none" />
      <path d={`M${cx} ${cy + 40}L${cx + 8} ${cy}H${cx - 8}Z`} fill="currentColor" stroke="none" />
      <circle cx={cx} cy={cy} r="5" fill="var(--cover)" stroke="currentColor" strokeWidth="2" />
    </g>
  )
}

const ART: Record<string, () => React.JSX.Element> = { 'nhap-mon': Board, 'can-ban': Dipper, 'chuyen-sau': Compass }
export function CoverArt({ cid }: { cid: string }) {
  const Art = ART[cid]
  return Art ? <svg viewBox="0 0 300 400" className="absolute inset-0 size-full"><Art /></svg> : null
}
