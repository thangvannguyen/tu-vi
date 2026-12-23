import { Link } from 'react-router'
import { Container, LessonSquares, PageHeader, TextLink } from '@/components/common'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { COURSES } from '@/data/courses'
import { courseStats } from '@/lib/courses'
import { useLast, useProgress } from '@/lib/store'
import { useTitle } from '@/lib/use-title'
import { cn } from '@/lib/utils'

export default function Courses() {
  useTitle('Khóa học')
  const prog = useProgress(), mainId = useLast()?.c ?? COURSES[0].id
  return (
    <>
      <PageHeader title="Khóa học" desc="Mỗi cuốn giáo án thành một khóa học riêng. Nên học theo thứ tự: nhập môn, cơ bản, rồi nâng cao." />
      <Container className="py-10">
        {COURSES.map((c) => {
          if (c.status !== 'open') {
            return (
              <article key={c.id} className="grid gap-x-10 gap-y-2 border-b py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)]">
                <div><h2 className="text-3xl leading-tight font-semibold">{c.title}</h2><p className="mt-1 text-muted-foreground">{c.level}, đang biên soạn</p></div>
                <p className="leading-relaxed text-muted-foreground">{c.desc}</p>
              </article>
            )
          }
          // Khóa đang học dở (hoặc khóa đầu) nằm trên mảng tía, các khóa khác kẻ dòng
          const s = courseStats(c.id, prog), main = c.id === mainId, muted = main ? 'text-panel-muted' : 'text-muted-foreground'
          return (
            <article key={c.id} className={cn('grid lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)]', main ? 'bg-panel text-panel-foreground' : 'border-b border-rule')}>
              <div className={main ? 'p-6 sm:p-10' : 'py-8 sm:py-10 lg:pr-10'}>
                <p className={muted}>{c.level}, {s.total} bài, khoảng {c.hours} giờ</p>
                <h2 className={cn('mt-3 leading-[1.08] font-bold text-balance', main ? 'text-4xl sm:text-6xl' : 'text-3xl text-primary sm:text-4xl')}>{c.title}</h2>
                <p className={cn('mt-4 max-w-xl leading-relaxed', muted)}>{c.desc}</p>
                {main
                  ? <Button variant="sun" size="lg" className="mt-7" asChild><Link to={`/khoa-hoc/${c.id}`}>{s.done ? 'Học tiếp' : 'Vào khóa học'} <Icon name="right" /></Link></Button>
                  : <p className="mt-5"><TextLink to={`/khoa-hoc/${c.id}`}>{s.done ? 'Học tiếp' : 'Vào khóa học'}</TextLink></p>}
              </div>
              <div className={cn('self-end', main ? 'p-6 pt-0 sm:p-10 sm:pt-0 lg:pt-10' : 'pb-8 sm:pb-10 lg:pt-10 lg:pr-10')}>
                <p className={cn('mb-3 text-sm', muted)}>Đã học {s.done} trên {s.total} bài</p>
                <LessonSquares cid={c.id} />
              </div>
            </article>
          )
        })}
      </Container>
    </>
  )
}
