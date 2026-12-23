import { CHI_HANH, isDuong } from '@/domain/dia-chi'
import { hanhName } from '@/domain/ngu-hanh'
import { Board } from '../ui/Board'

/** Lá số trống: vị trí cố định của 12 Chi */
export function BoardChi() {
  return (
    <Board
      title="LÁ SỐ"
      note={<>12 ô quanh viền là 12 cung,<br />vị trí các Chi luôn cố định.<br />Tý ở dưới, Ngọ ở trên,<br />đi theo chiều kim đồng hồ.</>}
      cell={(chi) => ({ corner: isDuong(chi) ? '+' : '–', body: <span className="text-muted-foreground">{hanhName(CHI_HANH[chi])}</span> })}
    />
  )
}
