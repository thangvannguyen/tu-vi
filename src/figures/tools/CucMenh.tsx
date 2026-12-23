import { useState } from 'react'
import { yearInfo } from '@/domain/can-chi'
import { CUC } from '@/domain/la-so'
import { REL, relation, type RelationId } from '@/domain/ngu-hanh'
import { FieldGrid, SelectField, YearField } from '../ui/controls'
import { HanhText, Muted, RankResult } from '../ui/display'

const CUC_OPTIONS = CUC.map((c) => [c.id, c.name] as const)
const MEANING: Record<RelationId, string> = {
  sinhnhap: 'Cục sinh Mệnh — tốt nhất: Mệnh là Ta, Cục là Thiên hạ; thiên hạ lo cho ta, đời như “trải thảm đỏ”.',
  hoa: 'Cục, Mệnh tương hòa — tốt: hòa hợp với môi trường.',
  sinhxuat: 'Mệnh sinh Cục — khá: ta phải lo cho thiên hạ, vất vả hơn nhưng vẫn hợp đạo lý nên khá tốt.',
  khacxuat: 'Mệnh khắc Cục — trung bình: ta “trên cơ” thiên hạ, không thích hòa nhập nên bớt thuận lợi.',
  khacnhap: 'Cục khắc Mệnh — xấu nhất: thiên hạ chèn ép ta, gặp nhiều điều bất thuận.',
}

/** Quan hệ ngũ hành giữa Cục và bản mệnh */
export function CucMenh() {
  const [cucId, setCucId] = useState('moc3')
  const [year, setYear] = useState(1990)
  const birth = yearInfo(year), cuc = CUC.find((c) => c.id === cucId)!
  const rel = relation(birth.hanh, cuc.hanh)

  return (
    <>
      <FieldGrid>
        <SelectField label="Cục của lá số" options={CUC_OPTIONS} value={cucId} onChange={setCucId} />
        <YearField label="Năm sinh âm lịch (để lấy bản mệnh)" value={year} onChange={setYear} />
      </FieldGrid>
      <RankResult rank={REL[rel].rank} value={REL[rel].rank} max={5}>
        <b>Mệnh <HanhText h={birth.hanh} /> ({birth.napAm}) · {cuc.name} <HanhText h={cuc.hanh} /></b>
        <p>{MEANING[rel]}</p>
        <p><Muted>Với {cuc.name}, mốc chia tiền vận – hậu vận là khoảng <b>{30 + cuc.n} tuổi</b> (3x tuổi, x = số của Cục).</Muted></p>
      </RankResult>
    </>
  )
}
