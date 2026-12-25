/* Từ điển sao: bản đồ trời để dạo xem, thanh lọc dính trên đầu, rồi lá bài chính tinh và ô phụ tinh theo từng bộ */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router'
import { Container, EmptyState } from '@/components/common'
import { StarCard, StarTile } from '@/components/stars'
import { Emblem } from '@/components/stars/Sign'
import { SkyMap } from '@/components/stars/SkyMap'
import { LOOK, kinOf, ringOf, setOf, shortName } from '@/components/stars/star-kin'
import { Icon } from '@/components/icons'
import { SearchInput } from '@/components/ui/search-input'
import { CAT_LABEL, CHINH, PHU, STARS, chinhTinh, type Nature, type Star, type StarCat } from '@/data/stars'
import { HANH_ORDER, hanhName, type HanhId } from '@/domain/ngu-hanh'
import { Select } from '@/figures/ui/controls'
import { norm, plainText } from '@/lib/text'
import { useTitle } from '@/lib/use-title'
import { cn } from '@/lib/utils'

const CATS: StarCat[] = ['chinh', 'tq', 'ti', 'vong', 'phu', 'tt']
const CAT_OPTIONS: [StarCat | 'all', string][] = [['all', 'Mọi nhóm sao'], ...CATS.map((c) => [c, `${CAT_LABEL[c]} (${STARS.filter((s) => s.cat === c).length})`] as [StarCat, string])]
const NATURES: [Nature, string][] = [['cat', 'Tốt'], ['hung', 'Xấu'], ['binh', 'Tùy trường hợp']]

interface Filter { q: string; cat: StarCat | 'all'; nat: Nature | 'all'; h: HanhId | 'all' }
const EMPTY: Filter = { q: '', cat: 'all', nat: 'all', h: 'all' }
/* Giữ lựa chọn và chỗ đang xem khi quay lại trang */
let saved = EMPTY, savedY = 0

/** Chia một nhóm lớn thành các bộ quen gọi: Tứ Hóa, Lục cát, Lục sát, ba vòng sao */
function bySet(cat: StarCat, stars: Star[]): [string, Star[]][] {
  const out = new Map<string, Star[]>()
  for (const s of stars) {
    const name = cat === 'tq' ? (setOf(s) ?? 'Lộc Tồn và Thiên Mã') : cat === 'vong' ? (ringOf(s)?.ring.name ?? '') : ''
    out.set(name, [...(out.get(name) ?? []), s])
  }
  return [...out]
}

