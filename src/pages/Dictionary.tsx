import { useMemo, useState } from 'react'
import { Container, EmptyState, PageHeader } from '@/components/common'
import { HanhDot, StarRow } from '@/components/stars'
import { Button } from '@/components/ui/button'
import { SearchInput } from '@/components/ui/search-input'
import { CAT_LABEL, CHINH, PHU, STARS, type Nature, type StarCat } from '@/data/stars'
import { HANH_ORDER, hanhName, type HanhId } from '@/domain/ngu-hanh'
import { Select } from '@/figures/ui/controls'
import { norm } from '@/lib/text'
import { useTitle } from '@/lib/use-title'
import { cn } from '@/lib/utils'

const CATS: [StarCat, string][] = [['chinh', 'Chính tinh'], ['tq', 'Trung tinh quan trọng'], ['ti', 'Trung tinh ít quan trọng'], ['vong', '3 vòng sao'], ['phu', 'Phụ tinh nhỏ'], ['tt', 'Tuần – Triệt']]
const CAT_OPTIONS: [StarCat | 'all', string][] = [['all', 'Mọi nhóm sao'], ...CATS]
const NATURE_OPTIONS: [Nature | 'all', string][] = [['all', 'Tốt và xấu'], ['cat', 'Tốt'], ['hung', 'Xấu'], ['binh', 'Tùy trường hợp']]

interface Filter { q: string; cat: StarCat | 'all'; nat: Nature | 'all'; h: HanhId | 'all' }
const EMPTY: Filter = { q: '', cat: 'all', nat: 'all', h: 'all' }
/* Giữ lựa chọn khi quay lại trang */
let saved = EMPTY

export default function Dictionary() {
  useTitle('Từ điển sao')
  const [f, setF] = useState(saved)
  const set = (patch: Partial<Filter>) => { saved = { ...f, ...patch }; setF(saved) }
  const list = useMemo(() => {
    const q = norm(f.q.trim())
    return STARS.filter((s) => (f.cat === 'all' || s.cat === f.cat) && (f.nat === 'all' || s.nature === f.nat) && (f.h === 'all' || s.hanh === f.h) && (!q || norm(s.name).includes(q) || norm(s.group).includes(q)))
  }, [f])
  const filtered = f.q !== '' || f.cat !== 'all' || f.nat !== 'all' || f.h !== 'all'

  return (
    <>
      <PageHeader title="Từ điển sao" desc={`${CHINH.length} chính tinh và ${PHU.length} phụ tinh, gồm cả Tuần và Triệt. Gõ không dấu vẫn ra, ví dụ “thien co”.`} />
      <div className="top-14 z-20 bg-background md:sticky">
        <Container>
          <div className="grid grid-cols-2 gap-2 border-b border-rule py-3 lg:grid-cols-[minmax(0,1fr)_14rem_11rem_auto]">
            <SearchInput value={f.q} onChange={(q) => set({ q })} label="Tìm sao" className="col-span-2 lg:col-span-1" />
            <Select label="Nhóm sao" value={f.cat} options={CAT_OPTIONS} onChange={(cat) => set({ cat })} />
            <Select label="Tính chất" value={f.nat} options={NATURE_OPTIONS} onChange={(nat) => set({ nat })} />
            <div className="col-span-2 grid grid-cols-5 pl-px lg:col-span-1 lg:flex" role="group" aria-label="Ngũ hành">
              {HANH_ORDER.map((h) => (
                <button key={h} type="button" aria-pressed={f.h === h} onClick={() => set({ h: f.h === h ? 'all' : h })}
                  className={cn('-ml-px flex h-11 items-center justify-center gap-1.5 border border-input px-3 text-sm font-medium transition-colors', f.h === h ? 'bg-sun text-sun-foreground' : 'hover:bg-sun-soft')}>
                  <HanhDot h={h} />{hanhName(h)}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </div>
      <Container className="pb-20">
        <p className="flex min-h-12 items-center gap-3 text-sm text-muted-foreground" aria-live="polite">
          {list.length} sao{filtered && <Button variant="link" size="sm" className="px-1" onClick={() => set(EMPTY)}>Bỏ lọc</Button>}
        </p>
        {!list.length && <EmptyState title="Không tìm thấy sao phù hợp"><p className="mt-1 text-sm text-muted-foreground">Bỏ bớt bộ lọc hoặc gõ tên khác.</p></EmptyState>}
        {CATS.map(([cat]) => {
          const stars = list.filter((s) => s.cat === cat)
          return stars.length > 0 && (
            <section key={cat} className="mb-12">
              <h2 className="border-b border-rule pb-2 text-2xl font-semibold text-primary">{CAT_LABEL[cat]}</h2>
              <div className="divide-y border-b">{stars.map((s) => <StarRow key={s.id} star={s} />)}</div>
            </section>
          )
        })}
      </Container>
    </>
  )
}
