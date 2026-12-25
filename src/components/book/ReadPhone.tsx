/* Khung đọc sách trên điện thoại. Lúc đọc: chỉ có trang giấy và một nút tròn ở góc.
   Mở bảng điều khiển (nút tròn, chạm giữa trang hoặc vuốt dọc): trang giấy thu lại thành tấm thẻ vẫn lật được,
   công cụ nằm ở nửa dưới cho vừa tầm ngón cái. */
import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { canFullscreen } from '@/lib/book'
import { setItem, useStored } from '@/lib/store'
import { cn } from '@/lib/utils'
import { TypeSettings } from './TypeSettings'

interface Near { id: string; n: number; title: string }
interface Props {
  open: boolean
  setOpen: (o: boolean) => void
  course: string
  lesson: string
  prev?: Near
  next?: Near
  page: number
  pages: number
  /** "Trang 3 / 12" */
  label: string
  /** đã đọc bao nhiêu phần cuốn sách, 0 → 1 */
  read: number
  full: boolean
  onTurn: (d: 1 | -1) => void
  onGo: (page: number) => void
  onVisit: (id: string) => void
  onContents: () => void
  onFull: () => void
  onExit: () => void
  onLink: (e: MouseEvent) => void
  children: ReactNode
}

const RING = 2 * Math.PI * 16

export function ReadPhone({ open, setOpen, course, lesson, prev, next, page, pages, label, read, full, onTurn, onGo, onVisit, onContents, onFull, onExit, onLink, children }: Props) {
  const root = useRef<HTMLDivElement>(null), top = useRef<HTMLElement>(null), main = useRef<HTMLElement>(null), deck = useRef<HTMLElement>(null)
  const [type, setType] = useState(false)
  const seen = useStored('bookHint', false)
  const show = (o: boolean) => { if (o) setType(false); setOpen(o) }

  /* Tấm thẻ vừa khít khoảng giữa thanh trên và bảng dưới, chừa hai bên cho nút lật */
  useLayoutEffect(() => {
    const fit = () => {
      const r = root.current!, m = main.current!, a = top.current!.offsetHeight, room = r.clientHeight - a - deck.current!.offsetHeight
      const k = Math.min((room - 28) / m.offsetHeight, (r.clientWidth - 104) / r.clientWidth), mid = a + room / 2
      r.style.setProperty('--bk-k', String(Math.max(0.2, k)))
      r.style.setProperty('--bk-y', `${mid - m.offsetTop - m.offsetHeight / 2}px`)
      r.style.setProperty('--bk-mid', `${mid}px`)
    }
    fit()
    const ro = new ResizeObserver(fit)
    for (const el of [root, top, main, deck]) ro.observe(el.current!)
    return () => ro.disconnect()
  }, [])

  const first = page === 0, last = page >= pages - 1
  return (
    <div ref={root} data-open={open ? '' : undefined} className="bk-phone fixed inset-0 overflow-hidden text-foreground">
      <main ref={main} className="absolute inset-x-0 top-[env(safe-area-inset-top)] bottom-[env(safe-area-inset-bottom)] z-10" onClickCapture={onLink}>
        {children}
        <button type="button" className="bk-knob" aria-label="Mở bảng điều khiển" aria-expanded={open} inert={open} onClick={() => show(true)}>
          <svg viewBox="0 0 36 36" fill="none" strokeWidth="2" aria-hidden>
            <circle cx="18" cy="18" r="16" fill="var(--background)" stroke="currentColor" opacity=".18" />
            <circle cx="18" cy="18" r="16" stroke="var(--primary)" strokeLinecap="round" strokeDasharray={RING} strokeDashoffset={RING * (1 - read)} />
          </svg>
          <Icon name="menu" className="relative size-4" />
        </button>
      </main>

      <header ref={top} inert={!open} className="bk-top">
        <div className="flex h-14 items-center gap-1 px-1.5">
          <Button variant="ghost" size="icon-lg" aria-label="Thoát chế độ đọc sách" onClick={onExit}><Icon name="close" /></Button>
          <div className="min-w-0 flex-1 text-center">
            <p className="truncate text-xs text-muted-foreground">{course}</p>
            <p className="truncate text-sm font-semibold">{lesson}</p>
          </div>
          {canFullscreen()
            ? <Button variant="ghost" size="icon-lg" aria-label={full ? 'Thu nhỏ cửa sổ' : 'Toàn màn hình'} aria-pressed={full} onClick={onFull}><Icon name={full ? 'shrink' : 'expand'} /></Button>
            : <span className="size-11" />}
        </div>
      </header>

      <button type="button" inert={!open} className="bk-side left-1" aria-label="Trang trước" disabled={first && !prev} onClick={() => onTurn(-1)}><Icon name="left" /></button>
      <button type="button" inert={!open} className="bk-side right-1" aria-label={last ? (next ? `Xong, sang bài ${next.n}` : 'Đọc xong sách') : 'Trang sau'} onClick={() => onTurn(1)}><Icon name="right" /></button>

      <section ref={deck} inert={!open} aria-label="Bảng điều khiển" className="bk-deck">
        <div className="bk-deck-grid">
          {type ? <TypeSettings /> : (
            <>
              <div>
                <div className="flex justify-between gap-3 text-sm tabular-nums"><span className="font-semibold" aria-live="polite">{label}</span><span className="text-muted-foreground">Đã đọc {Math.round(read * 100)}% sách</span></div>
                <input type="range" className="bk-range" aria-label="Trang trong bài" aria-valuetext={label} min={0} max={Math.max(1, pages - 1)} step={1} value={page} disabled={pages < 2}
                  style={{ '--p': `${(page / Math.max(1, pages - 1)) * 100}%` } as CSSProperties} onChange={(e) => onGo(Number(e.target.value))} />
              </div>
              <div className="bk-deck-lessons grid grid-cols-2 gap-2">
                {([[prev, 'Bài trước'], [next, 'Bài sau']] as const).map(([l, name], i) => (
                  <button key={name} type="button" disabled={!l} onClick={() => l && onVisit(l.id)} className={cn('min-w-0 rounded-lg border border-input px-3 py-2 active:bg-sun-soft disabled:opacity-40', i ? 'text-right' : 'text-left')}>
                    <span className="block text-xs text-muted-foreground">{name}</span>
                    <span className="block truncate text-sm font-medium">{l ? `${l.n}. ${l.title}` : i ? 'Hết sách' : 'Đầu sách'}</span>
                  </button>
                ))}
              </div>
            </>
          )}
          <div className={cn('grid grid-cols-3 gap-2', type && 'col-span-full')}>
            <Tool icon="course" label="Mục lục" onClick={onContents} />
            <Tool icon="textsize" label="Chữ và nền" on={type} onClick={() => setType((t) => !t)} />
            <Tool icon="check" label="Đọc tiếp" onClick={() => show(false)} />
          </div>
        </div>
      </section>

      {!seen && <Hint onDone={() => setItem('bookHint', true)} />}
    </div>
  )
}

