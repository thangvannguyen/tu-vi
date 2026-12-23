import { Link, useParams } from 'react-router'
import { Container, LessonSquares } from '@/components/common'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { COURSE_PARTS } from '@/data/courses'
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
  const c = findCourse(cid), parts = COURSE_PARTS[cid]
  useTitle(c?.title)
  const prog = useProgress()
  if (!c || !parts) return <NotFound />
  const pr = prog[cid] ?? {}, all = flatLessons(cid), st = courseStats(cid, prog)
  const next = all.find((l) => !pr[l.id]?.done) ?? all[0]

  return (
    <>
      <section className="bg-panel text-panel-foreground">
        <Container className="grid gap-x-16 gap-y-8 py-10 sm:py-16 lg:grid-cols-[minmax(0,1fr)_25rem]">
          <div>
            <p className="text-panel-muted">{c.level}, {st.total} bài, khoảng {c.hours} giờ</p>
            <h1 className="mt-3 text-5xl leading-[1.06] font-bold text-balance sm:text-7xl">{c.title}</h1>
            <p className="mt-5 max-w-2xl leading-relaxed text-panel-muted sm:text-lg sm:leading-relaxed">{c.long}</p>
            <Button variant="sun" size="lg" className="mt-7" asChild><Link to={`/hoc/${cid}/${next.id}`}>{st.done ? `Học tiếp bài ${next.n}` : 'Bắt đầu bài 1'} <Icon name="right" /></Link></Button>
          </div>
          <div className="self-end">
            <div className="mb-3 flex items-center justify-between text-sm text-panel-muted">
              <p>Đã học {st.done} trên {st.total} bài</p>
              {st.done > 0 && <button type="button" className="underline underline-offset-4 hover:text-panel-foreground" onClick={() => { if (confirm('Xóa tiến độ của khóa học này?')) resetCourse(cid) }}>Học lại từ đầu</button>}
            </div>
            <LessonSquares cid={cid} />
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        {parts.map((p) => (
          <section key={p.id} className="grid gap-x-12 gap-y-4 border-t border-rule py-8 first:border-t-0 first:pt-0 lg:grid-cols-[20rem_minmax(0,1fr)]">
            <div className="lg:sticky lg:top-20 lg:self-start">
              <p className="text-sm text-muted-foreground">{p.no}</p>
              <h2 className="mt-1 text-3xl leading-[1.1] font-bold text-balance text-primary">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            </div>
            <div className="divide-y">
              {p.locked && <p className="flex gap-2.5 py-3 text-muted-foreground"><Icon name="lock" className="mt-0.5" />{p.lockText || 'Sắp cập nhật'}</p>}
              {p.lessons.map((l) => {
                const s = pr[l.id] ?? {}, n = all.findIndex((x) => x.id === l.id) + 1
                return (
                  <Link key={l.id} to={`/hoc/${cid}/${l.id}`} className="group flex items-start gap-4 px-2 py-3.5 transition-colors hover:bg-sun-soft">
                    <span className={cn('grid size-9 shrink-0 place-items-center rounded font-heading text-lg font-semibold', s.done ? 'bg-jade text-on-color' : l.id === next.id ? 'bg-sun text-sun-foreground' : 'bg-muted')}>{s.done ? <Icon name="check" /> : n}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold group-hover:text-primary">{l.title}</span>
                      {l.sub && <span className="mt-0.5 block text-sm text-muted-foreground">{l.sub}</span>}
                    </span>
                    <span className="shrink-0 pt-0.5 text-right text-sm text-muted-foreground">{l.min} phút</span>
                  </Link>
                )
              })}
              {p.link && (
                <Link to={p.link.href.slice(1)} className="group flex items-start gap-4 px-2 py-3.5 transition-colors hover:bg-sun-soft">
                  <span className="grid size-9 shrink-0 place-items-center rounded bg-muted"><Icon name={p.link.i} /></span>
                  <span className="min-w-0 flex-1"><span className="block font-bold group-hover:text-primary">{p.link.t}</span><span className="mt-0.5 block text-sm text-muted-foreground">{p.link.x}</span></span>
                </Link>
              )}
            </div>
          </section>
        ))}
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
