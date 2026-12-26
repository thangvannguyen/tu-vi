/* Trả lời cho người mới: Tử Vi biết được gì, không biết gì, và bốn câu hay hỏi nhất */
import { Container } from '@/components/common'
import { Icon } from '@/components/icons'
import { ASKS, FAQ } from '@/data/about'
import { ASK_ART } from './ask-art'

export function Answers() {
  return (
    <>
      <section className="border-t border-rule">
        <Container className="py-10 sm:py-14 wide:py-18">
          <h2 className="text-5xl leading-[.95] font-extrabold text-balance text-primary sm:text-6xl">Tử Vi trả lời được gì?</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">Lá số giống như bản đồ và dự báo thời tiết: cho biết đường nào dễ, lúc nào mưa. Còn đi đâu, đi thế nào là do mình.</p>
          <ul className="mt-8 grid gap-x-10 gap-y-9 md:grid-cols-2 lg:mt-9 wide:mt-12 lg:gap-x-14 lg:gap-y-11 wide:gap-y-16">
            {ASKS.map((x) => (
              <li key={x.art} className="grid grid-cols-[8.5rem_minmax(0,1fr)] content-start items-center gap-x-4 md:flex md:flex-col md:items-stretch lg:max-wide:grid lg:max-wide:grid-cols-[minmax(0,9fr)_minmax(0,11fr)] lg:max-wide:items-center lg:max-wide:gap-x-6">
                <svg viewBox="0 -36 600 356" aria-hidden className="block w-full rounded-b-[6px] md:rounded-b-[10px]">{ASK_ART[x.art]}</svg>
                <div className="md:mt-5 lg:max-wide:mt-0">
                  <h3 className="font-heading text-[clamp(1.6rem,2.8vw,3.25rem)] leading-[.98] font-extrabold text-balance">{x.yes}</h3>
                  <p className="mt-2 max-w-lg leading-relaxed md:mt-3 md:text-lg lg:max-wide:text-base">{x.a}</p>
                </div>
                <div className="col-span-2 mt-3 flex gap-3 border-t border-rule pt-3 md:mt-auto md:pt-4 md:[*+&]:mt-5">
                  <Icon name="ban" className="mt-1 size-7 shrink-0 text-bad" />
                  <p className="leading-snug wide:text-lg"><span className="block text-sm font-semibold text-bad">Không trả lời được</span><b className="font-bold">{x.no}</b><span className="mt-1 block text-base leading-relaxed text-muted-foreground">{x.b}</span></p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-rule">
        <Container className="py-10 sm:py-14 wide:py-18">
          <h2 className="text-5xl leading-[.95] font-extrabold text-balance text-primary sm:text-6xl">Người mới hay hỏi</h2>
          <dl className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:mt-9 wide:mt-12 lg:max-wide:grid-cols-4 lg:max-wide:gap-x-8 wide:gap-y-16">
            {FAQ.map((f) => (
              <div key={f.q}>
                <dt className="font-heading text-xl leading-tight font-extrabold text-balance sm:text-2xl lg:max-wide:min-h-[2.5em] wide:text-3xl">{f.q}</dt>
                <dd>
                  <p className="mt-2 flex flex-wrap items-baseline gap-x-3"><span className="font-heading text-[clamp(3.25rem,4.4vw,4.5rem)] wide:text-[clamp(4.5rem,9vw,8.5rem)] leading-[.95] font-extrabold tracking-tight text-primary tabular-nums">{f.n}</span><span className="text-lg font-semibold">{f.unit}</span></p>
                  <p className="mt-2 max-w-md leading-relaxed wide:text-lg">{f.x}</p>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  )
}
