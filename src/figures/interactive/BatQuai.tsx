import { useState } from 'react'
import { hanhColor, hanhName, type HanhId } from '@/domain/ngu-hanh'
import { cn } from '@/lib/utils'
import { InfoBox, SideBySide } from '../ui/display'

/* hao: vạch từ dưới lên, 1 = liền (dương), 0 = đứt (âm). at: [cột, hàng] theo Hậu Thiên Bát Quái, Ly ở trên */
interface Quai { name: string; mean: string; hao: [number, number, number]; hanh: HanhId; tinh: string; /* cung chính và cung góc bên cạnh */ chi: string; sao: string; at: [number, number] }
const QUAI: Quai[] = [
  { name: 'Càn', mean: 'Trời', hao: [1, 1, 1], hanh: 'kim', tinh: 'nam, trung, động', chi: 'Tuất Hợi', sao: 'Vũ Khúc', at: [3, 3] },
  { name: 'Khảm', mean: 'Nước', hao: [0, 1, 0], hanh: 'thuy', tinh: 'nam, trung, tĩnh', chi: 'Tý Hợi', sao: 'Phá Quân', at: [2, 3] },
  { name: 'Cấn', mean: 'Núi', hao: [0, 0, 1], hanh: 'tho', tinh: 'nam, ngoại, tĩnh', chi: 'Sửu Dần', sao: 'Tử Vi', at: [1, 3] },
  { name: 'Chấn', mean: 'Sấm sét', hao: [1, 0, 0], hanh: 'moc', tinh: 'nam, ngoại, động', chi: 'Mão Dần', sao: 'Thiên Cơ', at: [1, 2] },
  { name: 'Tốn', mean: 'Gió', hao: [0, 1, 1], hanh: 'moc', tinh: 'nữ, ngoại, tĩnh', chi: 'Thìn Tỵ', sao: 'Tham Lang', at: [1, 1] },
  { name: 'Ly', mean: 'Lửa', hao: [1, 0, 1], hanh: 'hoa', tinh: 'nữ, trung, động', chi: 'Ngọ Tỵ', sao: 'Liêm Trinh', at: [2, 1] },
  { name: 'Khôn', mean: 'Đất', hao: [0, 0, 0], hanh: 'tho', tinh: 'nữ, trung, tĩnh', chi: 'Mùi Thân', sao: 'Thiên Lương', at: [3, 1] },
  { name: 'Đoài', mean: 'Đầm, hồ', hao: [1, 1, 0], hanh: 'kim', tinh: 'nữ, ngoại, động', chi: 'Dậu Thân', sao: 'Thiên Đồng', at: [3, 2] },
]

function Hao({ hao }: { hao: Quai['hao'] }) {
  return (
    <span className="grid w-11 gap-1.5" aria-hidden="true">
      {[...hao].reverse().map((h, i) => (
        <span key={i} className={cn('flex h-1.5 justify-between', h && 'bg-foreground')}>
          {!h && <><span className="w-[42%] bg-foreground" /><span className="w-[42%] bg-foreground" /></>}
        </span>
      ))}
    </span>
  )
}

/** Tám quái trên bảng 9 ô: bấm để xem vạch, hành, cung và chính tinh tương ứng */
export function BatQuai() {
  const [sel, setSel] = useState(1), q = QUAI[sel]
  const [home, half] = q.chi.split(' ')
  return (
    <SideBySide figure={
      <div className="mx-auto grid aspect-square w-full max-w-sm grid-cols-3 grid-rows-3 gap-px border border-rule bg-rule">
        {QUAI.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={sel === i} onClick={() => setSel(i)} style={{ gridColumn: x.at[0], gridRow: x.at[1] }}
            className={cn('flex flex-col items-center justify-center gap-2 bg-card p-1.5 transition-colors hover:bg-sun-soft', sel === i && 'bg-sun-soft inset-ring-2 inset-ring-primary')}>
            <Hao hao={x.hao} />
            <span className="font-heading leading-tight font-bold">{x.name}</span>
            <span className="text-xs text-muted-foreground"><i className="mr-1 inline-block size-2" style={{ background: hanhColor(x.hanh) }} />{hanhName(x.hanh)}</span>
          </button>
        ))}
        <div className="col-start-2 row-start-2 flex items-center justify-center bg-panel p-2 text-center text-xs leading-snug text-panel-foreground">Trên là Nam, dưới là Bắc</div>
      </div>
    }>
      <InfoBox className="min-h-56">
        <div aria-live="polite" className="space-y-1.5">
          <p className="font-heading text-xl font-bold">{q.name}: {q.mean.toLowerCase()}</p>
          <p><b>Vạch từ dưới lên:</b> {q.hao.map((h) => (h ? 'liền' : 'đứt')).join(', ')}.</p>
          <p><b>Ba tính chất:</b> {q.tinh}.</p>
          <p><b>Hành:</b> {hanhName(q.hanh)}.</p>
          <p><b>Trên lá số:</b> cung {home} và một nửa cung góc {half}.</p>
          <p><b>Chính tinh cùng quái:</b> {q.sao}.</p>
        </div>
      </InfoBox>
    </SideBySide>
  )
}
