/* Đọc sách: phủ kín màn hình, một cuốn sách mở trên mặt bàn và vài nút mờ.
   Điện thoại: trang giấy là màn hình, công cụ nằm trong ReadPhone.
   Kéo mép giấy / vuốt / mũi tên / dấu cách / lăn chuột để lật; hết bài thì sang bài sau. */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router'
import { BookPages, type Leaving, type PagesHandle, type PagesInfo } from '@/components/book/BookPages'
import { ReadPhone } from '@/components/book/ReadPhone'
import { TypeSettings } from '@/components/book/TypeSettings'
import { Blocks } from '@/components/content/Blocks'
import { LessonNav } from '@/components/content/LessonNav'
import { Md } from '@/components/content/Md'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { applyPaper, canFullscreen, coverColor, enterFullscreen, exitFullscreen, getMark, setMark, useBookFs, usePaper, usePhone } from '@/lib/book'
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
  return (
    <Popover>
      <PopoverTrigger asChild><Button variant="ghost" size="icon-lg" aria-label="Cỡ chữ và màu nền"><Icon name="textsize" /></Button></PopoverTrigger>
      <PopoverContent align="end" className="w-72 gap-4 p-4"><TypeSettings /></PopoverContent>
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
  /* Điện thoại: bảng điều khiển đang mở hay không. Luôn gọi lại được bằng nút ở góc trang */
  const [open, setOpen] = useState(false), lifted = phone && open
  const [info, setInfo] = useState<PagesInfo & { l: string }>({ l: lid, page: 0, pages: 1, at: 0, first: 1, last: 1, total: 1 })

  // Chỗ mở ra khi vào bài: chỗ đọc dở, cuối bài (khi lật ngược) hoặc đầu bài
  const mark = getMark(cid)
  const startAt = mark?.l === lid ? mark.at : st.atEnd ? 1 : 0

  useLayoutEffect(() => applyPaper(paper), [paper])
  useEffect(() => setLast({ c: cid, l: lid }), [cid, lid])
  const onInfo = useCallback((i: PagesInfo) => {
    setInfo({ ...i, l: lid })
    setMark(cid, { l: lid, at: i.page ? i.at : 0 })
  }, [cid, lid])

  const visit = (id: string, atEnd = false) => nav(`/doc/${cid}/${id}`, { replace: true, state: { from: st.from, atEnd } })
  const exit = () => nav(st.from && !st.from.startsWith('/hoc/') ? st.from : st.from ? `/hoc/${cid}/${lid}` : `/khoa-hoc/${cid}`, { replace: true })
  // Lượt mở vừa rời đi: BookPages của bài sau lấy để lật tiếp cho liền mạch
  const leaving = useRef<Leaving | null>(null)
  const takeLeaving = () => { const l = leaving.current; leaving.current = null; return l }
  const onEdge = (d: 1 | -1, l: Leaving) => {
    leaving.current = (d < 0 ? prev : next) ? l : null
    if (d < 0) { if (prev) visit(prev.id, true); return }
    setLesson(cid, lid, { done: true })
    if (next) visit(next.id)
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
    else if (e.key === 'Escape') { if (lifted) setOpen(false); else exit() }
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

  const at = `Trang ${now.first}${now.last > now.first ? `–${now.last}` : ''} / ${now.total}`
  const read = (idx + (now.page + 1) / now.pages) / all.length

  const contents = <Contents cid={cid} lid={lid} title={c.title} from={st.from} phone={phone} open={toc} onOpenChange={setToc}
    onPick={(id) => { setToc(false); setOpen(false); if (id === lid) pages.current?.go(0) }} />
  const book = (
    <BookPages key={`${cid}/${lid}`} ref={pages} startAt={startAt} fontPx={px} heads={[c.title, L.title]} tail={next ? `Lật tiếp sang bài ${next.n}: ${next.title}` : 'Hết sách'} phone={phone} lifted={lifted}
      onTap={() => { if (phone) setOpen((o) => !o) }} onPull={(d) => setOpen((o) => !o || d > 0)} cover={coverColor(cid)} depth={(idx + now.page / now.pages) / all.length}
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
  )

  if (phone) return (
    <>
      <ReadPhone open={open} setOpen={setOpen} course={c.short} lesson={`Bài ${L.n}. ${L.title}`} prev={prev} next={next} page={now.page} pages={now.pages} label={at} read={read} full={full}
        onTurn={(d) => pages.current?.turn(d)} onGo={(p) => pages.current?.go(p)} onVisit={(id) => visit(id)} onContents={() => setToc(true)} onFull={toggleFull} onExit={exit} onLink={onLink}>
        {book}
      </ReadPhone>
      {contents}
    </>
  )

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden bg-(--desk) pt-[env(safe-area-inset-top)] text-foreground">
      <header className="flex h-12 shrink-0 items-center gap-1 px-3 text-muted-foreground">
        <Button variant="ghost" size="icon-lg" aria-label="Thoát chế độ đọc sách" title="Thoát (Esc)" onClick={exit}><Icon name="close" /></Button>
        <p className="min-w-0 flex-1 truncate text-center text-sm lg:invisible">{c.short} · {L.title}</p>
        <Button variant="ghost" size="icon-lg" aria-label="Mục lục" aria-haspopup="dialog" onClick={() => setToc(true)}><Icon name="menu" /></Button>
        <Settings />
        {canFullscreen() && <Button variant="ghost" size="icon-lg" aria-label={full ? 'Thu nhỏ cửa sổ' : 'Toàn màn hình'} title="Toàn màn hình (F)" aria-pressed={full} onClick={toggleFull}><Icon name={full ? 'shrink' : 'expand'} /></Button>}
      </header>

      <main className="relative z-10 min-h-0 flex-1" onClickCapture={onLink}>{book}</main>

      <footer className="shrink-0 pb-[env(safe-area-inset-bottom)]">
        <div className="grid h-12 grid-cols-[1fr_auto_1fr] items-center gap-2 px-5 text-sm text-muted-foreground">
          <Button variant="ghost" size="lg" className="justify-self-start px-3" aria-label="Trang trước" disabled={atStart && !prev} onClick={() => pages.current?.turn(-1)}><Icon name="left" /></Button>
          <p className="tabular-nums" aria-live="polite">{at}</p>
          {atEnd
            ? <Button variant="ghost" size="lg" className="min-w-0 max-w-full justify-self-end px-3 font-semibold text-primary" onClick={() => pages.current?.turn(1)}><span className="truncate">{next ? `Xong, sang bài ${next.n}` : 'Đọc xong sách'}</span><Icon name="right" /></Button>
            : <Button variant="ghost" size="lg" className="justify-self-end px-3" aria-label="Trang sau" onClick={() => pages.current?.turn(1)}><Icon name="right" /></Button>}
        </div>
        <div aria-hidden className="h-0.5 bg-foreground/10"><div className="h-full bg-primary transition-[width] duration-300" style={{ width: `${read * 100}%` }} /></div>
      </footer>
      {contents}
    </div>
  )
}

