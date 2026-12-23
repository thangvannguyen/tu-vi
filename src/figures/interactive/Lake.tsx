import { useState } from 'react'
import { RangeField, Segmented } from '../ui/controls'
import { InfoBox, Muted, SideBySide } from '../ui/display'
import { round1 } from '../ui/geometry'

const FREQUENCIES: [timesPerYear: number, label: string][] = [[0, 'Không làm'], [12, 'Mỗi tháng 1 lần'], [52, 'Mỗi tuần 1 lần'], [365, 'Mỗi ngày']]
/* Mỗi ký đường làm hồ bớt mặn bấy nhiêu điểm */
const SWEETEN = 0.0105
const MAX_YEARS = 40
const CHART = { x: 40, y: 200, w: 290, h: 38 }

/* Mặn: xám đục → ngọt: xanh trong */
function waterColor(salt: number) {
  const t = Math.min(1, salt / 100), mix = (a: number, b: number) => Math.round(a + (b - a) * t)
  return `rgb(${mix(70, 128)},${mix(170, 132)},${mix(190, 120)})`
}
function verdict(drop: number, left: number) {
  if (drop < 4) return 'Gần như không thay đổi — làm phúc quá ít thì chưa đủ để cải số.'
  if (drop < 15) return 'Có thay đổi, nhưng còn chậm.'
  if (left < 15) return 'Hồ đã ngọt hẳn — tích phúc đều đặn, bền bỉ làm thay đổi vận mệnh rõ rệt.'
  return 'Hồ bớt mặn rõ ràng. Cứ đều đặn như vậy, nước sẽ ngày càng ngọt.'
}

/** Mô phỏng: làm việc thiện như bỏ đường vào hồ nước mặn */
export function Lake() {
  const [initial, setInitial] = useState(70)
  const [freq, setFreq] = useState(12)
  const [years, setYears] = useState(20)
  const saltAt = (year: number) => Math.max(0, initial - freq * year * SWEETEN)
  const left = saltAt(years), drop = initial - left

  const { x, y, w, h } = CHART
  const point = (year: number) => [round1(x + (year / MAX_YEARS) * w), round1(y + h - (saltAt(year) / 100) * h)] as const
  const [dotX, dotY] = point(years)

  return (
    <SideBySide figure={
      <svg viewBox="0 0 360 252" role="img" aria-label="Mô phỏng hồ nước" className="w-full">
        <path d="M20 95 Q180 70 340 95 L320 170 Q180 200 40 170z" className="fill-tho/25 stroke-tho" />
        <path d="M34 100 Q180 80 326 100 L310 162 Q180 188 50 162z" fill={waterColor(left)} className="transition-[fill] duration-400" />
        <path d="M70 120 q14 -6 28 0 t28 0M200 135 q14 -6 28 0 t28 0M130 150 q12 -5 24 0" className="fill-none stroke-white stroke-[1.4] opacity-55 [stroke-linecap:round]" />
        <text x="180" y="40" textAnchor="middle" className="fill-foreground text-[16px] font-bold">Hồ nước 1000m³ của mỗi người</text>
        <text x="180" y="60" textAnchor="middle" className="fill-muted-foreground text-[11px]">{freq ? 'Mỗi lần làm thiện = 1 ký đường' : 'Chưa bỏ đường vào hồ'}</text>
        <line x1={x} y1={y + h} x2={x + w} y2={y + h} className="stroke-input" />
        <polyline points={Array.from({ length: MAX_YEARS + 1 }, (_, t) => point(t).join()).join(' ')} className="fill-none stroke-gold stroke-[2.2]" />
        <circle cx={dotX} cy={dotY} r="4" className="fill-primary" />
        <g textAnchor="end" className="fill-muted-foreground text-[10px]">
          <text x={x - 6} y={y + 6}>mặn</text><text x={x - 6} y={y + h}>ngọt</text><text x={x + w} y={y + h + 12}>40 năm</text>
        </g>
      </svg>
    }>
      <RangeField label={<>Độ “mặn” lúc sinh ra (số mệnh ban đầu): <b>{initial}</b></>} min={10} max={100} value={initial} onChange={setInitial} />
      <div className="space-y-1.5 text-sm"><p className="text-foreground/80">Bỏ 1 ký “đường” (việc thiện) vào hồ:</p><Segmented options={FREQUENCIES} value={freq} onChange={setFreq} /></div>
      <RangeField label={<>Sau bao nhiêu năm: <b>{years}</b></>} min={1} max={MAX_YEARS} value={years} onChange={setYears} />
      <InfoBox>
        <div className="h-3 rounded-sm bg-linear-90 from-[#5fb3a6] via-[#e9c77b] to-[#9a8f86]"><div className="h-full border-r-3 border-foreground transition-[width]" style={{ width: `${left}%` }} /></div>
        <Muted>Độ mặn còn lại: <b>{Math.round(left)}</b>/100 (giảm {Math.round(drop)} điểm)</Muted>
        <p>{verdict(drop, left)}</p>
      </InfoBox>
    </SideBySide>
  )
}
