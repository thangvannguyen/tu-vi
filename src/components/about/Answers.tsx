/* Trả lời cho người mới: Tử Vi biết được gì, không biết gì, và bốn câu hay hỏi nhất */
import { Container } from '@/components/common'
import { Icon } from '@/components/icons'
import { ASKS, FAQ } from '@/data/about'
import { ASK_ART } from './ask-art'

export function Answers() {
  return (
    <>
      <section className="border-t border-rule">
        <Container className="py-12 sm:py-18">
          <h2 className="text-5xl leading-[.95] font-extrabold text-balance text-primary sm:text-6xl">Tử Vi trả lời được gì?</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">Lá số giống như bản đồ và dự báo thời tiết: cho biết đường nào dễ, lúc nào mưa. Còn đi đâu, đi thế nào là do mình.</p>
          <ul className="mt-8 grid gap-x-10 gap-y-11 md:grid-cols-2 lg:mt-12 lg:gap-x-14 lg:gap-y-16">
            {ASKS.map((x) => (
              <li key={x.art} className="flex flex-col">
                <svg viewBox="0 -36 600 356" aria-hidden className="block w-full rounded-b-[10px]">{ASK_ART[x.art]}</svg>
                <h3 className="mt-5 font-heading text-[clamp(2rem,3.6vw,3.25rem)] leading-[.95] font-extrabold text-balance">{x.yes}</h3>
                <p className="mt-3 mb-5 max-w-lg text-lg leading-relaxed">{x.a}</p>
                <div className="mt-auto flex gap-3 border-t border-rule pt-4">
                  <Icon name="ban" className="mt-1 size-7 shrink-0 text-bad" />
                  <p className="text-lg leading-snug"><span className="block text-sm font-semibold text-bad">Không trả lời được</span><b className="font-bold">{x.no}</b><span className="mt-1 block text-base leading-relaxed text-muted-foreground">{x.b}</span></p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-rule">
        <Container className="py-12 sm:py-18">
          <h2 className="text-5xl leading-[.95] font-extrabold text-balance text-primary sm:text-6xl">Người mới hay hỏi</h2>
          <dl className="mt-8 grid gap-x-16 gap-y-10 sm:grid-cols-2 lg:mt-12 lg:gap-y-16">
            {FAQ.map((f) => (
              <div key={f.q}>
                <dt className="font-heading text-2xl leading-tight font-extrabold sm:text-3xl">{f.q}</dt>
                <dd>
                  <p className="mt-2 flex flex-wrap items-baseline gap-x-3"><span className="font-heading text-[clamp(4.5rem,9vw,8.5rem)] leading-[.95] font-extrabold tracking-tight text-primary tabular-nums">{f.n}</span><span className="text-lg font-semibold">{f.unit}</span></p>
                  <p className="mt-2 max-w-md text-lg leading-relaxed">{f.x}</p>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  )
}
