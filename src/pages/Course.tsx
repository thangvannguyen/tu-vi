import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { BookCover } from '@/components/book/BookCover'
import { BookLink } from '@/components/book/BookLink'
import { Container, CourseProgress } from '@/components/common'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { COURSE_PARTS } from '@/data/courses'
import { useMark } from '@/lib/book'
import { courseStats, findCourse, flatLessons } from '@/lib/courses'
import { resetCourse, useProgress } from '@/lib/store'
import { useTitle } from '@/lib/use-title'
import { cn } from '@/lib/utils'
import NotFound from './NotFound'

const HOW = ['Học theo thứ tự, mỗi ngày 1–2 bài.', 'Bấm thử mọi sơ đồ, công cụ trong bài.', 'Đọc lại phần Ghi nhớ cuối bài rồi đánh dấu đã học.', 'Lập lá số của chính mình để thực hành.']

function Facts({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="border-b border-rule pb-3 text-2xl font-semibold text-primary">{title}</h2>
      <ul className="divide-y">{items.map((x) => <li key={x} className="py-3 text-[0.95rem] leading-relaxed">{x}</li>)}</ul>
    </section>
  )
}

export default function CoursePage() {
  const { cid = '' } = useParams()
  // key: đổi khóa thì mở lại đúng phần đang học
  return <CourseView key={cid} cid={cid} />
}

