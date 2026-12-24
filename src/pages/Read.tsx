/* Đọc sách: phủ kín màn hình, một cuốn sách mở trên mặt bàn và vài nút mờ.
   Kéo mép giấy / vuốt / mũi tên / dấu cách / lăn chuột để lật; hết bài thì sang bài sau. */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router'
import { BookPages, type Leaving, type PagesHandle, type PagesInfo } from '@/components/book/BookPages'
import { Blocks } from '@/components/content/Blocks'
import { LessonNav } from '@/components/content/LessonNav'
import { Md } from '@/components/content/Md'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { applyPaper, BOOK_FS, canFullscreen, coverColor, enterFullscreen, exitFullscreen, getMark, PAPERS, setMark, useBookFs, usePaper, usePhone } from '@/lib/book'
import { findCourse, flatLessons } from '@/lib/courses'
import { setLast, setLesson } from '@/lib/store'
import { useTitle } from '@/lib/use-title'
import { cn } from '@/lib/utils'
import NotFound from './NotFound'

interface ReadState { from?: string; atEnd?: boolean }

export default function ReadPage() {
  const { cid = '', lid } = useParams(), { state } = useLocation()
  const all = flatLessons(cid)
  if (!all.length || (lid && !all.some((l) => l.id === lid))) return <NotFound />
  if (!lid) {
    const mark = getMark(cid), l = all.find((x) => x.id === mark?.l) ?? all[0]
    return <Navigate to={`/doc/${cid}/${l.id}`} replace state={state} />
  }
  return <Reader cid={cid} lid={lid} />
}

