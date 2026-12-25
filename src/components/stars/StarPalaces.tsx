/* Nghĩa của sao ở 12 cung và khi vào hạn, trải sẵn để đọc một mạch, gộp hai cuốn sách.
   Mỗi cung một khổ: tranh và câu hỏi đứng yên bên trái, lời giải chạy bên phải.
   Dải cung dính trên đầu báo đang đọc tới đâu và để nhảy nhanh; lọc tốt, vừa, xấu áp dụng cho mọi cung cùng lúc. */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Md } from '@/components/content/Md'
import { CungPicture } from '@/components/home/cung-art'
import { ASK } from '@/components/home/cung-ask'
import { Icon } from '@/components/icons'
import { hasBody, type Muc, type SaoNhapMon } from '@/data/sao-nhap-mon'
import { CUNG_IDS, SAO_O_CUNG, saoTai, type SaoEntry, type SaoTone } from '@/data/sao-o-cung'
import type { Star } from '@/data/stars'
import { CUNG } from '@/domain/la-so'
import { cn } from '@/lib/utils'
import { MucView } from './SaoNhapMon'
import { SaoEntryView } from './SaoOCung'
import { MAP_TONE } from './sao-tones'

interface Palace { name: string; mean: string; muc: Muc[]; entries: SaoEntry[]; tones: Record<SaoTone, number> }
const PALACES = [...CUNG.map(({ name, mean }) => ({ name, mean })), { name: 'Hạn', mean: 'Khi đại hạn, tiểu hạn đi vào cung có sao này. Sao trong cung chỉ là phần Nhân Hòa, khoảng 30%; Thiên Thời chiếm 60%, Địa Lợi 10%.' }]
const TONES: SaoTone[] = ['+', '~', '-']
const TONE_BAR: Record<SaoTone, string> = { '+': 'bg-jade', '~': 'bg-sun', '-': 'bg-bad' }

/** Cung nào cũng chỉ hiện khi sách có nói tới. tone: chỉ giữ những dòng mang nghĩa đó */
function palacesOf(star: Star, nm: SaoNhapMon | undefined, tone: SaoTone | null): Palace[] {
  return PALACES.map((p) => {
    const id = CUNG_IDS.find((c) => SAO_O_CUNG[c].name.startsWith(p.name))
    let muc = nm?.muc.filter((m) => m.cung && m.title.split(', ').includes(p.name)) ?? [], entries = id ? saoTai(star.name, id) : []
    if (tone) {
      const keep = <T extends { tone: SaoTone }>(rows: T[]) => rows.filter((r) => r.tone === tone)
      muc = muc.map((m) => ({ ...m, ps: [], phu: [], notes: [], rows: keep(m.rows) }))
      entries = entries.map((e) => ({ ...e, phu: [], notes: [], rows: keep(e.rows), cheo: keep(e.cheo) })).filter((e) => e.rows.length + e.cheo.length)
    }
    muc = muc.filter(hasBody)
    const tones = { '+': 0, '~': 0, '-': 0 }
    for (const r of [...muc.flatMap((m) => m.rows), ...entries.flatMap((e) => [...e.rows, ...e.cheo])]) tones[r.tone]++
    return { ...p, muc, entries, tones }
  }).filter((p) => p.muc.length + p.entries.length > 0)
}

const ToneBar = ({ tones, className }: { tones: Palace['tones']; className?: string }) => (
  <span aria-hidden className={cn('flex h-1 gap-px overflow-hidden rounded-full', className)}>{TONES.map((t) => tones[t] > 0 && <span key={t} className={TONE_BAR[t]} style={{ flex: tones[t] }} />)}</span>
)

function PalaceView({ p }: { p: Palace }) {
  return (
    <article data-cung={p.name} className="scroll-mt-19 border-t border-rule pt-6 pb-12 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-x-12 lg:pt-8 lg:pb-16">
      <header className="grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-x-4 lg:sticky lg:top-46 lg:block lg:self-start">
        <CungPicture cung={p.name} className="aspect-square w-full rounded-[6px] lg:aspect-[100/76]" />
        <div>
          <p className="text-sm font-semibold text-muted-foreground lg:mt-4">{ASK[p.name]}</p>
          <h3 className="mt-0.5 font-heading text-3xl leading-none font-extrabold text-primary sm:text-4xl">{p.name === 'Hạn' ? 'Khi vào hạn' : p.name}</h3>
          <ToneBar tones={p.tones} className="mt-3 h-1.5" />
          <p className="mt-1.5 flex flex-wrap gap-x-3 text-sm font-semibold">{TONES.map((t) => p.tones[t] > 0 && <span key={t} className={MAP_TONE[t].text}>{p.tones[t]} {MAP_TONE[t].label.toLowerCase()}</span>)}</p>
        </div>
        <p className="col-span-2 mt-3 text-sm leading-relaxed text-muted-foreground">{p.mean}</p>
      </header>
      <div className="mt-4 min-w-0 lg:-mt-5">
        {p.muc.map((m) => <MucView key={m.title} muc={{ ...m, title: m.title === p.name ? '' : m.title }} />)}
        {p.entries.length > 0 && (
          <div className="@container mt-5">
            <p className="mb-3 font-semibold">Chi tiết theo vị trí và sao đi cùng</p>
            {p.entries.map((e) => <SaoEntryView key={e.name} entry={e} full />)}
          </div>
        )}
      </div>
    </article>
  )
}

