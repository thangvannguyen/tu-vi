/* Đầu trang chủ: cả khung là một tờ lá số. 12 cung quanh viền bấm được, ô giữa là lời mở đầu.
   Sao lấy từ lá số giả định trong sách: nam, tuổi Mậu Tý, Mệnh tại Mão. */
import { useState, type ReactNode } from 'react'
import { HanhDot } from '@/components/stars'
import { CHINH, brightAt } from '@/data/stars'
import { CHI, CHI_HANH, CHI_POS, tamHop, xungChieu } from '@/domain/dia-chi'
import { BRIGHT, cungAt as cungOf } from '@/domain/la-so'
import { cn } from '@/lib/utils'

const MENH = 3
const POS: Record<string, number> = { 'tu-vi': 5, 'thien-co': 4, 'thai-duong': 2, 'vu-khuc': 1, 'thien-dong': 0, 'liem-trinh': 9, 'thien-phu': 11, 'thai-am': 0, 'tham-lang': 1, 'cu-mon': 2, 'thien-tuong': 3, 'thien-luong': 4, 'that-sat': 5, 'pha-quan': 9 }
const ASK: Record<string, string> = {
  'Mệnh': 'Mình là người thế nào?', 'Phụ Mẫu': 'Cha mẹ và mình ra sao?', 'Phúc Đức': 'Dòng họ để lại phúc gì?', 'Điền Trạch': 'Nhà cửa, đất đai thế nào?',
  'Quan Lộc': 'Hợp nghề gì?', 'Nô Bộc': 'Bạn bè có giúp mình?', 'Thiên Di': 'Ra ngoài thuận hay khó?', 'Tật Ách': 'Cần giữ sức khỏe ở đâu?',
  'Tài Bạch': 'Tiền đến từ đâu?', 'Tử Tức': 'Con cái thế nào?', 'Phu Thê': 'Hôn nhân ra sao?', 'Huynh Đệ': 'Anh chị em có hòa thuận?',
}
const cungAt = (chi: number) => cungOf(chi, MENH).name
const starsAt = (chi: number) => CHINH.filter((s) => POS[s.id] === chi).map((s) => ({ id: s.id, name: s.name.replace(/ \(.*\)/, ''), bright: BRIGHT[brightAt(s, chi)].name.toLowerCase() }))

export function HomeChart({ children }: { children: ReactNode }) {
  const [sel, setSel] = useState(MENH)
  const th = tamHop(sel).slice(1), xc = xungChieu(sel), stars = starsAt(sel)

  return (
    <div className="grid grid-cols-4 grid-rows-[repeat(4,minmax(5.5rem,auto))] gap-px border-y border-rule bg-rule md:grid-rows-[repeat(4,minmax(10.5rem,auto))]">
      {CHI.map((name, chi) => {
        const [col, row] = CHI_POS[chi], isSel = chi === sel
        return (
          <button
            key={name}
            type="button"
            onClick={() => setSel(chi)}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setSel(chi) }}
            aria-pressed={isSel}
            style={{ gridColumn: col + 1, gridRow: row + 1 }}
            className={cn('flex min-w-0 flex-col p-2 text-left transition-colors duration-150 focus-visible:z-10 md:p-4 lg:px-5',
              isSel ? 'bg-sun text-sun-foreground' : th.includes(chi) ? 'bg-sun-soft' : chi === xc ? 'bg-secondary' : 'bg-background')}
          >
            <span className="flex w-full items-center gap-1.5 text-xs">
              <HanhDot h={CHI_HANH[chi]} className="size-2" />{name}
              {th.includes(chi) && <span className="ml-auto hidden md:block">tam hợp</span>}
              {chi === xc && <span className="ml-auto hidden md:block">xung chiếu</span>}
            </span>
            <span className={cn('mt-1.5 font-heading text-base leading-[1.1] font-bold md:mt-2 md:text-2xl lg:text-3xl', !isSel && 'text-primary')}>{cungAt(chi)}</span>
            <span className="mt-2 hidden text-sm leading-snug md:block">{ASK[cungAt(chi)]}</span>
            <span className="mt-auto hidden pt-2 text-xs leading-snug font-medium md:block">{starsAt(chi).map((s) => s.name).join(', ')}</span>
          </button>
        )
      })}
      <div className="col-start-2 col-end-4 row-start-2 row-end-4 flex flex-col justify-center bg-panel p-3 text-panel-foreground md:p-8 lg:p-12">
        <div className="hidden md:block">{children}</div>
        <div aria-live="polite" className="text-center text-xs leading-snug md:hidden">
          <p className="font-heading text-2xl leading-tight font-bold text-sun">{cungAt(sel)}</p>
          <p className="mt-1 text-sm">{ASK[cungAt(sel)]}</p>
          <p className="mt-2 text-panel-muted">{stars.length ? stars.map((s) => `${s.name} ${s.bright}`).join(', ') : 'Vô chính diệu'}</p>
          <p className="mt-1 text-panel-muted">Tam hợp {cungAt(th[0])}, {cungAt(th[1])}</p>
        </div>
      </div>
    </div>
  )
}