function CourseView({ cid }: { cid: string }) {
  const c = findCourse(cid), parts = COURSE_PARTS[cid]
  useTitle(c?.title)
  const prog = useProgress(), mark = useMark(cid)
  const [open, setOpen] = useState<Record<string, boolean>>(() => {
    const all = flatLessons(cid), now = all.find((l) => !prog[cid]?.[l.id]?.done) ?? all[0]
    return now ? { [now.part.id]: true } : {}
  })
  if (!c || !parts) return <NotFound />
  const pr = prog[cid] ?? {}, all = flatLessons(cid), st = courseStats(cid, prog)
  const next = all.find((l) => !pr[l.id]?.done) ?? all[0]
  const marked = all.find((l) => l.id === mark?.l), allOpen = parts.every((p) => open[p.id])

  return (
    <>
      <section className="bg-panel text-panel-foreground">
        <Container className="grid items-center gap-x-14 gap-y-8 py-8 sm:grid-cols-[minmax(0,1fr)_12rem] sm:py-12 lg:grid-cols-[minmax(0,1fr)_15rem]">
          <div>
            <p className="text-panel-muted">{c.level}, {st.total} bài, khoảng {c.hours} giờ</p>
            <h1 className="mt-2 text-4xl leading-[1.08] font-bold text-balance sm:text-5xl">{c.title}</h1>
            <p className="mt-1.5 text-lg font-medium text-sun">{c.sub}</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-panel-muted">{c.long}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="sun" size="lg" asChild><Link to={`/hoc/${cid}/${next.id}`}>{st.done ? `Học tiếp bài ${next.n}` : 'Bắt đầu bài 1'} <Icon name="right" /></Link></Button>
              <Button variant="panel" size="lg" asChild><BookLink cid={cid}><Icon name="course" />{mark ? `Đọc tiếp bài ${marked?.n ?? 1}` : 'Đọc như sách'}</BookLink></Button>
            </div>
            <CourseProgress cid={cid} onPanel className="mt-8 max-w-md" />
            {st.done > 0 && <button type="button" className="mt-1 min-h-11 text-sm text-panel-muted underline underline-offset-4 hover:text-panel-foreground" onClick={() => { if (confirm('Xóa tiến độ của khóa học này?')) resetCourse(cid) }}>Học lại từ đầu</button>}
          </div>
          <BookLink cid={cid} tabIndex={-1} aria-hidden className="hidden transition-transform hover:-translate-y-1 sm:block"><BookCover course={c} /></BookLink>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <div className="flex items-end justify-between gap-4 pb-4">
          <h2 className="text-3xl font-bold text-primary">Mục lục</h2>
          <Button variant="ghost" onClick={() => setOpen(allOpen ? {} : Object.fromEntries(parts.map((p) => [p.id, true])))}>{allOpen ? 'Thu gọn tất cả' : 'Mở tất cả'}</Button>
        </div>
        <div className="border-t border-rule">
          {parts.map((p) => {
            const isOpen = !!open[p.id], doneN = p.lessons.filter((l) => pr[l.id]?.done).length
            return (
              <section key={p.id} className="border-b border-rule">
                <h3>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen((o) => ({ ...o, [p.id]: !o[p.id] }))}
                    className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 px-2 py-4 text-left transition-colors hover:bg-sun-soft lg:grid-cols-[6rem_minmax(0,1fr)_auto]">
                    <span className="col-span-2 text-sm text-muted-foreground lg:col-span-1">{p.no}</span>
                    <span>
                      <span className="block text-lg leading-snug font-bold">{p.title}</span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{p.desc}</span>
                    </span>
                    <span className="flex items-center gap-3 text-sm whitespace-nowrap text-muted-foreground tabular-nums">
                      {p.lessons.length > 0 && (doneN ? `${doneN}/${p.lessons.length} bài` : `${p.lessons.length} bài`)}
                      <Icon name="down" className={cn('transition-transform', isOpen && 'rotate-180')} />
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div className="divide-y border-t pb-4 lg:pl-24">
                    {p.locked && <p className="flex gap-2.5 px-2 py-3 text-muted-foreground"><Icon name="lock" className="mt-0.5" />{p.lockText || 'Sắp cập nhật'}</p>}
                    {p.lessons.map((l) => {
                      const s = pr[l.id] ?? {}, n = all.findIndex((x) => x.id === l.id) + 1
                      return (
                        <Link key={l.id} to={`/hoc/${cid}/${l.id}`} className="group flex items-start gap-4 px-2 py-3 transition-colors hover:bg-sun-soft">
                          <span className={cn('grid size-8 shrink-0 place-items-center rounded font-heading text-base font-semibold', s.done ? 'bg-jade text-on-color' : l.id === next.id ? 'bg-sun text-sun-foreground' : 'bg-muted')}>{s.done ? <Icon name="check" label="Đã học" /> : n}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold group-hover:text-primary">{l.title}</span>
                            {l.sub && <span className="mt-0.5 block text-sm text-muted-foreground">{l.sub}</span>}
                          </span>
                          <span className="shrink-0 pt-0.5 text-right text-sm text-muted-foreground">{l.min} phút</span>
                        </Link>
                      )
                    })}
                    {p.link && (
                      <Link to={p.link.href.slice(1)} className="group flex items-start gap-4 px-2 py-3 transition-colors hover:bg-sun-soft">
                        <span className="grid size-8 shrink-0 place-items-center rounded bg-muted"><Icon name={p.link.i} /></span>
                        <span className="min-w-0 flex-1"><span className="block font-semibold group-hover:text-primary">{p.link.t}</span><span className="mt-0.5 block text-sm text-muted-foreground">{p.link.x}</span></span>
                      </Link>
                    )}
                  </div>
                )}
              </section>
            )
          })}
        </div>
        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">
          <Facts title="Học xong bạn sẽ" items={c.outcomes ?? []} />
          <Facts title="Dành cho ai" items={c.forWho ?? []} />
          <Facts title="Cách học hiệu quả" items={HOW} />
        </div>
        {c.source && <p className="mt-12 max-w-4xl text-sm leading-relaxed text-muted-foreground">Biên soạn, tóm lược và minh họa lại từ giáo án <b className="text-foreground">“{c.source.book}”</b> của tác giả <b className="text-foreground">{c.source.author}</b> ({c.source.year}). {c.source.note}</p>}
      </Container>
    </>
  )
}