export function StarPalaces({ star, nm }: { star: Star; nm?: SaoNhapMon }) {
  const [tone, setTone] = useState<SaoTone | null>(null)
  const full = useMemo(() => palacesOf(star, nm, null), [star, nm])
  const list = useMemo(() => (tone ? palacesOf(star, nm, tone) : full), [star, nm, tone, full])
  const general = nm?.muc.filter((m) => m.title === 'Ở các cung') ?? []
  const count = (t: SaoTone) => full.reduce((n, p) => n + p.tones[t], 0), sum = TONES.reduce((n, t) => n + count(t), 0)
  const body = useRef<HTMLDivElement>(null), rail = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState('')

  // Cung đang đọc: khổ cuối cùng đã chạm mép dưới của dải cung
  useEffect(() => {
    const f = () => {
      let now = ''
      for (const el of body.current?.querySelectorAll<HTMLElement>('[data-cung]') ?? []) if (el.getBoundingClientRect().top < 240) now = el.dataset.cung!
      setOn(now)
    }
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [list])
  useEffect(() => {
    const r = rail.current, b = r?.querySelector<HTMLElement>('[aria-current]')
    if (r && b) r.scrollTo({ left: b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' })
  }, [on])
  const jump = (name: string) => body.current?.querySelector(`[data-cung="${name}"]`)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      {nm?.rule && <p className="mb-6 max-w-3xl border-l-3 border-sun pl-4 text-lg leading-relaxed font-medium"><Md x={nm.rule} /></p>}
      {general.map((m) => <div key={m.title} className="mb-6 border-t"><MucView muc={m} /></div>)}
      {full.length > 0 && (
        <>
          {sum > 0 && (
            <div role="group" aria-label="Lọc theo nghĩa tốt xấu" className="mb-3 flex gap-1.5">
              {([null, ...TONES] as const).map((t) => (
                <button key={t ?? '*'} type="button" aria-pressed={tone === t} disabled={!!t && !count(t)} onClick={() => setTone(t)}
                  className={cn('flex min-h-11 items-center justify-center gap-1.5 rounded-full border px-2 whitespace-nowrap max-sm:flex-auto text-sm font-semibold transition-colors disabled:opacity-40 sm:px-4', tone === t ? (t ? cn(MAP_TONE[t].solid, 'border-transparent') : 'border-primary bg-primary text-primary-foreground') : cn('border-input enabled:hover:bg-sun-soft', t && MAP_TONE[t].text))}>
                  {t && <Icon name={MAP_TONE[t].icon} className="size-4 max-sm:hidden" />}{t ? MAP_TONE[t].label : 'Tất cả'} <span className="font-normal tabular-nums">{t ? count(t) : sum}</span>
                </button>
              ))}
            </div>
          )}
          {list.length > 1 && (
            <nav aria-label="Các cung" className="sticky top-27 z-10 -mx-4 border-b border-rule bg-background sm:-mx-6 lg:mx-0">
              <div ref={rail} className="deck relative flex overflow-x-auto px-4 sm:px-6 lg:px-0">
                {list.map((p) => (
                  <button key={p.name} type="button" aria-current={on === p.name ? 'true' : undefined} onClick={() => jump(p.name)}
                    className={cn('flex shrink-0 items-center gap-2 px-2 py-2 text-[0.8125rem] font-semibold whitespace-nowrap transition-colors lg:min-w-0 lg:flex-1 lg:justify-center lg:px-1', on === p.name ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-sun-soft hover:text-foreground')}>
                    <CungPicture cung={p.name} className="size-7 rounded-[4px] lg:hidden" />
                    <span className="grid gap-1.5 lg:w-full lg:max-w-18 lg:text-center">{p.name}<ToneBar tones={p.tones} /></span>
                  </button>
                ))}
              </div>
            </nav>
          )}
          <div ref={body} key={tone ?? '*'} className="motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in [&>article:first-child]:border-t-0">
            {list.map((p) => <PalaceView key={p.name} p={p} />)}
          </div>
        </>
      )}
    </>
  )
}
