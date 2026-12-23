import { useState } from 'react'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { CAN_HANH, hoaGiapStart, yearInfo } from '@/domain/can-chi'
import { CHI, CHI_HANH, tamHop, tamHopHanh } from '@/domain/dia-chi'
import { HANH, hanhName } from '@/domain/ngu-hanh'
import { cn } from '@/lib/utils'
import type { FigureOptions } from '@/types/content'
import { FootNote, YearField } from '../ui/controls'
import { DataTable, HanhText, Muted, ResultCard, Tag } from '../ui/display'

/** Tra Can Chi, nạp âm của năm sinh */
export function CanChi({ year: initial = 1990 }: FigureOptions['canChi']) {
  const [year, setYear] = useState(initial)
  const [showAll, setShowAll] = useState(false)
  const y = yearInfo(year), first = hoaGiapStart(year)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="w-48"><YearField label="Năm sinh (âm lịch)" value={year} onChange={setYear} /></div>
        <Button variant="outline" className="h-11" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}><Icon name="grid" /> Bảng 60 năm</Button>
      </div>
      <ResultCard icon={y.hanh} color={HANH[y.hanh].color} title={y.name}>
        <p>Nạp âm: <b>{y.napAm}</b> <Muted>({y.napAmMeaning})</Muted> · Bản mệnh <HanhText h={y.hanh} /></p>
        <div className="flex flex-wrap gap-1.5">
          <Tag>Can {y.canName} – {hanhName(CAN_HANH[y.can])}</Tag>
          <Tag>Chi {y.chiName} – {hanhName(CHI_HANH[y.chi])}</Tag>
          <Tag>Tuổi {y.duong ? 'Dương' : 'Âm'}</Tag>
          <Tag>Tam hợp {tamHop(y.chi).map((c) => CHI[c]).join(' – ')} ({hanhName(tamHopHanh(y.chi))})</Tag>
        </div>
      </ResultCard>
      {showAll && (
        <DataTable head={['Năm', 'Can Chi', 'Nạp âm', 'Hành']}>
          {Array.from({ length: 60 }, (_, i) => yearInfo(first + i)).map((q) => (
            <tr key={q.year} className={cn(q.year === year && 'bg-gold-soft font-semibold')}><td>{q.year}</td><td>{q.name}</td><td>{q.napAm}</td><td><HanhText h={q.hanh} /></td></tr>
          ))}
        </DataTable>
      )}
      <FootNote icon="alert">Sinh trước Tết Nguyên đán thì vẫn tính là năm âm lịch cũ (ví dụ sinh tháng 1/1991 dương lịch, trước Tết, là tuổi Canh Ngọ 1990).</FootNote>
    </div>
  )
}
