import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'
import { motion, useScroll, useSpring } from 'motion/react'
import { toast } from 'sonner'
import { Blocks } from '@/components/content/Blocks'
import { Md } from '@/components/content/Md'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { setLast, setLesson, useProgress, useStored, setItem } from '@/lib/store'
import { COURSE_PARTS } from '@/data/courses'
import { courseStats, findCourse, flatLessons, type FlatLesson } from '@/lib/courses'
import { tocOf } from '@/lib/lesson-blocks'
import { useTitle } from '@/lib/use-title'
import { cn } from '@/lib/utils'
import NotFound from './NotFound'

const FS = ['text-[0.98rem]', 'text-[1.0625rem]', 'text-[1.15rem]', 'text-[1.25rem]']

/* Danh sách bài theo phần — dùng cho cột trái (máy tính) và ngăn trượt (điện thoại) */
function LessonNav({ cid, lid, onPick }: { cid: string; lid: string; onPick?: () => void }) {
  const prog = useProgress(), pr = prog[cid] || {}, all = flatLessons(cid)
  const [open, setOpen] = useState<Record<string, boolean>>(() => ({ [all.find((l) => l.id === lid)?.part.id || '']: true }))
  return (
    <nav aria-label="Bài trong khóa" className="divide-y">
      {COURSE_PARTS[cid].map((p) => {
        const isOpen = open[p.id]
        return (
          <div key={p.id}>
            <button type="button" onClick={() => setOpen((o) => ({ ...o, [p.id]: !o[p.id] }))} aria-expanded={!!isOpen} className="flex min-h-11 w-full items-start gap-2 px-2 py-2.5 text-left hover:bg-sun-soft">
              <Icon name="down" className={cn('mt-0.5 size-4 text-muted-foreground transition-transform', !isOpen && '-rotate-90')} />
              <span className="min-w-0"><span className="block text-xs text-muted-foreground">{p.no}</span><span className="block text-sm font-bold">{p.title}</span></span>
            </button>
            {isOpen && (
              <div className="mb-3">
                {p.lessons.map((l) => {
                  const n = all.findIndex((x) => x.id === l.id) + 1, on = l.id === lid, done = pr[l.id]?.done
                  return (
                    <Link key={l.id} to={`/hoc/${cid}/${l.id}`} onClick={onPick} aria-current={on ? 'page' : undefined}
                      className={cn('flex gap-2.5 px-2 py-2 text-sm leading-snug transition-colors', on ? 'bg-sun font-bold text-sun-foreground' : 'text-muted-foreground hover:bg-sun-soft hover:text-foreground')}>
                      <span className={cn('mt-px w-5 shrink-0 text-right text-xs tabular-nums')}>{done ? <Icon name="check" className={cn('size-4', !on && 'text-jade')} /> : n}</span>
                      <span>{l.title}</span>
                    </Link>
                  )
                })}
                {p.locked && <p className="flex items-center gap-2 px-2 py-2 text-sm text-muted-foreground"><Icon name="lock" className="size-3.5" />Sắp cập nhật</p>}
                {p.link && <Link to={p.link.href.slice(1)} onClick={onPick} className="flex items-center gap-2 px-2 py-2 pl-9 text-sm text-primary hover:bg-sun-soft"><Icon name={p.link.i} className="size-4" />{p.link.t}</Link>}
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )
}

function PrevNext({ prev, next, cid }: { prev?: FlatLesson; next?: FlatLesson; cid: string }) {
  return (
    <nav aria-label="Bài trước và sau" className="mt-12">
      <Link to={next ? `/hoc/${cid}/${next.id}` : `/khoa-hoc/${cid}`} className="group flex items-center gap-5 bg-panel p-6 text-panel-foreground sm:p-8">
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-panel-muted">{next ? `Bài tiếp theo, ${next.min} phút` : 'Hết khóa học'}</span>
          <span className="mt-1 block font-heading text-2xl leading-[1.15] font-semibold group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4 sm:text-3xl">{next ? next.title : 'Về trang khóa học'}</span>
        </span>
        <span className="grid size-12 shrink-0 place-items-center rounded bg-sun text-sun-foreground"><Icon name="right" className="size-6" /></span>
      </Link>
      {prev && <Link to={`/hoc/${cid}/${prev.id}`} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground hover:underline"><Icon name="left" className="size-4" />Bài trước: {prev.title}</Link>}
    </nav>
  )
}

export default function LessonPage() {
  const { cid = '', lid = '' } = useParams()
  const c = findCourse(cid), all = flatLessons(cid)
  const idx = all.findIndex((l) => l.id === lid), L = all[idx]
  useTitle(L?.title)
  const prog = useProgress()
  const fs = useStored<number>('fs', 1)
  const [sheet, setSheet] = useState(false)
  const [active, setActive] = useState('')
  const toc = useMemo(() => (L ? tocOf(L.blocks) : []), [L])
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })

  useEffect(() => { if (L) setLast({ c: cid, l: lid }) }, [cid, lid, L])
  useEffect(() => {
    if (toc.length < 2 || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }), { rootMargin: '-15% 0px -75% 0px' })
    toc.forEach((t) => { const el = document.getElementById(t.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [toc])

  if (!c || !L) return <NotFound />
  const st = courseStats(cid, prog), done = !!prog[cid]?.[lid]?.done
  const prev = all[idx - 1], next = all[idx + 1]
  const toggleDone = () => { setLesson(cid, lid, { done: !done }); if (!done) toast.success('Đã lưu tiến độ bài học') }

  return (
    <div className="mx-auto grid max-w-[96rem] lg:grid-cols-[19rem_minmax(0,1fr)] xl:grid-cols-[19rem_minmax(0,1fr)_16rem]">
      <motion.div style={{ scaleX: bar }} className="fixed inset-x-0 top-14 z-30 h-1 origin-left bg-sun" />

      {/* Cột trái: mục lục khóa (máy tính) */}
      <aside className="hidden border-r border-rule lg:block">
        <div className="sticky top-14 flex max-h-[calc(100svh-3.5rem)] flex-col">
          <div className="border-b border-rule p-4">
            <Link to={`/khoa-hoc/${cid}`} className="flex items-start gap-2 text-sm font-semibold hover:text-primary"><Icon name="left" className="mt-0.5 size-4" />{c.title}</Link>
            <Progress value={st.pct} className="mt-3 h-1.5" />
            <p className="mt-1.5 text-xs text-muted-foreground">Đã học {st.done}/{st.total} bài</p>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain p-2"><LessonNav cid={cid} lid={lid} /></div>
        </div>
      </aside>

      <article className="min-w-0 px-4 pt-6 pb-28 sm:px-8 lg:px-12 lg:pt-10 lg:pb-20">
        <div className="mx-auto max-w-[46rem]">
          <header className="border-b border-rule pb-8">
            <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
              <p>{L.part.no}, bài {L.n} trên {all.length}, {L.min} phút đọc</p>
              <div className="flex shrink-0">
                <Button variant="ghost" size="icon" aria-label="Chữ nhỏ hơn" disabled={fs <= 0} onClick={() => setItem('fs', Math.max(0, fs - 1))}><span className="text-sm font-semibold">A−</span></Button>
                <Button variant="ghost" size="icon" aria-label="Chữ lớn hơn" disabled={fs >= 3} onClick={() => setItem('fs', Math.min(3, fs + 1))}><span className="text-lg font-semibold">A+</span></Button>
              </div>
            </div>
            <h1 className="mt-4 text-[2.75rem] leading-[1.08] font-bold text-balance text-primary sm:text-6xl">{L.title}</h1>
            {L.sub && <p className="mt-3 text-lg text-muted-foreground sm:text-xl">{L.sub}</p>}
          </header>

          {L.goals && (
            <div className="border-b border-rule py-6">
              <p className="font-bold">Học xong bài này, bạn sẽ</p>
              <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {L.goals.map((g, i) => <li key={i} className="flex gap-3 text-[0.95rem] leading-relaxed"><Icon name="check" className="mt-0.5 size-4.5 text-primary" /><span><Md x={g} /></span></li>)}
              </ul>
            </div>
          )}

          <div className={cn('prose-lesson mt-8', FS[fs] || FS[1])}>
            <Blocks key={lid} blocks={L.blocks} />
          </div>

          {L.remember && (
            <section className="mt-14 bg-sun p-6 text-sun-foreground sm:p-8">
              <h2 className="text-3xl font-bold">Ghi nhớ</h2>
              <ul className="mt-3 divide-y divide-sun-foreground/25 [&_strong]:text-inherit">
                {L.remember.map((r, i) => <li key={i} className="py-3 leading-relaxed"><Md x={r} /></li>)}
              </ul>
            </section>
          )}

          <div className="mt-8">
            <Button variant="outline" size="lg" onClick={toggleDone} className={cn('w-full sm:w-auto', done && 'border-jade text-jade')}>
              <Icon name={done ? 'checkc' : 'check'} />{done ? 'Đã hoàn thành' : 'Đánh dấu đã học xong'}
            </Button>
          </div>
          <PrevNext prev={prev} next={next} cid={cid} />
        </div>
      </article>

      {/* Cột phải: mục lục trong bài */}
      {toc.length > 1 && (
        <aside className="hidden xl:block">
          <div className="sticky top-14 max-h-[calc(100svh-3.5rem)] overflow-y-auto py-10 pr-6">
            <p className="border-b border-rule pb-2 text-sm font-bold">Trong bài</p>
            <nav className="mt-1">
              {toc.map((t) => (
                <a key={t.id} href={`#${t.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}
                  className={cn('block py-2 text-sm leading-snug transition-colors', active === t.id ? 'font-bold text-primary' : 'text-muted-foreground hover:text-foreground')}>
                  {t.text}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      )}

      {/* Thanh đáy (điện thoại): mục lục và chuyển bài */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-rule bg-background pb-[env(safe-area-inset-bottom)] lg:hidden">
        <Sheet open={sheet} onOpenChange={setSheet}>
          <SheetTrigger asChild>
            <button type="button" className="flex min-h-14 min-w-0 flex-1 items-center gap-3 px-4 text-left"><Icon name="menu" /><span className="font-semibold">Mục lục</span><span className="ml-auto text-sm text-muted-foreground">Bài {L.n}/{all.length}</span></button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[min(22rem,88vw)] gap-0 p-0">
            <SheetHeader className="border-b border-rule p-4 pr-12">
              <SheetTitle className="text-left text-base font-bold">{c.title}</SheetTitle>
              <Progress value={st.pct} className="mt-2 h-1.5" />
              <SheetDescription className="text-xs">Đã học {st.done}/{st.total} bài</SheetDescription>
            </SheetHeader>
            <div className="overflow-y-auto p-2"><LessonNav cid={cid} lid={lid} onPick={() => setSheet(false)} /></div>
          </SheetContent>
        </Sheet>
        {prev && <Link to={`/hoc/${cid}/${prev.id}`} aria-label={`Bài trước: ${prev.title}`} className="grid w-14 place-items-center border-l border-rule"><Icon name="left" /></Link>}
        {next && <Link to={`/hoc/${cid}/${next.id}`} aria-label={`Bài tiếp theo: ${next.title}`} className="grid w-16 place-items-center border-l border-rule bg-sun text-sun-foreground"><Icon name="right" /></Link>}
      </div>
    </div>
  )
}
