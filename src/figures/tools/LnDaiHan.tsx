import { useState } from 'react'
import { CHI, xungChieu } from '@/domain/dia-chi'
import { luuNienDaiHan, type Direction } from '@/domain/van-han'
import type { FigureOptions } from '@/types/content'
import { Board } from '../ui/Board'
import { CELL_TONE } from '../ui/board-parts'
import { ChiField, FieldGrid, NumberField, SelectField } from '../ui/controls'
import { Hint, InfoBox, InfoTitle, Muted, SideBySide } from '../ui/display'

const DIRECTIONS: [Direction, string][] = [[1, 'Thuận (theo chiều kim đồng hồ)'], [-1, 'Nghịch']]
const STEP_NOTE = [' (cung đại vận)', ' (xung chiếu)', ' (lùi 1 cung)']

/** Cung lưu niên đại hạn của từng năm trong một đại vận */
export function LnDaiHan(o: FigureOptions['lnDaiHan']) {
  const [daiVan, setDaiVan] = useState(o.dh ?? 4)
  const [start, setStart] = useState(o.start ?? 12)
  const [dir, setDir] = useState<Direction>(o.dir ?? 1)
  const [age, setAge] = useState(o.age ?? 17)

  const years = Array.from({ length: 10 }, (_, i) => ({ age: start + i, chi: luuNienDaiHan(daiVan, dir, i) }))
  const current = years.find((y) => y.age === age)

  return (
    <>
      <FieldGrid>
        <ChiField label="Cung đại vận đang đi (Chi)" value={daiVan} onChange={setDaiVan} />
        <NumberField label="Tuổi bắt đầu đại vận này" min={1} max={120} value={start} onChange={setStart} />
        <SelectField label="Chiều đi của các đại vận" options={DIRECTIONS} value={dir} onChange={setDir} />
        <NumberField label="Tuổi (âm) muốn xem" min={1} max={130} value={age} onChange={setAge} />
      </FieldGrid>
      <SideBySide figure={
        <Board
          title="Lưu niên đại hạn"
          note="Năm đầu ở cung đại vận → năm 2 sang cung xung chiếu → năm 3 lùi 1 cung → rồi tiến đều theo chiều đại vận."
          selected={current?.chi}
          lines={[{ from: daiVan, to: xungChieu(daiVan), kind: 'xung' }]}
          cell={(chi) => {
            const ages = years.filter((y) => y.chi === chi).map((y) => y.age)
            return {
              className: chi === daiVan ? CELL_TONE.chinh : ages.length ? CELL_TONE.tamhop : '',
              corner: chi === daiVan && 'ĐV',
              body: ages.length > 0 && <><b className="font-semibold">{ages.join(', ')}</b><span className="text-muted-foreground">tuổi</span></>,
            }
          }}
        />
      }>
        <InfoBox>
          {current ? (
            <>
              <InfoTitle icon="target">{age} tuổi: lưu niên đại hạn tại <b>{CHI[current.chi]}</b></InfoTitle>
              <ol className="list-decimal space-y-1 pl-5 text-sm marker:text-muted-foreground">
                {years.filter((y) => y.age <= age).map((y, i) => <li key={y.age}>{y.age} tuổi → {CHI[y.chi]}{STEP_NOTE[i]}</li>)}
              </ol>
              <p><Muted>Cung lưu niên đại hạn cho biết <b>kết quả</b> của năm; cung tiểu hạn cho biết <b>diễn biến</b>.</Muted></p>
            </>
          ) : <Hint icon="alert">Tuổi {age} không nằm trong đại vận {start}–{start + 9}. Hãy nhập tuổi trong khoảng này.</Hint>}
        </InfoBox>
      </SideBySide>
    </>
  )
}
