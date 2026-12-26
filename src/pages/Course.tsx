/* Một khóa: bản đồ sao các bài ở đầu trang, mục lục mở sẵn theo từng phần, rồi học xong làm được gì */
import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { BookCover } from '@/components/book/BookCover'
import { BookLink } from '@/components/book/BookLink'
import { Container } from '@/components/common'
import { LessonOrbit } from '@/components/course/LessonOrbit'
import { TermArt } from '@/components/glossary/TermArt'
import { Icon } from '@/components/icons'
import { SectionTabs } from '@/components/SectionTabs'
import { COURSE_PARTS, COURSES } from '@/data/courses'
import { partArt } from '@/data/courses/part-art'
import { useMark } from '@/lib/book'
import { courseStats, findCourse, flatLessons } from '@/lib/courses'
import { resetCourse, useProgress } from '@/lib/store'
import { useTitle } from '@/lib/use-title'
import { cn } from '@/lib/utils'
import NotFound from './NotFound'

const HOW = ['Học theo thứ tự, mỗi ngày 1–2 bài.', 'Bấm thử mọi sơ đồ, công cụ trong bài.', 'Đọc lại phần Ghi nhớ cuối bài rồi đánh dấu đã học.', 'Lập lá số của chính mình để thực hành.']
const H2 = 'text-3xl leading-none font-extrabold text-balance text-primary sm:text-4xl wide:text-5xl'

export default function CoursePage() {
  const { cid = '' } = useParams()
  return <CourseView key={cid} cid={cid} />
}

