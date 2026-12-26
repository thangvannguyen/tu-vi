import { useState } from 'react'
import { Link } from 'react-router'
import { Icon } from '@/components/icons'
import { CHINH, CHINH_SCORE, brightAt, chinhTinh } from '@/data/stars'
import { CHI } from '@/domain/dia-chi'
import { BRIGHT, BRIGHT_ORDER } from '@/domain/la-so'
import { hanhName } from '@/domain/ngu-hanh'
import type { FigureOptions } from '@/types/content'
import { Board } from '../ui/Board'
import { FieldGrid, SelectField } from '../ui/controls'
import { BrightBadge, InfoBox, Inset, Muted, SideBySide } from '../ui/display'
import { BRIGHT_SOFT } from '../ui/tones'

const STAR_OPTIONS = CHINH.map((s) => [s.id, s.name] as const)

/** Độ sáng và điểm của một chính tinh ở 12 cung */
export function BrightLookup({ star: initial = 'tu-vi' }: FigureOptions['brightLookup']) {
  const [id, setId] = useState(initial)
  const [sel, setSel] = useState<number | null>(null)
  const star = chinhTinh(id)!, score = CHINH_SCORE[star.sg]
  const selLevel = sel == null ? null : brightAt(star, sel)

  return (
    <>
      <FieldGrid><SelectField label="Chọn chính tinh" options={STAR_OPTIONS} value={id} onChange={setId} /></FieldGrid>
      <SideBySide figure={
        <Board
          title={star.name}
          note={<>Hành {hanhName(star.hanh)} · {star.role}</>}
          selected={sel}
          onSelect={setSel}
          cell={(chi) => {
            const level = brightAt(star, chi), point = score[level]
            return { className: BRIGHT_SOFT[level], body: <><BrightBadge level={level} className="@md:size-6.5 @md:text-[calc(0.95rem/var(--k))]" /><span className="text-muted-foreground">{BRIGHT[level].name}{point != null && ` · ${point}đ`}</span></> }
          }}
        />
      }>
        <InfoBox>
          {sel != null && selLevel && <Inset>Tại <b>{CHI[sel]}</b>: {star.name} <b>{BRIGHT[selLevel].name}</b> → <b>{score[selLevel] ?? '–'} điểm</b></Inset>}
          <ul className="space-y-1.5">
            {BRIGHT_ORDER.filter((k) => star.b[k].length).map((k) => (
              <li key={k} className="flex items-start gap-2"><BrightBadge level={k} /><span>{star.b[k].map((c) => CHI[c]).join(', ')} <Muted>· {score[k] != null ? `${score[k]} điểm` : '—'}</Muted></span></li>
            ))}
          </ul>
          {!star.b.H.length && <p><Muted>Sao này không có trạng thái hãm.</Muted></p>}
          <Link to={`/tra-cuu/${star.id}`} className="inline-flex items-center gap-1 font-semibold text-primary">Xem chi tiết sao <Icon name="chev" className="size-4" /></Link>
        </InfoBox>
      </SideBySide>
    </>
  )
}
