import { useState } from 'react'
import { SaoEntryView } from '@/components/stars/SaoOCung'
import { CUNG_IDS, SAO_O_CUNG, saoTai, type CungId } from '@/data/sao-o-cung'
import { STARS } from '@/data/stars'
import type { FigureOptions } from '@/types/content'
import { FieldGrid, Segmented, SelectField } from '../ui/controls'

const cungOf = (star: string) => CUNG_IDS.filter((id) => saoTai(star, id).length)
const nameOf = (id: string) => STARS.find((s) => s.id === id)?.name ?? ''
const STAR_OPTIONS = STARS.filter((s) => cungOf(s.name).length).map((s) => [s.id, s.name] as const)

/** Nghĩa đầy đủ của một sao ở từng cung */
export function SaoOCung({ star: initial = 'tu-vi', cung: first = 'tai', fixed }: FigureOptions['saoOCung']) {
  const [id, setId] = useState(initial)
  const [picked, setCung] = useState<CungId>(first)
  const name = nameOf(id), list = cungOf(name)
  if (!list.length) return null
  const cung = list.includes(picked) ? picked : list[0]
  return (
    <>
      {!fixed && <FieldGrid><SelectField label="Chọn sao" options={STAR_OPTIONS} value={id} onChange={setId} /></FieldGrid>}
      <Segmented options={list.map((c) => [c, SAO_O_CUNG[c].name] as const)} value={cung} onChange={setCung} />
      <div className="mt-5 border-b border-rule">{saoTai(name, cung).map((e) => <SaoEntryView key={id + cung + e.name} entry={e} full />)}</div>
    </>
  )
}
