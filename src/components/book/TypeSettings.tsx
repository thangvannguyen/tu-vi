import { Button } from '@/components/ui/button'
import { BOOK_FS, PAPERS, useBookFs, usePaper } from '@/lib/book'
import { cn } from '@/lib/utils'

/** Cỡ chữ và màu nền, dùng ở bảng nhỏ trên máy tính và bảng điều khiển trên điện thoại */
export function TypeSettings() {
  const fs = useBookFs(), { paper, setPaper } = usePaper()
  return (
    <>
      <div>
        <p className="mb-2 text-sm font-semibold">Cỡ chữ</p>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <Button variant="outline" size="lg" aria-label="Chữ nhỏ hơn" disabled={fs.i <= 0} onClick={() => fs.set(fs.i - 1)}><span className="text-sm">A−</span></Button>
          <span className="w-10 text-center tabular-nums" aria-live="polite">{fs.i + 1}/{BOOK_FS.length}</span>
          <Button variant="outline" size="lg" aria-label="Chữ lớn hơn" disabled={fs.i >= BOOK_FS.length - 1} onClick={() => fs.set(fs.i + 1)}><span className="text-lg">A+</span></Button>
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-semibold">Màu nền</p>
        <div className="grid grid-cols-3 gap-2">
          {PAPERS.map((p) => (
            <button key={p.id} type="button" aria-pressed={paper === p.id} onClick={() => setPaper(p.id)} style={{ background: p.bg, color: p.fg }}
              className={cn('h-11 rounded border border-input font-medium', paper === p.id && 'outline-2 outline-offset-2 outline-primary')}>{p.label}</button>
          ))}
        </div>
      </div>
    </>
  )
}
