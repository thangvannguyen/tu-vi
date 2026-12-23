import { useState } from 'react'
import { yearInfo } from '@/domain/can-chi'
import { CHI, tamHopHanh } from '@/domain/dia-chi'
import { CUC, cungAt } from '@/domain/la-so'
import { hanhName } from '@/domain/ngu-hanh'
import { daiVanDirection, daiVanRows, type Sex } from '@/domain/van-han'
import { cn } from '@/lib/utils'
import type { FigureOptions } from '@/types/content'
import { ChiField, FieldGrid, FootNote, NumberInput, SelectField, SexField, YearField } from '../ui/controls'
import { DataTable, HanhText, Tag } from '../ui/display'
import { scoreBg } from '../ui/tones'

const CUC_OPTIONS = CUC.map((c) => [c.id, c.name] as const)
const weightHead = (name: string, weight: string) => <>{name} <small className="block font-normal text-muted-foreground">{weight}</small></>

/** Chấm Thiên Thời, Địa Lợi, Nhân Hòa cho 9 đại vận */
export function DaiVan({ year: initialYear = 1990, menh: initialMenh = 2 }: FigureOptions['daiVan']) {
  const [year, setYear] = useState(initialYear)
  const [sex, setSex] = useState<Sex>('nam')
  const [cucId, setCucId] = useState('thuy2')
  const [menh, setMenh] = useState(initialMenh)
  const [nhanHoa, setNhanHoa] = useState<Record<number, number>>({})
  const birth = yearInfo(year), cuc = CUC.find((c) => c.id === cucId)!
  const rows = daiVanRows({ year, sex, menh, cucN: cuc.n, nhanHoa })

  return (
    <>
      <FieldGrid>
        <YearField value={year} onChange={setYear} />
        <SexField value={sex} onChange={setSex} />
        <SelectField label="Cục" options={CUC_OPTIONS} value={cucId} onChange={setCucId} />
        <ChiField label="Cung Mệnh tại" value={menh} onChange={setMenh} />
      </FieldGrid>
      <div className="mb-4 flex flex-wrap gap-1.5">
        <Tag>{birth.name} · {birth.napAm}</Tag>
        <Tag>Bản mệnh <HanhText h={birth.hanh} /></Tag>
        <Tag>Tam hợp tuổi: <HanhText h={tamHopHanh(birth.chi)} /></Tag>
        <Tag>{birth.duong ? 'Dương' : 'Âm'} {sex === 'nam' ? 'nam' : 'nữ'} → đi {daiVanDirection(year, sex) === 1 ? 'thuận' : 'nghịch'}</Tag>
      </div>
      <DataTable head={['Tuổi', 'Cung', weightHead('Thiên Thời', '60%'), weightHead('Địa Lợi', '10%'), weightHead('Nhân Hòa', '30%'), 'Tổng']}>
        {rows.map((r) => (
          <tr key={r.chi}>
            <td className="font-semibold whitespace-nowrap">{r.from}–{r.from + 9}</td>
            <td className="@md:whitespace-nowrap">{cungAt(r.chi, menh).name} <small className="block text-xs text-muted-foreground">{CHI[r.chi]} · tam hợp {hanhName(r.hanhTamHop)}</small></td>
            <td>{r.thienThoi}</td>
            <td>{r.diaLoi}</td>
            <td><NumberInput label={`Nhân Hòa ${r.from}–${r.from + 9} tuổi`} min={0} max={10} step={0.1} value={r.nhanHoa} onChange={(v) => setNhanHoa({ ...nhanHoa, [r.chi]: v })} className="h-10 w-12 px-1 text-center @md:w-18" /></td>
            <td><span className={cn('inline-block min-w-11 rounded px-2 py-0.5 text-center text-base font-bold text-on-color', scoreBg(r.total))}>{r.total.toFixed(1)}</span></td>
          </tr>
        ))}
      </DataTable>
      <div aria-hidden="true" className="mt-4 flex h-44 items-end gap-1.5 border-b border-foreground/60 px-2 pb-1.5">
        {rows.map((r) => (
          <div key={r.chi} className="flex h-full flex-1 flex-col items-center justify-end text-xs">
            <span className="font-semibold text-foreground/80">{r.total.toFixed(1)}</span>
            <div className="flex w-full max-w-12 items-end" style={{ height: `${r.total * 7.5}%` }}><div className={cn('size-full rounded-t-sm', scoreBg(r.total))} /></div>
            <small className="mt-1 text-xs text-muted-foreground">{r.from}</small>
          </div>
        ))}
      </div>
      <FootNote icon="info"><b>Nhân Hòa</b> là điểm chính tinh của cung đại vận — bạn tự chấm ở công cụ “Chấm điểm một cung” rồi nhập vào cột Nhân Hòa (mặc định 5).</FootNote>
    </>
  )
}
