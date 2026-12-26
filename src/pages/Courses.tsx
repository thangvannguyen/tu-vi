/* Khóa học: ba quyển trên ba bậc thang, rồi chọn quyển theo điều mình đã biết */
import { Link } from 'react-router'
import { BookLink } from '@/components/book/BookLink'
import { Container, CourseProgress } from '@/components/common'
import { Stairs } from '@/components/course/Stairs'
import { TermArt } from '@/components/glossary/TermArt'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { COURSE_PARTS, COURSES } from '@/data/courses'
import { partArt } from '@/data/courses/part-art'
import { courseStats, flatLessons, partLink } from '@/lib/courses'
import { useLast, useProgress } from '@/lib/store'
import { useTitle } from '@/lib/use-title'

/* Người học tự nhận mình ở đâu để chọn quyển */
const WHO: Record<string, string> = {
  'nhap-mon': 'Mình chưa biết gì về Tử Vi',
  'can-ban': 'Mình đọc được lá số, muốn hiểu từng sao',
  'chuyen-sau': 'Mình thuộc sao rồi, muốn tự an sao và luận sâu',
}

export default function Courses() {
  useTitle('Khóa học')
  const prog = useProgress(), last = useLast(), open = COURSES.filter((c) => c.status === 'open')
  const nextOf = (cid: string) => { const all = flatLessons(cid); return all.find((l) => !prog[cid]?.[l.id]?.done) ?? all[0] }
  const now = open.find((c) => c.id === last?.c) ?? open[0], next = nextOf(now.id), started = !!last || courseStats(now.id, prog).done > 0
  const total = open.reduce((n, c) => n + flatLessons(c.id).length, 0)
  return (
    <>
      <section className="overflow-hidden bg-[#1d0519] pt-8 text-panel-foreground lg:pt-12">
        <Container className="relative z-10">
          <div className="md:max-w-[58%]">
            <h1 className="text-5xl leading-[1.02] font-extrabold text-balance sm:text-6xl">Từ số 0 đến tự luận lá số</h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-panel-muted">Ba quyển, {total} bài ngắn, có hình và công cụ để thử ngay. Đi từng bậc, từ trái sang phải.</p>
            <Link to={`/hoc/${now.id}/${next.id}`} className="mt-6 inline-flex h-13 items-center gap-2.5 rounded-full bg-sun px-7 text-lg font-semibold text-sun-foreground transition-colors hover:bg-[#ffd75c]">{started ? `Học tiếp bài ${next.n}` : 'Bắt đầu bài 1'}<Icon name="right" /></Link>
            {started && <p className="mt-3 text-panel-muted">{now.title}: {next.title}</p>}
          </div>
        </Container>
        <Stairs className="mt-9 md:-mt-6 lg:-mt-10 wide:mt-0" />
      </section>

      <Container className="pt-10 sm:pt-13 wide:pt-18">
        <h2 className="text-5xl leading-[.95] font-extrabold text-balance text-primary sm:text-6xl">Nên bắt đầu từ đâu?</h2>
        <p className="mt-3 text-lg leading-relaxed">Chọn câu giống bạn nhất.</p>
      </Container>
      {open.map((c) => {
        const s = courseStats(c.id, prog), n = nextOf(c.id)
        return (
          <section key={c.id} className="border-b border-rule last:border-b-0">
            <Container className="grid gap-x-14 gap-y-7 py-8 sm:py-10 wide:py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div>
                <h3 className="font-heading text-3xl leading-none font-extrabold text-balance sm:text-4xl wide:text-5xl">{WHO[c.id] ?? c.audience}</h3>
                <p className="mt-3 leading-relaxed wide:text-lg">Học <Link to={`/khoa-hoc/${c.id}`} className="font-semibold text-primary underline decoration-1 underline-offset-4 hover:decoration-2">{c.title}</Link>. {c.desc}</p>
                {s.done > 0 && <CourseProgress cid={c.id} className="mt-5 max-w-sm" />}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <Button size="lg" asChild><Link to={`/hoc/${c.id}/${n.id}`}>{s.done ? `Học tiếp bài ${n.n}` : 'Bắt đầu bài 1'}</Link></Button>
                  <Button variant="outline" size="lg" asChild><BookLink cid={c.id}><Icon name="course" />Đọc như sách</BookLink></Button>
                </div>
              </div>
              <ul aria-label={`Các phần của ${c.title}`} className="grid grid-cols-3 content-start gap-x-3 gap-y-5 sm:gap-x-6 md:grid-cols-4 lg:grid-cols-3 wide:grid-cols-2 wide:gap-x-8 wide:gap-y-8">
                {COURSE_PARTS[c.id].map((p) => (
                  <li key={p.id}>
                    <Link to={partLink(c.id, p) ?? `/khoa-hoc/${c.id}`} className="group flex flex-col gap-2 rounded-[6px] outline-offset-4 lg:flex-row lg:items-center lg:gap-3 wide:gap-4">
                      <TermArt term={partArt(c.id, p.id)} className="size-13 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 wide:size-18" />
                      <span className="min-w-0"><span className="block text-sm leading-snug font-semibold text-balance underline-offset-4 group-hover:underline sm:text-base wide:text-lg">{p.title}</span><span className="text-sm text-muted-foreground wide:text-base">{p.lessons.length} bài</span></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )
      })}
    </>
  )
}
