import { useState } from 'react'
import { CHI, CHI_HANH, GIO, hourToChi } from '@/domain/dia-chi'
import { CUNG, thanCuAt } from '@/domain/la-so'
import { HANH } from '@/domain/ngu-hanh'
import { cn } from '@/lib/utils'
import type { FigureOptions } from '@/types/content'
import { SvgButton, TimeField } from '../ui/controls'
import { InfoBox, InfoTitle, Inset, SideBySide } from '../ui/display'
import { polar } from '../ui/geometry'

const C = 170, OUTER = 150, INNER = 92
const pad = (n: number) => String(n).padStart(2, '0')

/* Một canh giờ là 30°; giữa giờ Tý (0h) nằm ở đỉnh */
function segmentPath(chi: number) {
  const from = -90 + chi * 30 - 15, to = from + 30
  const [a, b, c, d] = [polar(C, C, OUTER, from), polar(C, C, OUTER, to), polar(C, C, INNER, to), polar(C, C, INNER, from)].map((p) => p.join(' '))
  return `M${a} A${OUTER} ${OUTER} 0 0 1 ${b} L${c} A${INNER} ${INNER} 0 0 0 ${d}z`
}

/** Đồng hồ 24 giờ chia 12 canh, kèm Thân cư */
export function GioClock({ hour: initialHour, minute: initialMinute = 0 }: FigureOptions['gioClock']) {
  const [time, setTime] = useState(() => `${pad(initialHour ?? new Date().getHours())}:${pad(initialMinute)}`)
  const [hour, minute] = time.split(':').map(Number)
  const current = hourToChi(hour, minute), than = thanCuAt(current)
  const [handX, handY] = polar(C, C, INNER - 26, -90 + (hour + minute / 60) * 15)

  return (
    <SideBySide figure={
      <svg viewBox="0 0 340 340" role="img" aria-label="Đồng hồ canh giờ" className="w-full" textAnchor="middle">
        {CHI.map((name, i) => {
          const [x, y] = polar(C, C, (OUTER + INNER) / 2, -90 + i * 30), on = i === current
          return (
            <SvgButton key={name} label={`Giờ ${name}`} pressed={on} onPress={() => setTime(`${pad(i * 2)}:00`)}>
              <path d={segmentPath(i)} style={{ '--c': HANH[CHI_HANH[i]].color } as React.CSSProperties} className={cn('stroke-card stroke-2 transition-colors group-focus-visible:stroke-foreground', on ? 'fill-(--c)' : 'fill-(--c)/14 group-hover:fill-(--c)/30')} />
              <text x={x} y={y - 2} className={cn('text-[15px] font-bold', on ? 'fill-on-color' : 'fill-foreground')}>{name}</text>
              <text x={x} y={y + 12} className={cn('text-[8.5px]', on ? 'fill-on-color' : 'fill-muted-foreground')}>{GIO[i].text}</text>
            </SvgButton>
          )
        })}
        {[0, 3, 6, 9, 12, 15, 18, 21].map((h) => {
          const [x, y] = polar(C, C, INNER - 12, -90 + h * 15)
          return <text key={h} x={x} y={y + 4} className="fill-muted-foreground text-[9px]">{h}h</text>
        })}
        <line x1={C} y1={C} x2={handX} y2={handY} className="stroke-primary stroke-3 [stroke-linecap:round]" />
        <circle cx={C} cy={C} r="5" className="fill-primary" />
      </svg>
    }>
      <TimeField label="Giờ sinh (giờ đồng hồ)" value={time} onChange={setTime} />
      <InfoBox>
        <InfoTitle icon="clock">Giờ <b>{CHI[current]}</b> <small>({GIO[current].text})</small></InfoTitle>
        <p className="text-sm">Mỗi canh giờ dài 2 tiếng. Giờ Tý bắt đầu từ 23h hôm trước.</p>
        <Inset><b className="block">Thân cư {CUNG[than.cung].name}</b>{than.text}</Inset>
      </InfoBox>
    </SideBySide>
  )
}