function CourseView({ cid }: { cid: string }) {
  const c = findCourse(cid), parts = COURSE_PARTS[cid]
  useTitle(c?.title)
  const prog = useProgress(), mark = useMark(cid)
  const tabs = useMemo(() => [...(parts ?? []).map((p) => ({ id: `phan-${p.id}`, tab: p.title })), { id: 'ket-qua', tab: 'Học xong làm được gì' }], [parts])
  if (!c || !parts) return <NotFound />
  const pr = prog[cid] ?? {}, all = flatLessons(cid), st = courseStats(cid, prog)
  const next = all.find((l) => !pr[l.id]?.done) ?? all[0], marked = all.find((l) => l.id === mark?.l)
  const after = COURSES[COURSES.indexOf(c) + 1]

  return (
    <>
      <section className="overflow-hidden bg-[#1d0519] text-panel-foreground">
        <Container className="grid items-center gap-x-14 gap-y-8 py-7 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-x-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] wide:grid-cols-[minmax(0,1fr)_minmax(0,33rem)] wide:py-10">
          <div>
            <p className="text-panel-muted">{c.level}, {st.total} bài, khoảng {c.hours} giờ</p>
            <h1 className="mt-2 text-[clamp(2.75rem,5vw,6rem)] leading-[.98] font-extrabold text-balance">{c.title}</h1>
            <p className="mt-3 text-xl font-semibold text-sun">{c.sub}</p>
            <p className="mt-3 max-w-xl leading-relaxed text-panel-muted">{c.desc}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link to={`/hoc/${cid}/${next.id}`} className="inline-flex h-13 items-center gap-2.5 rounded-full bg-sun px-7 text-lg font-semibold text-sun-foreground transition-colors hover:bg-[#ffd75c]">{st.done ? `Học tiếp bài ${next.n}` : 'Bắt đầu bài 1'}<Icon name="right" /></Link>
              <BookLink cid={cid} className="inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-1 underline-offset-4 hover:decoration-2"><Icon name="course" />{mark ? `Đọc sách tiếp bài ${marked?.n ?? 1}` : 'Đọc như sách'}</BookLink>
            </div>
            {st.done > 0 && (
              <p className="mt-5 flex flex-wrap items-center gap-x-4 text-panel-muted">
                <span>Đã học {st.done} trên {st.total} bài.</span>
                <button type="button" className="min-h-11 underline underline-offset-4 hover:text-panel-foreground" onClick={() => { if (confirm('Xóa tiến độ của khóa học này?')) resetCourse(cid) }}>Học lại từ đầu</button>
              </p>
            )}
          </div>
          <div className="mx-auto w-full max-w-[20rem] md:max-w-[33rem]">
            <LessonOrbit course={c} parts={parts} done={(id) => !!pr[id]?.done} next={next.id} />
            <p className="mt-4 text-center text-sm text-panel-muted">Mỗi ngôi sao là một bài. Học xong bài nào, sao ấy sáng lên.</p>
          </div>
        </Container>
      </section>

      <SectionTabs parts={tabs} />
      {parts.map((p) => {
        const doneN = p.lessons.filter((l) => pr[l.id]?.done).length
        return (
          <section key={p.id} id={`phan-${p.id}`} className="scroll-mt-16 border-b border-rule">
            <Container className="grid gap-x-14 gap-y-4 py-7 sm:py-10 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] wide:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] wide:py-14">
              <div className="self-start max-lg:grid max-lg:grid-cols-[4.5rem_minmax(0,1fr)] max-lg:items-center max-lg:gap-x-5 lg:sticky lg:top-34">
                <TermArt term={partArt(cid, p.id)} className="w-full lg:w-24 wide:w-32" />
                <div className="lg:mt-5">
                  <p className="text-muted-foreground">{p.no}{p.lessons.length > 0 && `, ${doneN ? `đã học ${doneN}/${p.lessons.length}` : p.lessons.length} bài`}</p>
                  <h2 className={cn(H2, 'mt-1')}>{p.title}</h2>
                </div>
                <p className="mt-3 leading-relaxed max-lg:col-span-2">{p.desc}</p>
              </div>
              <div>
                {p.locked && <p className="flex gap-2.5 text-muted-foreground"><Icon name="lock" className="mt-0.5" />{p.lockText || 'Sắp cập nhật'}</p>}
                <ol className={cn('gap-x-10', p.lessons.length > 3 && 'md:columns-2')}>
                  {p.lessons.map((l) => {
                    const done = !!pr[l.id]?.done, now = l.id === next.id, n = all.findIndex((x) => x.id === l.id) + 1
                    return (
                      <li key={l.id} className="break-inside-avoid">
                        <Link to={`/hoc/${cid}/${l.id}`} className="group grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3 py-2 wide:py-3">
                          <span className={cn('grid size-10 place-items-center rounded-full font-heading text-2xl leading-none font-extrabold', done ? 'bg-jade text-on-color' : now ? 'bg-sun text-sun-foreground' : 'text-primary')}>{done ? <Icon name="check" label="Đã học" /> : n}</span>
                          <span className="min-w-0 pt-1">
                            <span className="block leading-snug font-semibold underline-offset-4 group-hover:underline wide:text-lg">{l.title}</span>
                            <span className="mt-0.5 block text-sm wide:text-base leading-normal text-muted-foreground">{l.sub && `${l.sub}${/[.?!…]$/.test(l.sub) ? '' : '.'} `}<span className="whitespace-nowrap">{l.min} phút</span></span>
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ol>
                {p.link && <p className="mt-4 pl-14 leading-relaxed"><Link to={p.link.href.slice(1)} className="font-semibold text-primary underline decoration-1 underline-offset-4 hover:decoration-2">{p.link.t}</Link><span className="block text-muted-foreground">{p.link.x}</span></p>}
              </div>
            </Container>
          </section>
        )
      })}

      <section id="ket-qua" className="scroll-mt-16">
        <Container className="py-10 sm:py-14 wide:py-18">
          <h2 className="text-5xl leading-[.95] font-extrabold text-balance text-primary sm:text-6xl">Học xong làm được gì?</h2>
          <ul className="mt-8 grid gap-x-12 gap-y-5 sm:mt-10 sm:grid-cols-2">
            {c.outcomes?.map((x) => <li key={x} className="flex gap-3.5 leading-snug wide:text-lg font-medium"><span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-jade text-on-color"><Icon name="check" className="size-4" /></span>{x}</li>)}
          </ul>
          <div className="mt-12 grid gap-x-12 gap-y-9 border-t border-rule pt-9 sm:grid-cols-2">
            {([['Dành cho ai', c.forWho ?? []], ['Học thế nào cho vào', HOW]] as const).map(([t, items]) => (
              <div key={t}><h3 className="font-heading text-3xl leading-none font-extrabold">{t}</h3><ul className="mt-4 space-y-2.5 leading-relaxed">{items.map((x) => <li key={x}>{x}</li>)}</ul></div>
            ))}
          </div>
          {after?.status === 'open' && (
            <Link to={`/khoa-hoc/${after.id}`} className="group mt-12 grid max-w-2xl grid-cols-[6rem_minmax(0,1fr)] items-center gap-x-6 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <BookCover course={after} className="transition-transform duration-300 group-hover:-translate-y-1.5" />
              <span><span className="block text-muted-foreground">Học xong thì sang {after.level.toLowerCase()}</span><span className="mt-1 block font-heading text-4xl leading-none font-extrabold text-primary underline-offset-4 group-hover:underline sm:text-5xl">{after.title}</span><span className="mt-2 block leading-relaxed">{after.desc}</span></span>
            </Link>
          )}
        </Container>
      </section>
    </>
  )
}
