/* Ba quyển là ba mảng màu lớn. Máy tính: rê hoặc Tab vào mảng nào, mảng ấy nở ra và quyển sách xoay một vòng. Màn hình hẹp: xếp dọc, cuộn tới thì sách xoay */
import { useInView } from 'motion/react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { BookLink } from '@/components/book/BookLink'
import { CoverArt } from '@/components/book/cover-art'
import { Container } from '@/components/common'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { COURSES } from '@/data/courses'
import { flatLessons } from '@/lib/courses'
import { useLast } from '@/lib/store'
import { useWide } from '@/lib/use-wide'
import { cn } from '@/lib/utils'
import type { Course } from '@/types/content'
import { Book3D } from './Book3D'

/* Nền mảng chọn tương phản với màu bìa đứng trên nó */
const STAGE: Record<string, { bg: string; ink: string; button: string }> = {
  'nhap-mon': { bg: '#ffc928', ink: '#2b0a24', button: 'bg-[#431238] text-white hover:bg-[#5a1a4b]' },
  'can-ban': { bg: '#6d1c56', ink: '#fff3d0', button: 'bg-[#ffc928] text-[#2b0a24] hover:bg-[#ffd75c]' },
  'chuyen-sau': { bg: '#c9371f', ink: '#fff6dc', button: 'bg-[#ffc928] text-[#2b0a24] hover:bg-[#ffd75c]' },
}

function Panel({ course: c, active, onPick }: { course: Course; active: boolean; onPick: () => void }) {
  const ref = useRef<HTMLLIElement>(null), seen = useInView(ref, { amount: 0.6 }), wide = useWide()
  const { bg, ink, button } = STAGE[c.id], lessons = flatLessons(c.id), parts = new Set(lessons.map((l) => l.part)).size
  return (
    <li ref={ref} onPointerEnter={(e) => { if (e.pointerType === 'mouse') onPick() }} onClick={onPick} onFocus={onPick} style={{ background: bg, color: ink, '--cover': bg, '--hot': ink } as React.CSSProperties}
      className={cn('relative min-w-0 overflow-hidden px-5 py-7 transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] sm:px-10 lg:h-[36rem] wide:h-[42rem] lg:shrink-0 lg:basis-0 lg:p-10 xl:p-12', active ? 'lg:grow-[2.7]' : 'lg:grow')}>
      <span aria-hidden className={cn('pointer-events-none absolute -right-32 -bottom-40 aspect-3/4 w-[34rem] opacity-7 lg:opacity-12 transition-transform duration-1000 ease-out lg:w-[50rem]', active && 'lg:scale-110')}><CoverArt cid={c.id} /></span>
      <div className="relative z-10 max-lg:pr-36 sm:max-lg:pr-64">
        <p className="font-semibold">{c.level}</p>
        <h3 className="mt-1 font-heading text-[clamp(2.25rem,9vw,3.25rem)] leading-[1.02] font-extrabold lg:text-[clamp(2.75rem,3.6vw,4.5rem)]"><Link to={`/khoa-hoc/${c.id}`} className="inline-block outline-offset-6">{c.title.replace('Tử Vi ', '').split(' ').map((w) => <span key={w} className="block">{w}</span>)}</Link></h3>
        <div className={cn('mt-4 transition-[opacity,visibility] duration-300 lg:mt-6 lg:w-[clamp(13rem,21vw,19rem)]', active ? 'lg:delay-250' : 'lg:invisible lg:opacity-0')}>
          <p className="text-lg leading-snug font-semibold">{c.sub}</p>
          <p className="mt-2 leading-relaxed max-sm:hidden">{c.desc}</p>
          <p className="mt-3 font-semibold">{lessons.length} bài, {parts} phần{c.hours ? `, khoảng ${c.hours} giờ` : ''}</p>
        </div>
      </div>
      <div className={cn('relative z-10 mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 lg:max-w-[clamp(13rem,21vw,19rem)] transition-[opacity,visibility] duration-300', active ? 'lg:delay-250' : 'lg:invisible lg:opacity-0')}>
        <Button size="lg" className={button} asChild><BookLink cid={c.id}><Icon name="course" />Đọc sách</BookLink></Button>
        <Link to={`/khoa-hoc/${c.id}`} className="py-2 font-semibold underline decoration-1 underline-offset-4 hover:decoration-2">Học từng bài</Link>
      </div>
      <span className={cn('pointer-events-none absolute transition-[left,bottom,scale] duration-700 ease-[cubic-bezier(.22,1,.36,1)] max-lg:top-8 max-lg:right-5 max-lg:[--w:7rem] sm:max-lg:right-12 sm:max-lg:[--w:9.5rem] lg:-translate-x-1/2 lg:[--w:clamp(9.5rem,15.5vw,15rem)]', active ? 'lg:bottom-28 lg:left-[73%] lg:scale-128' : 'lg:bottom-12 lg:left-1/2')}>
        <Book3D course={c} front={wide ? active : seen} />
      </span>
    </li>
  )
}

export function BookShelf() {
  const open = COURSES.filter((c) => c.status === 'open'), last = useLast()
  // Mở sẵn quyển đang học dở
  const [pick, setPick] = useState(() => (open.some((c) => c.id === last?.c) ? last!.c : open[0].id))
  return (
    <section className="bg-[#1d0519] text-panel-foreground">
      <Container className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 pt-6 pb-8 sm:pt-10 sm:pb-12">
        <h2 className="text-4xl leading-[1.06] font-bold sm:text-5xl">Ba quyển, đi từ số 0</h2>
        <Link to="/khoa-hoc" className="font-semibold underline decoration-1 underline-offset-4 hover:decoration-2">Tất cả khóa học</Link>
      </Container>
      <ul className="flex flex-col lg:flex-row">{open.map((c) => <Panel key={c.id} course={c} active={pick === c.id} onPick={() => setPick(c.id)} />)}</ul>
    </section>
  )
}
