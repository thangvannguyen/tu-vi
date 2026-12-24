import { useState } from 'react'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { BIRTH_YEARS, CAN_HANH, hoaGiapStart, tetOf, THIS_YEAR, yearInfo } from '@/domain/can-chi'
import { CHI, CHI_HANH, tamHop, tamHopHanh } from '@/domain/dia-chi'
import { HANH, hanhName } from '@/domain/ngu-hanh'
import { cn } from '@/lib/utils'
import type { FigureOptions } from '@/types/content'
import { FootNote, SelectField } from '../ui/controls'
import { DataTable, HanhText, Muted, ResultCard, Tag } from '../ui/display'

const YEAR_OPTIONS = BIRTH_YEARS.map((y) => [y, String(y)] as const)

/** Tra Can Chi, nạp âm từ năm sinh dương lịch. Sinh trước Tết thì tính năm âm lịch trước đó */
export function CanChi({ year: initial = THIS_YEAR }: FigureOptions['canChi']) {
  const [year, setYear] = useState(initial)
  const [when, setWhen] = useState<'sau' | 'truoc'>('sau')
  const [showAll, setShowAll] = useState(false)
  const lunar = when === 'truoc' ? year - 1 : year, y = yearInfo(lunar), first = hoaGiapStart(lunar)
  const tet = tetOf(year), tetDay = `${tet.day}/${tet.month}/${year}`

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="w-44"><SelectField label="Năm sinh (dương lịch)" options={YEAR_OPTIONS} value={year} onChange={(v) => { setYear(v); setWhen('sau') }} /></div>
        <div className="w-56"><SelectField label="Ngày sinh" options={[['sau', `Từ ${tetDay} trở đi`], ['truoc', `Trước ${tetDay}`]]} value={when} onChange={setWhen} /></div>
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
            <tr key={q.year} className={cn(q.year === lunar && 'bg-gold-soft font-semibold')}><td>{q.year}</td><td>{q.name}</td><td>{q.napAm}</td><td><HanhText h={q.hanh} /></td></tr>
          ))}
        </DataTable>
      )}
      <FootNote icon="alert">Tết năm {year} là ngày {tetDay}. {when === 'truoc' ? `Bạn sinh trước Tết nên tính theo năm âm lịch ${lunar}.` : `Ai sinh trước ngày này thì tính theo năm âm lịch ${year - 1}.`}</FootNote>
    </div>
  )
}