function useFullscreen() {
  const [on, setOn] = useState(() => !!document.fullscreenElement)
  useEffect(() => {
    const f = () => setOn(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', f)
    return () => document.removeEventListener('fullscreenchange', f)
  }, [])
  return on
}

function Settings() {
  const fs = useBookFs(), { paper, setPaper } = usePaper()
  return (
    <Popover>
      <PopoverTrigger asChild><Button variant="ghost" size="icon-lg" aria-label="Cỡ chữ và màu nền"><Icon name="textsize" /></Button></PopoverTrigger>
      <PopoverContent align="end" className="w-72 gap-4 p-4">
        <div>
          <p className="mb-2 font-semibold">Cỡ chữ</p>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <Button variant="outline" size="lg" aria-label="Chữ nhỏ hơn" disabled={fs.i <= 0} onClick={() => fs.set(fs.i - 1)}><span className="text-sm">A−</span></Button>
            <span className="w-10 text-center tabular-nums" aria-live="polite">{fs.i + 1}/{BOOK_FS.length}</span>
            <Button variant="outline" size="lg" aria-label="Chữ lớn hơn" disabled={fs.i >= BOOK_FS.length - 1} onClick={() => fs.set(fs.i + 1)}><span className="text-lg">A+</span></Button>
          </div>
        </div>
        <div>
          <p className="mb-2 font-semibold">Màu nền</p>
          <div className="grid grid-cols-3 gap-2">
            {PAPERS.map((p) => (
              <button key={p.id} type="button" aria-pressed={paper === p.id} onClick={() => setPaper(p.id)} style={{ background: p.bg, color: p.fg }}
                className={cn('h-11 rounded border border-input font-medium', paper === p.id && 'outline-2 outline-offset-2 outline-primary')}>{p.label}</button>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

function Reader({ cid, lid }: { cid: string; lid: string }) {
  const nav = useNavigate(), { state } = useLocation(), st = (state ?? {}) as ReadState
  const c = findCourse(cid)!, all = flatLessons(cid)
  const idx = all.findIndex((l) => l.id === lid), L = all[idx], prev = all[idx - 1], next = all[idx + 1]
  useTitle(L.title)
  const { px } = useBookFs(), { paper } = usePaper(), full = useFullscreen(), phone = usePhone()
  const [toc, setToc] = useState(false)
  const pages = useRef<PagesHandle>(null)
  /* Điện thoại: thanh công cụ hiện vài giây lúc mới mở rồi ẩn, chạm giữa trang để gọi lại */
  const [bars, setBars] = useState(true), hide = useRef(0)
  useEffect(() => { hide.current = window.setTimeout(() => setBars(false), 2600); return () => window.clearTimeout(hide.current) }, [])
  const keepBars = () => window.clearTimeout(hide.current)
  // Bỏ cả tiêu điểm đang nằm trên thanh, nếu không thanh sẽ bị giữ lại
  const hideBars = () => { setBars(false); const a = document.activeElement; if (phone && a instanceof HTMLElement && a.closest('.bk-bar')) a.blur() }
  const off = bars ? undefined : ''
  const [info, setInfo] = useState<PagesInfo & { l: string }>({ l: lid, page: 0, pages: 1, at: 0, first: 1, last: 1, total: 1 })

  // Chỗ mở ra khi vào bài: chỗ đọc dở, cuối bài (khi lật ngược) hoặc đầu bài
  const mark = getMark(cid)
  const startAt = mark?.l === lid ? mark.at : st.atEnd ? 1 : 0

  useLayoutEffect(() => applyPaper(paper), [paper])
  useEffect(() => setLast({ c: cid, l: lid }), [cid, lid])
  const shown = useRef('')
  const onInfo = useCallback((i: PagesInfo) => {
    setInfo({ ...i, l: lid })
    if (shown.current && shown.current !== `${lid}/${i.page}`) setBars(false)
    shown.current = `${lid}/${i.page}`
    setMark(cid, { l: lid, at: i.page ? i.at : 0 })
  }, [cid, lid])

  const open = (id: string, atEnd = false) => nav(`/doc/${cid}/${id}`, { replace: true, state: { from: st.from, atEnd } })
  const exit = () => nav(st.from && !st.from.startsWith('/hoc/') ? st.from : st.from ? `/hoc/${cid}/${lid}` : `/khoa-hoc/${cid}`, { replace: true })
  // Lượt mở vừa rời đi: BookPages của bài sau lấy để lật tiếp cho liền mạch
  const leaving = useRef<Leaving | null>(null)
  const takeLeaving = () => { const l = leaving.current; leaving.current = null; return l }
  const onEdge = (d: 1 | -1, l: Leaving) => {
    hideBars()
    leaving.current = (d < 0 ? prev : next) ? l : null
    if (d < 0) { if (prev) open(prev.id, true); return }
    setLesson(cid, lid, { done: true })
    if (next) open(next.id)
    else nav(`/khoa-hoc/${cid}`, { replace: true })
  }
  const toggleFull = () => (full ? exitFullscreen() : enterFullscreen())

  const onKey = (e: KeyboardEvent) => {
    const t = e.target as Element
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || t.closest?.('input, select, textarea, [role="dialog"], [role="slider"], [role="radio"], [role="tab"]')) return
    const p = pages.current
    if (e.key === ' ' && t.closest?.('button, a, summary')) return
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) p?.turn(1)
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === ' ') p?.turn(-1)
    else if (e.key === 'Home') p?.go(0)
    else if (e.key === 'End') p?.go(Infinity)
    else if (e.key === 'f' || e.key === 'F') toggleFull()
    else if (e.key === 'Escape') exit()
    else return
    e.preventDefault()
  }
  const key = useRef(onKey)
  useEffect(() => { key.current = onKey })
  useEffect(() => {
    const f = (e: KeyboardEvent) => key.current(e)
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }, [])

  // Liên kết tới bài khác trong lúc đọc: mở luôn ở chế độ đọc sách
  const onLink = (e: React.MouseEvent) => {
    const m = (e.target as Element).closest('a')?.getAttribute('href')?.match(/^#\/hoc\/([^/]+)\/([^/?]+)/)
    if (!m || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    nav(`/doc/${m[1]}/${m[2]}`, { state: { from: st.from } })
  }

  const now = info.l === lid ? info : { page: 0, pages: 1, first: 1, last: 1, total: 1 }
  const atEnd = now.page >= now.pages - 1, atStart = now.page === 0

  return (
    <div className="bk-reader fixed inset-0 flex flex-col overflow-hidden bg-(--desk) pt-[env(safe-area-inset-top)] text-foreground">
      <header data-off={off} onPointerDown={keepBars} className="bk-bar bk-bar-top shrink-0 text-muted-foreground"><div className="flex h-12 items-center gap-1 px-1 sm:px-3">
        <Button variant="ghost" size="icon-lg" aria-label="Thoát chế độ đọc sách" title="Thoát (Esc)" onClick={exit}><Icon name="close" /></Button>
        <p className="min-w-0 flex-1 truncate text-center text-sm lg:invisible">{c.short}<span className="hidden sm:inline"> · {L.title}</span></p>
        <Sheet open={toc} onOpenChange={setToc}>
          <SheetTrigger asChild><Button variant="ghost" size="icon-lg" aria-label="Mục lục"><Icon name="menu" /></Button></SheetTrigger>
          <SheetContent side="left" className="w-[min(24rem,88vw)] gap-0 p-0">
            <SheetHeader className="border-b border-rule p-4 pr-12">
              <SheetTitle className="text-left text-base font-bold">Mục lục</SheetTitle>
              <SheetDescription>{c.title}</SheetDescription>
            </SheetHeader>
            <div className="overflow-y-auto p-2">
              <LessonNav cid={cid} lid={lid} base="doc" replace state={{ from: st.from }} onPick={(id) => { setToc(false); if (id === lid) pages.current?.go(0) }} />
            </div>
          </SheetContent>
        </Sheet>
        <Settings />
        {canFullscreen() && <Button variant="ghost" size="icon-lg" aria-label={full ? 'Thu nhỏ cửa sổ' : 'Toàn màn hình'} title="Toàn màn hình (F)" aria-pressed={full} onClick={toggleFull}><Icon name={full ? 'shrink' : 'expand'} /></Button>}
      </div></header>

      <main className="relative z-10 min-h-0 flex-1 max-sm:mb-[env(safe-area-inset-bottom)]" onClickCapture={onLink}>
          <BookPages key={`${cid}/${lid}`} ref={pages} startAt={startAt} fontPx={px} heads={[c.title, L.title]} tail={next ? `Lật tiếp sang bài ${next.n}: ${next.title}` : 'Hết sách'} phone={phone} onLift={hideBars} onTap={() => { keepBars(); setBars((b) => !b) }} cover={coverColor(cid)} depth={(idx + now.page / now.pages) / all.length}
            takeLeaving={takeLeaving} onInfo={onInfo} onEdge={onEdge}>
            <header className="book-open">
              <p className="book-open-no">{L.part.no}, bài {L.n}</p>
              <h1>{L.title}</h1>
              {L.sub && <p className="book-open-sub">{L.sub}</p>}
            </header>
            <div className="book-flow"><Blocks blocks={L.blocks} /></div>
            {L.remember && (
              <section className="book-remember">
                <h2>Ghi nhớ</h2>
                <ul>{L.remember.map((r, i) => <li key={i}><Md x={r} /></li>)}</ul>
              </section>
            )}
          </BookPages>
      </main>

      <footer data-off={off} onPointerDown={keepBars} className="bk-bar bk-bar-bottom shrink-0 pb-[env(safe-area-inset-bottom)]">
        <div className="grid h-12 grid-cols-[1fr_auto_1fr] items-center gap-2 px-2 text-sm text-muted-foreground sm:px-5">
          <Button variant="ghost" size="lg" className="justify-self-start px-3" aria-label="Trang trước" disabled={atStart && !prev} onClick={() => pages.current?.turn(-1)}><Icon name="left" /></Button>
          <p className="tabular-nums" aria-live="polite">Trang {now.first}{now.last > now.first && `–${now.last}`} / {now.total}</p>
          {atEnd
            ? <Button variant="ghost" size="lg" className="min-w-0 max-w-full justify-self-end px-3 font-semibold text-primary" onClick={() => pages.current?.turn(1)}><span className="truncate">{next ? `Xong, sang bài ${next.n}` : 'Đọc xong sách'}</span><Icon name="right" /></Button>
            : <Button variant="ghost" size="lg" className="justify-self-end px-3" aria-label="Trang sau" onClick={() => pages.current?.turn(1)}><Icon name="right" /></Button>}
        </div>
        <div aria-hidden className="h-0.5 bg-foreground/10"><div className="h-full bg-primary transition-[width] duration-300" style={{ width: `${((idx + (now.page + 1) / now.pages) / all.length) * 100}%` }} /></div>
      </footer>
    </div>
  )
}
