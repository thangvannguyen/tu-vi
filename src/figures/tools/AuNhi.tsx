import { useState } from 'react'
import { mod12 } from '@/domain/dia-chi'
import { AU_NHI_AGE } from '@/domain/van-han'
import type { FigureOptions } from '@/types/content'
import { Board } from '../ui/Board'
import { ChiField, FieldGrid } from '../ui/controls'

/** Trẻ 1–12 tuổi: mỗi tuổi xem một cung */
export function AuNhi({ menh: initial = 2 }: FigureOptions['auNhi']) {
  const [menh, setMenh] = useState(initial)
  return (
    <>
      <FieldGrid><ChiField label="Cung Mệnh của bé tại" value={menh} onChange={setMenh} /></FieldGrid>
      <Board
        menh={menh}
        title="Ấu nhi"
        note={<>Từ 1 đến 12 tuổi, mỗi tuổi xem một cung<br />(chỉ để xét sức khỏe, tai ách)</>}
        cell={(chi) => ({ body: <><b className="text-2xl leading-none font-bold text-primary">{AU_NHI_AGE[mod12(chi - menh)]}</b><span className="text-muted-foreground">tuổi</span></> })}
      />
    </>
  )
}
