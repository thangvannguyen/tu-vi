import { useState } from 'react'
import { Icon } from '@/components/icons'
import { CHI, mod12, tamHop } from '@/domain/dia-chi'
import { CUNG, cungAt, thanCuAt } from '@/domain/la-so'
import { cn } from '@/lib/utils'
import type { FigureOptions } from '@/types/content'
import { Board } from '../ui/Board'
import { triangle } from '../ui/board-parts'
import { ChiField, FieldGrid, GioField } from '../ui/controls'
import { Hint, InfoBox, InfoTitle, Inset, Muted, SideBySide } from '../ui/display'

/* Nhóm tam hợp của cung thứ i là GROUPS[i % 4] */
const GROUPS = [
  'Mệnh – Quan – Tài: bản thân, sự nghiệp, tiền bạc',
  'Phụ – Nô – Tử: cha mẹ, bạn bè, con cái',
  'Phúc – Di – Phối: phúc đức, xã hội, hôn nhân',
  'Điền – Ách – Bào: nhà cửa, sức khỏe, anh em',
]

/** Đặt 12 cung và cung Thân lên lá số */
export function CungPlacer({ menh: initialMenh = 2, gio: initialGio = 0 }: FigureOptions['cungPlacer']) {
  const [menh, setMenh] = useState(initialMenh)
  const [gio, setGio] = useState(initialGio)
  const [sel, setSel] = useState<number | null>(null)
  const than = thanCuAt(gio), thanChi = mod12(menh + than.cung)
  const group = sel == null ? [] : tamHop(sel), selCung = sel == null ? null : cungAt(sel, menh)

  return (
    <>
      <FieldGrid>
        <ChiField label="Cung Mệnh đóng tại" value={menh} onChange={(v) => { setMenh(v); setSel(null) }} />
        <GioField label="Giờ sinh (để tìm Thân)" value={gio} onChange={setGio} />
      </FieldGrid>
      <SideBySide figure={
        <Board
          title="12 CUNG"
          note={<>Từ Mệnh đi <b>thuận</b> chiều kim đồng hồ:<br />Mệnh → Phụ → Phúc → Điền → Quan → Nô → Di → Ách → Tài → Tử → Phối → Bào</>}
          selected={sel}
          onSelect={(chi) => setSel(sel === chi ? null : chi)}
          lines={sel == null ? [] : triangle(group)}
          cell={(chi) => {
            const cung = cungAt(chi, menh)
            return {
              className: cn(chi === menh && 'bg-primary/12', group.includes(chi) && 'bg-jade/14'),
              corner: chi === thanChi && <span className="rounded-sm bg-primary px-0.5 text-[calc(0.55rem/var(--k))] text-primary-foreground">THÂN</span>,
              body: <><Icon name={cung.icon} className={cn('hidden @md:inline-flex', chi === menh ? 'text-primary' : 'text-gold')} /><b className="font-semibold">{cung.name}</b></>,
            }
          }}
        />
      }>
        <InfoBox>
          {sel == null || !selCung ? (
            <>
              <Hint>Thân cư <b>{CUNG[than.cung].name}</b> (tại {CHI[thanChi]}) — {than.text}</Hint>
              <Muted>Bấm một cung để xem ý nghĩa và nhóm tam hợp của nó.</Muted>
            </>
          ) : (
            <>
              <InfoTitle icon={selCung.icon}>Cung {selCung.name} <small>· tại {CHI[sel]}</small></InfoTitle>
              <p>{selCung.mean}</p>
              <Inset><b className="block">Nhóm tam hợp</b>{GROUPS[mod12(sel - menh) % 4]}</Inset>
            </>
          )}
        </InfoBox>
      </SideBySide>
    </>
  )
}
