/* Tử Vi là gì?: lập thử lá số của mình ngay đầu trang, rồi trả lời những điều người mới hay hỏi */
import { useInView } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router'
import { Answers } from '@/components/about/Answers'
import { useBirth } from '@/components/about/birth'
import { ChartHero } from '@/components/about/ChartHero'
import { LifeRoad } from '@/components/about/LifeRoad'
import { Origin } from '@/components/about/Origin'
import { Container } from '@/components/common'
import { GOAL_ART } from '@/components/about/ask-art'
import { Book3D } from '@/components/home/Book3D'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { GOALS, MYTHS, STEPS } from '@/data/about'
import { COURSES } from '@/data/courses'
import { flatLessons } from '@/lib/courses'
import { useTitle } from '@/lib/use-title'

const H2 = 'text-5xl leading-[.95] font-extrabold text-balance sm:text-6xl'
const FIRST = COURSES.find((c) => c.id === 'tvnkc')!

function Start() {
  const book = useRef<HTMLDivElement>(null), seen = useInView(book, { amount: 0.5, once: true })
  return (
    <section className="overflow-hidden bg-sun text-sun-foreground">
      <Container className="grid items-center gap-x-16 gap-y-10 py-12 sm:py-18 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div ref={book} className="grid place-items-center py-4 [--w:min(52vw,17rem)]"><Book3D course={FIRST} front={seen} /></div>
        <div>
          <h2 className={H2}>Bắt đầu từ đâu?</h2>
          <ol className="mt-6 border-t-2 border-current">
            {STEPS.map((s, i) => (
              <li key={s.to} className="border-b-2 border-current">
                <Link to={s.to} className="group flex items-center gap-4 py-4 sm:gap-6">
                  <span className="w-9 shrink-0 font-heading text-5xl leading-none font-extrabold">{i + 1}</span>
                  <span className="min-w-0 flex-1"><span className="block font-heading text-2xl leading-tight font-extrabold sm:text-3xl">{s.t}</span><span className="mt-0.5 block leading-relaxed">{s.x}</span></span>
                  <Icon name="right" className="transition-transform group-hover:translate-x-1.5" />
                </Link>
              </li>
            ))}
          </ol>
          <Button size="lg" className="mt-7 bg-[#2b0a24] text-white hover:bg-[#431238]" asChild><Link to={`/hoc/tvnkc/${flatLessons('tvnkc')[0].id}`}>Học bài 1 ngay <Icon name="right" /></Link></Button>
        </div>
      </Container>
    </section>
  )
}

export default function About() {
  useTitle('Tử Vi là gì?')
  const chart = useBirth()
  return (
    <>
      <ChartHero chart={chart}>
        <h1 className="text-[clamp(2.75rem,6vw,5rem)] leading-[.98] font-extrabold">Tử Vi là gì?</h1>
        <p className="mt-4 max-w-lg text-lg leading-relaxed">Là môn huyền học phương Đông, vẽ một đời người thành <b className="text-sun">lá số</b> gồm 12 cung và hơn 100 sao. Chỉ cần ngày giờ sinh và giới tính. Nhập của bạn xem thử.</p>
      </ChartHero>
      <Origin />
      <Answers />
      <LifeRoad {...chart} />

      <section className="border-t border-rule">
        <Container className="py-12 sm:py-18">
          <h2 className={`${H2} text-primary`}>Biết trước để làm gì?</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">Không phải để lo sợ, mà để chủ động.</p>
          <ol className="mt-8 grid gap-x-10 gap-y-9 lg:mt-12 lg:grid-cols-3">
            {GOALS.map((g) => (
              <li key={g.term} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-4 lg:block">
                <svg viewBox="0 0 300 220" aria-hidden className="w-full self-start lg:w-[78%]">{GOAL_ART[g.term]}</svg>
                <div>
                  <h3 className="font-heading text-3xl leading-none font-extrabold sm:text-4xl lg:mt-5">{g.term}</h3>
                  <p className="mt-2 text-lg font-semibold">{g.sub}</p>
                  <p className="mt-1.5 max-w-sm leading-relaxed">{g.x}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-rule">
        <Container className="py-12 sm:py-18">
          <h2 className={`${H2} text-primary`}>Nghe đồn và sự thật</h2>
          <ul className="mt-8 border-t border-rule lg:mt-10">
            {MYTHS.map((m) => (
              <li key={m.no} className="grid gap-x-12 gap-y-4 border-b border-rule py-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:py-9">
                <p className="text-xl leading-snug text-muted-foreground lg:pt-1.5"><span className="sr-only">Nghe đồn: </span><span className="line-through decoration-bad decoration-2">{m.no}</span></p>
                <div>
                  <h3 className="flex gap-3 font-heading text-3xl leading-none font-extrabold text-balance sm:text-4xl"><Icon name="check" className="size-8 shrink-0 text-jade" />{m.yes}</h3>
                  <p className="mt-3 max-w-xl text-lg leading-relaxed sm:pl-11">{m.x}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Start />
    </>
  )
}