const Chip = ({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) => (
  <button type="button" aria-pressed={on} onClick={onClick}
    className={cn('flex h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors', on ? 'border-primary bg-primary text-primary-foreground' : 'border-input hover:bg-sun-soft')}>{children}</button>
)

export default function Dictionary() {
  useTitle('Từ điển sao')
  const [f, setF] = useState(saved), [active, setActive] = useState<Star>(STARS[0])
  const hero = useRef<HTMLElement>(null)
  const back = useNavigationType() === 'POP', { state } = useLocation(), restore = back || !!(state as { back?: boolean } | null)?.back

  useEffect(() => {
    const y = restore ? savedY : 0
    // Khung trang vừa đưa về đầu trang; trả lại chỗ cũ ngay sau đó
    const raf = requestAnimationFrame(() => { if (y) window.scrollTo({ top: y, behavior: 'instant' }) })
    const f = () => { if (hero.current) savedY = window.scrollY }
    window.addEventListener('scroll', f, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', f) }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chỉ lúc mở trang
  }, [])

  const list = useMemo(() => {
    const q = norm(f.q.trim())
    return STARS.filter((s) => (f.cat === 'all' || s.cat === f.cat) && (f.nat === 'all' || s.nature === f.nat) && (f.h === 'all' || s.hanh === f.h) && (!q || norm(s.name).includes(q) || norm(s.group).includes(q)))
  }, [f])
  const shown = useMemo(() => new Set(list.map((s) => s.id)), [list])
  const set = (patch: Partial<Filter>) => {
    saved = { ...f, ...patch }
    setF(saved)
    // Màn hình hẹp: bản đồ che mất kết quả nên cuộn tới thanh lọc
    const y = hero.current!.offsetTop + hero.current!.offsetHeight - 56
    if (window.innerWidth < 1024 && window.scrollY < y) window.scrollTo({ top: y })
  }
  const filtered = f.q !== '' || f.cat !== 'all' || f.nat !== 'all' || f.h !== 'all'
  // Sao đang chỉ trên bản đồ luôn là sao khớp bộ lọc
  const look = shown.has(active.id) ? active : (list[0] ?? active), kin = kinOf(look)

  return (
    <>
      <section ref={hero} className="overflow-hidden bg-[#1d0519] text-panel-foreground">
        <Container className="grid items-center gap-x-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,33rem)] lg:gap-x-16">
          <div className="pt-8 lg:self-end lg:pt-0">
            <h1 className="text-4xl leading-[1.05] font-bold sm:text-6xl">Từ điển sao</h1>
            <p className="mt-3 max-w-md leading-relaxed text-panel-muted">{CHINH.length} chính tinh và {PHU.length} phụ tinh, gồm cả Tuần và Triệt. Sao càng gần tâm càng quan trọng. Tìm không cần gõ dấu.</p>
          </div>
          <SkyMap active={look} onActive={setActive} shown={shown} className="mx-auto max-w-[23rem] py-3 lg:row-span-2 lg:max-w-none lg:py-5" />
          <Link to={`/tra-cuu/${look.id}`} className="group mb-6 flex min-h-32 items-start gap-4 self-start rounded-[6px] bg-white/8 p-4 transition-colors hover:bg-white/14 lg:mt-8 lg:min-h-38 lg:max-w-lg lg:p-5">
            <Emblem key={look.id} star={look} className="size-16 motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-90 lg:size-24" />
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-3"><span className="font-heading text-2xl leading-tight font-bold">{shortName(look)}</span><Icon name="right" className="transition-transform group-hover:translate-x-1" /></span>
              <span className="mt-0.5 block text-sm text-sun">{look.hanh && `Hành ${hanhName(look.hanh)}, `}{kin.stars.length > 1 ? kin.label : look.group}</span>
              <span className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-panel-muted lg:line-clamp-3">{chinhTinh(look.id)?.analog ?? plainText(look.short)}</span>
            </span>
          </Link>
        </Container>
      </section>

      <div className="sticky top-14 z-20 border-b border-rule bg-background">
        <Container className="grid gap-x-3 gap-y-2 py-2.5 lg:grid-cols-[minmax(0,1fr)_15rem_auto]">
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,9.5rem)] gap-2 lg:contents">
            <SearchInput value={f.q} onChange={(q) => set({ q })} label="Tìm sao" />
            <Select label="Nhóm sao" value={f.cat} options={CAT_OPTIONS} onChange={(cat) => set({ cat })} />
          </div>
          <div role="group" aria-label="Lọc theo tính chất và ngũ hành" className="deck -mx-4 flex gap-1.5 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
            {NATURES.map(([n, label]) => <Chip key={n} on={f.nat === n} onClick={() => set({ nat: f.nat === n ? 'all' : n })}>{label}</Chip>)}
            <span className="mx-1 w-px shrink-0 bg-border" />
            {HANH_ORDER.map((h) => <Chip key={h} on={f.h === h} onClick={() => set({ h: f.h === h ? 'all' : h })}><span className="size-3 rounded-full border border-black/20" style={{ background: LOOK[h][0] }} />{hanhName(h)}</Chip>)}
          </div>
        </Container>
      </div>

      <Container className="min-h-svh pb-20">
        <p className={cn('flex min-h-12 items-center gap-3 text-sm text-muted-foreground', !filtered && 'sr-only')} aria-live="polite">
          {list.length} sao khớp {filtered && <button type="button" className="min-h-11 font-semibold text-primary underline underline-offset-4" onClick={() => set(EMPTY)}>Bỏ lọc</button>}
        </p>
        {!list.length && <EmptyState title="Không tìm thấy sao phù hợp"><p className="mt-1 text-sm text-muted-foreground">Bỏ bớt bộ lọc hoặc gõ tên khác.</p></EmptyState>}
        {CATS.map((cat) => {
          const stars = list.filter((s) => s.cat === cat)
          if (!stars.length) return null
          return (
            <section key={cat} className={cn('mb-12', !filtered && 'pt-8')}>
              <h2 className="text-3xl font-bold text-primary">{CAT_LABEL[cat]}</h2>
              {cat === 'chinh'
                ? <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">{stars.map((s) => <StarCard key={s.id} star={chinhTinh(s.id)!} />)}</div>
                : bySet(cat, stars).map(([name, group]) => (
                  <div key={name} className="mt-4">
                    {name && <h3 className="mb-2.5 font-semibold">{name}</h3>}
                    <div className="grid grid-cols-2 gap-2 sm:gap-2.5 lg:grid-cols-3">{group.map((s) => <StarTile key={s.id} star={s} />)}</div>
                  </div>
                ))}
            </section>
          )
        })}
      </Container>
    </>
  )
}
