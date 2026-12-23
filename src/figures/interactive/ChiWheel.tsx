import { useState } from 'react'
import { IconGlyph } from '@/components/icons'
import { CHI, CHI_HANH, NHI_HOP_PAIRS, TAM_HOP_GROUPS, TU_DIA, isDuong, nhiHop, tamHop, tamHopHanh, xungChieu } from '@/domain/dia-chi'
import { HANH, hanhName } from '@/domain/ngu-hanh'
import { cn } from '@/lib/utils'
import type { FigureOptions } from '@/types/content'
import { Segmented, SvgButton } from '../ui/controls'
import { HanhDot, Hint, InfoBox, InfoTitle, Muted, SideBySide } from '../ui/display'
import { polar, toPoints } from '../ui/geometry'

type Mode = NonNullable<FigureOptions['chiWheel']['mode']>
const MODES: [Mode, string][] = [['hanh', 'Ngũ hành'], ['amduong', 'Âm – Dương'], ['tamhop', 'Tam hợp'], ['xung', 'Xung chiếu'], ['nhihop', 'Nhị hợp'], ['tudia', 'Tứ Sinh/Bại/Mộ']]
const TIPS: Record<Mode, string> = {
  hanh: 'Mỗi Chi mang một hành. Bốn Chi Thìn, Tuất, Sửu, Mùi đều thuộc Thổ.',
  amduong: 'Đếm từ Tý = 1: Chi số lẻ là Dương, số chẵn là Âm. Âm – Dương xen kẽ nhau.',
  tamhop: '4 bộ tam hợp, mỗi bộ cách nhau 4 Chi, tạo thành tam giác đều. Hành của bộ là hành của Chi đứng giữa.',
  xung: 'Hai Chi đối diện qua tâm (cách nhau 6) là xung chiếu — ảnh hưởng mạnh lên nhau.',
  nhihop: 'Nhị hợp: từng cặp Chi nằm trên các đường song song. Ảnh hưởng ít hơn tam hợp.',
  tudia: 'Tứ Sinh (Dần Thân Tỵ Hợi), Tứ Bại (Tý Ngọ Mão Dậu), Tứ Mộ (Thìn Tuất Sửu Mùi).',
}
const XUNG_PAIRS = [0, 1, 2, 3, 4, 5].map((i) => [i, i + 6])
const TU_DIA_COLOR = ['var(--gold)', 'var(--bad)', 'var(--jade)']

const C = 190, R = 140, NODE_R = 26
/* Tý ở dưới cùng, đi theo chiều kim đồng hồ */
const at = (chi: number, r = R) => polar(C, C, r, 90 + chi * 30)
const edge = (chi: number) => at(chi, R - NODE_R - 2)

/* Các hình nối những Chi có quan hệ với nhau theo chế độ đang xem */
function linksOf(mode: Mode): { chi: number[]; color: string; dashed?: boolean }[] {
  switch (mode) {
    case 'tamhop': return TAM_HOP_GROUPS.map((g) => ({ chi: g.chi, color: HANH[g.hanh].color }))
    case 'tudia': return TU_DIA.map((g, i) => ({ chi: g.chi.toSorted((a, b) => a - b), color: TU_DIA_COLOR[i] }))
    case 'xung': return XUNG_PAIRS.map((chi) => ({ chi, color: 'var(--bad)', dashed: true }))
    case 'nhihop': return NHI_HOP_PAIRS.map((chi) => ({ chi, color: 'var(--jade)' }))
    default: return []
  }
}

/** Vòng 12 Địa Chi với nhiều cách xem */
export function ChiWheel({ mode: initial = 'hanh' }: FigureOptions['chiWheel']) {
  const [mode, setMode] = useState<Mode>(initial)
  const [sel, setSel] = useState<number | null>(null)
  const byYinYang = mode === 'amduong'

  return (
    <div className="space-y-4">
      <Segmented options={MODES} value={mode} onChange={setMode} />
      <SideBySide figure={
        <svg viewBox="0 0 380 380" role="img" aria-label="Vòng 12 địa chi" className="w-full" textAnchor="middle">
          <circle cx={C} cy={C} r={R} className="fill-none stroke-input [stroke-dasharray:3_5]" />
          {linksOf(mode).map(({ chi, color, dashed }) => (
            <polygon key={chi.join()} points={toPoints(chi.map(edge))} stroke={color} fill={color} fillOpacity={0.1} strokeWidth={2.2} strokeDasharray={dashed ? '5 4' : undefined}
              className={cn('transition-opacity', sel != null && !chi.includes(sel) && 'opacity-12')} />
          ))}
          {byYinYang ? <IconGlyph name="yinyang" transform={`translate(${C - 34} ${C - 34}) scale(2.85)`} className="text-foreground/80" /> : (
            <>
              <text x={C} y={C - 4} className="fill-primary text-[34px] font-bold">12</text>
              <text x={C} y={C + 16} className="fill-muted-foreground text-[11px] font-semibold tracking-wider">ĐỊA CHI</text>
            </>
          )}
          {CHI.map((name, i) => {
            const [x, y] = at(i), yang = isDuong(i)
            return (
              <SvgButton key={name} label={name} pressed={sel === i} onPress={() => setSel(sel === i ? null : i)} className="fill-on-color">
                <circle cx={x} cy={y} r={NODE_R} fill={byYinYang ? (yang ? 'var(--hoa)' : 'var(--thuy)') : HANH[CHI_HANH[i]].color}
                  className={cn('stroke-3 transition-colors group-hover:stroke-foreground group-focus-visible:stroke-foreground', sel === i ? 'stroke-foreground' : 'stroke-card')} />
                <text x={x} y={y + 1} className="text-[13px] font-bold">{name}</text>
                <text x={x} y={y + 13} className="text-[8.5px] opacity-85">{byYinYang ? (yang ? 'Dương' : 'Âm') : hanhName(CHI_HANH[i])}</text>
              </SvgButton>
            )
          })}
        </svg>
      }>
        <InfoBox>{sel == null ? <><Hint>{TIPS[mode]}</Hint><Muted>Bấm một Chi để xem chi tiết.</Muted></> : <ChiDetail chi={sel} />}</InfoBox>
      </SideBySide>
    </div>
  )
}

function ChiDetail({ chi }: { chi: number }) {
  return (
    <>
      <InfoTitle><HanhDot h={CHI_HANH[chi]} /> {CHI[chi]} <small>· hành {hanhName(CHI_HANH[chi])} · {isDuong(chi) ? 'Dương' : 'Âm'}</small></InfoTitle>
      <ul className="space-y-1.5">
        <li><b>Tam hợp:</b> {tamHop(chi).map((c) => CHI[c]).join(' – ')} (cục {hanhName(tamHopHanh(chi))})</li>
        <li><b>Xung chiếu:</b> {CHI[xungChieu(chi)]}</li>
        <li><b>Nhị hợp:</b> {CHI[nhiHop(chi)]}</li>
        <li><b>Nhóm:</b> {TU_DIA.find((g) => g.chi.includes(chi))!.name}</li>
      </ul>
    </>
  )
}