function Tool({ icon, label, on, onClick }: { icon: 'course' | 'textsize' | 'check'; label: string; on?: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={cn('flex h-14 flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium active:bg-sun-soft', on && 'bg-sun text-sun-foreground')}>
      <Icon name={icon} className="size-5" />{label}
    </button>
  )
}

/** Lần đầu đọc trên điện thoại: chỉ ba vùng chạm. Chạm đâu cũng đóng */
function Hint({ onDone }: { onDone: () => void }) {
  return (
    <div className="bk-hint text-center text-sm" role="dialog" aria-modal="true" aria-label="Cách đọc sách" onClick={onDone}>
      <div className="flex flex-col items-center justify-center gap-3 px-2"><Icon name="left" className="size-7" />Chạm mép trái để lật về</div>
      <div className="flex flex-col items-center justify-center gap-4 border-x border-dashed border-white/35 px-4">
        <Icon name="hand" className="size-9" />
        <p className="text-base font-semibold">Chạm giữa trang để mở bảng điều khiển</p>
        <p className="text-white/80">Hoặc bấm nút tròn ở góc dưới bên phải</p>
        <Button autoFocus size="lg" className="mt-2 bg-sun text-sun-foreground hover:bg-sun" onClick={onDone}>Bắt đầu đọc</Button>
      </div>
      <div className="flex flex-col items-center justify-center gap-3 px-2"><Icon name="right" className="size-7" />Chạm mép phải hoặc vuốt để lật tiếp</div>
    </div>
  )
}