/** Mục lục: ngăn bên trái trên màn hình rộng, tấm kéo từ dưới lên trên điện thoại. Mở ra là thấy ngay bài đang đọc */
function Contents({ cid, lid, title, from, phone, open, onOpenChange, onPick }: { cid: string; lid: string; title: string; from?: string; phone: boolean; open: boolean; onOpenChange: (o: boolean) => void; onPick: (id: string) => void }) {
  const box = useRef<HTMLDivElement>(null), opener = useRef<HTMLElement | null>(null)
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side={phone ? 'bottom' : 'left'} className={cn('gap-0 p-0', phone ? 'max-h-[82dvh] overflow-hidden rounded-t-[22px] pb-[env(safe-area-inset-bottom)]' : 'w-[min(24rem,88vw)]')}
        onOpenAutoFocus={(e) => {
          opener.current = document.activeElement as HTMLElement | null
          const now = box.current?.querySelector<HTMLElement>('[aria-current]')
          if (now) { e.preventDefault(); now.focus({ preventScroll: true }); now.scrollIntoView({ block: 'center' }) }
        }}
        onCloseAutoFocus={(e) => { e.preventDefault(); opener.current?.focus({ preventScroll: true }) }}>
        <SheetHeader className="border-b border-rule p-4 pr-12">
          <SheetTitle className="text-left text-base font-bold">Mục lục</SheetTitle>
          <SheetDescription>{title}</SheetDescription>
        </SheetHeader>
        <div ref={box} className="min-h-0 overflow-y-auto overscroll-contain p-2">
          <LessonNav cid={cid} lid={lid} base="doc" replace state={{ from }} onPick={onPick} />
        </div>
      </SheetContent>
    </Sheet>
  )
}
