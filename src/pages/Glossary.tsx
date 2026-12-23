import { useSearchParams } from 'react-router'
import { Container, EmptyState, PageHeader } from '@/components/common'
import { Md } from '@/components/content/Md'
import { SearchInput } from '@/components/ui/search-input'
import { GLOSSARY } from '@/data/glossary'
import { norm } from '@/lib/text'
import { useTitle } from '@/lib/use-title'

const letterOf = (t: string) => t[0].toUpperCase()
const SORTED = GLOSSARY.toSorted((a, b) => a.t.localeCompare(b.t, 'vi'))
const LETTERS = [...new Set(SORTED.map((g) => letterOf(g.t)))]

export default function Glossary() {
  useTitle('Thuật ngữ')
  // Từ khóa nằm trên địa chỉ (?q=) để ô tìm kiếm chung mở thẳng tới từ cần xem
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? '', k = norm(q.trim())
  const shown = SORTED.filter((g) => !k || norm(g.t).includes(k) || norm(g.d).includes(k))
  // Từ có tên khớp lên trước
  const hits = k ? shown.toSorted((a, b) => Number(norm(b.t).includes(k)) - Number(norm(a.t).includes(k))) : shown
  const groups: [string, typeof hits][] = k ? [['', hits]] : LETTERS.map((l) => [l, hits.filter((g) => letterOf(g.t) === l)])

  return (
    <>
      <PageHeader title="Thuật ngữ" desc="Trong bài học, các từ gạch chân chấm đều bấm được để xem nhanh phần giải thích này." />
      <div className="sticky top-14 z-20 bg-background">
        <Container>
          <div className="border-b border-rule py-3 lg:flex lg:items-center lg:gap-8">
            <SearchInput value={q} onChange={(v) => setParams(v ? { q: v } : {}, { replace: true })} label="Tìm thuật ngữ" className="lg:w-80" />
            {!k && (
              <div className="-mx-4 mt-2 flex overflow-x-auto px-4 [scrollbar-width:none] lg:m-0 lg:p-0">
                {LETTERS.map((l) => (
                  <button key={l} type="button" aria-label={`Tới vần ${l}`} onClick={() => document.getElementById(`van-${l}`)?.scrollIntoView({ behavior: 'smooth' })}
                    className="grid h-11 min-w-10 shrink-0 place-items-center font-heading text-xl font-semibold text-primary hover:bg-sun-soft">{l}</button>
                ))}
              </div>
            )}
          </div>
        </Container>
      </div>
      <Container className="pb-20">
        {!hits.length && <div className="pt-8"><EmptyState title="Không có thuật ngữ phù hợp" /></div>}
        {groups.map(([l, items]) => items.length > 0 && (
          <section key={l} id={l && `van-${l}`} className="grid scroll-mt-44 gap-x-10 border-b border-rule py-6 md:grid-cols-[6rem_minmax(0,1fr)] lg:scroll-mt-32">
            <h2 className="text-5xl leading-none font-bold text-primary sm:text-6xl">{l}</h2>
            <dl className="divide-y">
              {items.map((g) => (
                <div key={g.t} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[13rem_minmax(0,1fr)]">
                  <dt className="font-bold">{g.t}</dt>
                  <dd className="max-w-2xl leading-relaxed text-muted-foreground"><Md x={g.d} /></dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </Container>
    </>
  )
}
