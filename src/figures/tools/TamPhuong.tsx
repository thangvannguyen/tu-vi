import { useState } from 'react'
import { CHI, nhiHop, tamHop, xungChieu } from '@/domain/dia-chi'
import { cungAt } from '@/domain/la-so'
import type { FigureOptions } from '@/types/content'
import { Board } from '../ui/Board'
import { CELL_TONE, triangle } from '../ui/board-parts'
import { InfoBox, InfoTitle, Pill } from '../ui/display'

const ROLE = {
  chinh: { name: 'Chính cung', weight: '100%' },
  xung: { name: 'Xung chiếu', weight: '80%' },
  tamhop: { name: 'Tam hợp', weight: '60%' },
  nhihop: { name: 'Nhị hợp', weight: 'ít' },
}

/** Tam phương tứ chính của một cung */
export function TamPhuong({ start = 3, menh }: FigureOptions['tamPhuong']) {
  const [sel, setSel] = useState(start)
  const xung = xungChieu(sel), nhi = nhiHop(sel), others = tamHop(sel).slice(1)
  const roleOf = (chi: number) => (chi === sel ? 'chinh' : chi === xung ? 'xung' : others.includes(chi) ? 'tamhop' : chi === nhi ? 'nhihop' : null)
  const label = (chi: number) => (menh == null ? CHI[chi] : `${cungAt(chi, menh).name} (${CHI[chi]})`)

  return (
    <div className="space-y-4">
      <Board
        menh={menh}
        selected={sel}
        onSelect={setSel}
        title={menh == null ? CHI[sel] : cungAt(sel, menh).name}
        note="Bấm ô bất kỳ để đổi cung xem"
        lines={[{ from: sel, to: xung, kind: 'xung' }, ...triangle(tamHop(sel))]}
        cell={(chi) => {
          const role = roleOf(chi)
          return role ? { className: CELL_TONE[role], body: <><span className="text-foreground/80">{ROLE[role].name}</span><b className="text-base font-bold @md:text-xl">{ROLE[role].weight}</b></> } : {}
        }}
      />
      <InfoBox>
        <InfoTitle icon="target">Xem cung {label(sel)}</InfoTitle>
        <ul className="space-y-1.5">
          <li><Pill tone="good">100%</Pill> Chính cung: {label(sel)}</li>
          <li><Pill tone="mid">80%</Pill> Xung chiếu: {label(xung)}</li>
          <li><Pill tone="soft">60%</Pill> Tam hợp: {others.map(label).join(', ')}</li>
          <li><Pill tone="soft">ít</Pill> Nhị hợp: {label(nhi)}</li>
        </ul>
      </InfoBox>
    </div>
  )
}
