import { Link } from 'react-router'
import { BookCover } from '@/components/book/BookCover'
import { BookLink } from '@/components/book/BookLink'
import { Container, CourseProgress, PageHeader } from '@/components/common'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { COURSES } from '@/data/courses'
import { courseStats, flatLessons } from '@/lib/courses'
import { useProgress } from '@/lib/store'
import { useTitle } from '@/lib/use-title'

export default function Courses() {
  useTitle('Khóa học')
  const prog = useProgress()
  return (
    <>
      <PageHeader title="Khóa học" desc="Mỗi quyển sách thành một khóa riêng. Nên theo thứ tự: Nhập Môn, Căn Bản, rồi Chuyên Sâu." />
      <Container className="pb-16">
        {COURSES.map((c) => {
          if (c.status !== 'open') {
            return (
              <article key={c.id} className="border-b border-rule py-8">
                <h2 className="text-2xl leading-tight font-bold">{c.title}</h2>
                <p className="mt-1 text-muted-foreground">{c.level}, đang biên soạn. {c.desc}</p>
              </article>
            )
          }
          const all = flatLessons(c.id), s = courseStats(c.id, prog), next = all.find((l) => !prog[c.id]?.[l.id]?.done) ?? all[0]
          return (
            <article key={c.id} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-5 gap-y-5 border-b border-rule py-8 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-10 sm:py-10">
              <BookLink cid={c.id} aria-label={`Đọc sách ${c.title}`} className="block self-start transition-transform hover:-translate-y-1 sm:row-span-2"><BookCover course={c} /></BookLink>
              <div>
                <p className="text-sm text-muted-foreground">{c.level}, khoảng {c.hours} giờ</p>
                <h2 className="mt-1 text-2xl leading-[1.12] font-bold text-balance sm:text-3xl"><Link to={`/khoa-hoc/${c.id}`} className="text-primary hover:underline hover:decoration-2 hover:underline-offset-4">{c.title}</Link></h2>
                <p className="mt-1 font-semibold">{c.sub}</p>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">{c.desc}</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <CourseProgress cid={c.id} className="max-w-md" />
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Button size="lg" asChild><Link to={`/hoc/${c.id}/${next.id}`}>{s.done ? `Học tiếp bài ${next.n}` : 'Bắt đầu bài 1'}</Link></Button>
                  <Button variant="outline" size="lg" asChild><BookLink cid={c.id}><Icon name="course" />Đọc như sách</BookLink></Button>
                  <Button variant="ghost" size="lg" asChild><Link to={`/khoa-hoc/${c.id}`}>Mục lục</Link></Button>
                </div>
              </div>
            </article>
          )
        })}
      </Container>
    </>
  )
}
