/* Thuật ngữ: từ điển bằng hình. Đầu trang bốc từng từ để học, bên dưới xếp theo chủ đề; tìm thì từ có tên khớp lên trước */
import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { Container, EmptyState } from '@/components/common'
import { Md } from '@/components/content/Md'
import { TermArt } from '@/components/glossary/TermArt'
import { Icon } from '@/components/icons'
import { SectionTabs } from '@/components/SectionTabs'
import { SearchInput } from '@/components/ui/search-input'
import { GLOSSARY, findTerm } from '@/data/glossary'
import { TOPICS } from '@/data/glossary-topics'
import { norm } from '@/lib/text'
import { useTitle } from '@/lib/use-title'
import { cn } from '@/lib/utils'
import type { GlossaryEntry } from '@/types/content'

const byTopic = TOPICS.map((t) => ({ ...t, items: t.terms.flatMap((x) => findTerm(x) ?? []) }))
const NONE: typeof byTopic = []
const ORDER = byTopic.flatMap((t) => t.items)

/** Số cột theo số từ để hàng cuối không lẻ một ô */
const colsOf = (n: number) => (n % 5 === 0 ? 'lg:grid-cols-5' : n % 3 === 0 && n < 10 ? 'lg:grid-cols-3' : 'lg:grid-cols-4')

function Terms({ items }: { items: GlossaryEntry[] }) {
  return (
    <dl className={cn('grid gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-9 md:grid-cols-3 wide:gap-x-10 wide:gap-y-14', colsOf(items.length))}>
      {items.map((g) => (
        <div key={g.t} className="group grid grid-cols-[4.75rem_minmax(0,1fr)] content-start gap-x-4 sm:block">
          <TermArt term={g.t} className="w-full self-start transition-transform duration-300 ease-out group-hover:scale-106 sm:w-24 sm:origin-bottom-left lg:w-28 wide:w-40" />
          <div>
            <dt className="font-heading text-xl leading-none font-extrabold text-balance sm:mt-3.5 lg:text-2xl wide:mt-5 wide:text-3xl">{g.t}</dt>
            <dd className="mt-1.5 leading-relaxed max-wide:text-sm max-wide:leading-relaxed"><Md x={g.d} /></dd>
          </div>
        </div>
      ))}
    </dl>
  )
}

export default function Glossary() {
  useTitle('Thuật ngữ')
  // Từ khóa nằm trên địa chỉ (?q=) để ô tìm kiếm chung mở thẳng tới từ cần xem
  const [params, setParams] = useSearchParams(), [at, setAt] = useState(0), hero = useRef<HTMLElement>(null)
  // Ô tìm giữ chữ riêng, địa chỉ cập nhật khi ngừng gõ: chờ địa chỉ ở từng phím thì gõ nhanh bị rớt chữ
  const url = params.get('q') ?? '', [q, setQ] = useState(url), sent = useRef(url), timer = useRef<number | undefined>(undefined), k = norm(q.trim())
  useEffect(() => { if (url !== sent.current) { window.clearTimeout(timer.current); sent.current = url; setQ(url) } }, [url])
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const type = (v: string) => {
    setQ(v)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => { sent.current = v; setParams(v ? { q: v } : {}, { replace: true }) }, 300)
  }
  const hits = useMemo(() => {
    if (!k) return ORDER
    const rank = (g: GlossaryEntry) => { const t = norm(g.t); return t === k ? 0 : t.startsWith(k) ? 1 : t.includes(k) ? 2 : (g.alias ?? []).some((a) => norm(a).includes(k)) ? 3 : 4 }
    return ORDER.filter((g) => rank(g) < 4 || norm(g.d).includes(k)).toSorted((a, b) => rank(a) - rank(b))
  }, [k])
  const look = k && hits.length ? hits[0] : ORDER[at], topic = byTopic.find((t) => t.items.includes(look))
  const search = (v: string) => {
    type(v)
    // Đưa kết quả lên ngay dưới ô tìm
    const y = hero.current!.offsetTop + hero.current!.offsetHeight - document.querySelector('header')!.offsetHeight
    if (window.scrollY !== y) window.scrollTo({ top: y, behavior: 'instant' })
  }
  const step = (d: number) => { setAt((ORDER.indexOf(look) + d + ORDER.length) % ORDER.length); if (k) type('') }

  return (
    <>
      <section ref={hero} className="bg-[#1d0519] text-panel-foreground">
        <Container className="grid items-center gap-x-16 gap-y-6 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)] md:gap-x-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] wide:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] wide:py-12">
          <div>
            <h1 className="text-4xl leading-[1.05] font-bold sm:text-6xl">Thuật ngữ</h1>
            <p className="mt-3 max-w-md leading-relaxed text-panel-muted">{GLOSSARY.length} từ hay gặp, mỗi từ một hình. Trong bài học, bấm vào từ gạch chân chấm cũng xem được lời giải thích này.</p>
          </div>
          <TermArt key={look.t} night term={look.t} className="mx-auto w-40 motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in motion-safe:zoom-in-90 md:row-span-2 md:w-full" />
          <div className="self-start">
            <div className="min-h-38 max-w-xl wide:min-h-46" aria-live="polite">
              {topic?.title !== look.t && <p className="text-sm font-semibold text-sun">{topic?.title}</p>}
              <p className="mt-1 font-heading text-4xl leading-none font-extrabold text-balance sm:text-5xl">{look.t}</p>
              <p className="mt-2.5 leading-relaxed wide:text-lg"><Md x={look.d} /></p>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <button type="button" aria-label="Từ trước" onClick={() => step(-1)} className="grid size-12 place-items-center rounded-full border border-white/40 transition-colors hover:bg-white/14"><Icon name="left" /></button>
              <button type="button" onClick={() => step(1)} className="flex h-12 items-center gap-2 rounded-full bg-sun px-6 font-semibold text-sun-foreground transition-colors hover:bg-[#ffd75c]">Từ tiếp theo<Icon name="right" /></button>
              <span className="ml-2 text-sm text-panel-muted tabular-nums">{ORDER.indexOf(look) + 1} / {ORDER.length}</span>
            </div>
          </div>
        </Container>
      </section>

      <SectionTabs parts={k ? NONE : byTopic}>
        <Container className={cn('pt-2.5', k && 'pb-2.5')}><SearchInput value={q} onChange={search} label="Tìm thuật ngữ, không cần gõ dấu" /></Container>
      </SectionTabs>

      {k ? (
          <Container className="min-h-svh pb-20">
            <p className="flex min-h-11 items-center gap-3 py-3 text-sm text-muted-foreground" aria-live="polite">{hits.length} từ khớp <button type="button" className="min-h-11 font-semibold text-primary underline underline-offset-4" onClick={() => search('')}>Xem tất cả</button></p>
            {hits.length ? <Terms items={hits} /> : <EmptyState title="Không có thuật ngữ phù hợp" />}
          </Container>
      ) : (
        <>
          {byTopic.map((t) => (
            <section key={t.id} id={t.id} className="scroll-mt-20 border-b border-rule last:border-b-0">
              <Container className="py-8 sm:py-10 wide:py-14">
                <header className="mb-6 wide:mb-9">
                  <h2 className="text-5xl leading-[.95] font-extrabold text-balance text-primary sm:text-6xl">{t.title}</h2>
                  <p className="mt-3 max-w-xl leading-relaxed font-medium">{t.note}</p>
                </header>
                <Terms items={t.items} />
              </Container>
            </section>
          ))}
        </>
      )}
    </>
  )
}
