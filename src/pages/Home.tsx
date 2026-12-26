import { Link } from 'react-router'
import { Container } from '@/components/common'
import { BookShelf } from '@/components/home/BookShelf'
import { FiveParts } from '@/components/home/FiveParts'
import { HomeChart } from '@/components/home/HomeChart'
import { NightSky } from '@/components/home/NightSky'
import { StarDeck } from '@/components/home/StarDeck'
import { ToolBento } from '@/components/home/ToolBento'
import { YearWheel } from '@/components/home/YearWheel'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { flatLessons } from '@/lib/courses'
import { useLast } from '@/lib/store'
import { useTitle } from '@/lib/use-title'

function Hero() {
  // Đã học dở thì nút chính mở lại đúng bài đó
  const last = useLast(), lastLesson = last ? flatLessons(last.c).find((l) => l.id === last.l) : undefined
  const to = lastLesson ? `/hoc/${last!.c}/${lastLesson.id}` : `/hoc/nhap-mon/${flatLessons('nhap-mon')[0].id}`
  return (
    <section className="relative isolate overflow-hidden bg-[#1d0519] text-panel-foreground">
      <NightSky className="absolute inset-0 -z-10 size-full" />
      <Container className="flex min-h-[max(33rem,calc(100svh-7.25rem))] flex-col pt-10 sm:pt-16 md:min-h-[max(34rem,min(calc(100svh-3.5rem),58rem))] lg:justify-center lg:py-16 lg:pb-[14vh]">
        <div className="lg:max-w-[34rem]">
          <h1 className="text-[clamp(2.25rem,9.5vw,3.25rem)] leading-[1.04] font-bold text-balance lg:max-w-[7.4em] lg:text-[clamp(3rem,4vw,4.75rem)]">Đọc lá số như đọc bản đồ của chính mình</h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-panel-muted">Từ “Tử Vi là gì” đến tự luận một lá số, cho người bắt đầu từ con số 0.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button variant="sun" size="lg" asChild><Link to={to}>{lastLesson ? `Học tiếp bài ${lastLesson.n}` : 'Bắt đầu bài 1'} <Icon name="right" /></Link></Button>
            <Link to={lastLesson ? `/khoa-hoc/${last!.c}` : '/gioi-thieu'} className="py-2 font-semibold underline decoration-1 underline-offset-4 hover:decoration-2">{lastLesson ? 'Xem mục lục' : 'Tử Vi là gì?'}</Link>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default function Home() {
  useTitle()
  return (
    <>
      <Hero />
      <HomeChart />
      <BookShelf />
      <YearWheel />
      <FiveParts />
      <StarDeck />
      <ToolBento />
    </>
  )
}
