import { useState } from 'react'
import { phamGio, type PhamStatus } from '@/domain/pham-gio'
import type { Sex } from '@/domain/van-han'
import { FieldGrid, FootNote, GioField, MonthField, NumberField, SexField, YearField } from '../ui/controls'
import { DataTable, Muted, Pill, type PillTone } from '../ui/display'

const STATUS: Record<PhamStatus, [string, PillTone]> = { pham: ['Phạm', 'bad'], bang: ['Bàng giờ', 'warn'], ok: ['Không', 'good'] }

/** Tra 5 giờ kỵ truyền thống của trẻ nhỏ. Mặc định là ví dụ trong sách */
export function PhamGio() {
  const [year, setYear] = useState(2024)
  const [sex, setSex] = useState<Sex>('nam')
  const [month, setMonth] = useState(7)
  const [day, setDay] = useState(8)
  const [gio, setGio] = useState(5)

  return (
    <>
      <FieldGrid>
        <YearField value={year} onChange={setYear} />
        <SexField options={[['nam', 'Bé trai'], ['nu', 'Bé gái']]} value={sex} onChange={setSex} />
        <MonthField value={month} onChange={setMonth} />
        <NumberField label="Ngày sinh âm lịch" min={1} max={30} value={day} onChange={setDay} />
        <GioField label="Giờ sinh" value={gio} onChange={setGio} />
      </FieldGrid>
      <DataTable head={['Giờ kỵ', 'Kết quả', 'Ghi chú']}>
        {phamGio({ year, sex, month, day, gio }).map((r) => (
          <tr key={r.name}>
            <td><b>{r.name}</b>{r.major && <Muted> (đáng lưu tâm)</Muted>}</td>
            <td><Pill tone={STATUS[r.status][1]}>{STATUS[r.status][0]}</Pill></td>
            <td>{r.note}</td>
          </tr>
        ))}
      </DataTable>
      <FootNote icon="heart">Chỉ mang tính tham khảo truyền thống. Nếu bé có dấu hiệu bất thường về sức khỏe, hãy đưa bé đến cơ sở y tế. Đừng tốn tiền cho những lời hù dọa.</FootNote>
    </>
  )
}
