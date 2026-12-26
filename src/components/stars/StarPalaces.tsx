/* Đọc kỹ từng cung: tranh và tên đứng yên bên trái, bên phải là khối đọc hai cột. Dải cung dính trên đầu để biết đang ở đâu và nhảy nhanh. */
import { useEffect, useRef, useState } from 'react'
import { CungPicture } from '@/components/home/cung-art'
import { ASK } from '@/components/home/cung-ask'
import { Icon } from '@/components/icons'
import type { Star } from '@/data/stars'
import { cn } from '@/lib/utils'
import { MiniBoard } from './SaoOCung'
import { isEmpty, type Case, type Palace } from './palace-cases'
import { ReadBlock } from './ReadBlock'
import { shortName } from './star-kin'

function PalaceView({ p, me, more }: { p: Palace; me: string; more: boolean }) {
  const [hover, setHover] = useState<Case | null>(null), [pin, setPin] = useState<Case | null>(null)
  const board = p.cases.some((c) => c.base), pick = (c: Case | null, pinIt?: boolean) => (pinIt ? setPin((x) => (x === c ? null : c)) : setHover(c))
  return (
    <article data-cung={p.name} className="scroll-mt-19 border-t border-rule py-8 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-x-12 lg:py-12">
      <header className="mb-6 lg:sticky lg:top-46 lg:mb-0 lg:self-start">
        <div className="flex items-center gap-4 lg:block">
          <CungPicture cung={p.name} className="size-20 shrink-0 rounded-[8px] lg:size-28" />
          <div>
            <h3 className="font-heading text-4xl leading-none font-extrabold text-primary lg:mt-4">{p.name === 'Hạn' ? 'Khi vào hạn' : p.name}</h3>
            <p className="mt-1.5 font-semibold">{ASK[p.name]}</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.mean}</p>
        {board && <MiniBoard rows={p.cases} active={hover ?? pin} className="mt-4 w-40 max-lg:hidden" />}
      </header>
      <ReadBlock key={String(more)} x={p} me={me} more={more} onPick={board ? pick : undefined} picked={pin} />
    </article>
  )
}

export function StarPalaces({ star, palaces }: { star: Star; palaces: Palace[] }) {
  const list = palaces.filter((p) => !isEmpty(p)), none = palaces.filter(isEmpty)
  const body = useRef<HTMLDivElement>(null), rail = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(''), [more, setMore] = useState(false)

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
  }, [])
  useEffect(() => {
    const r = rail.current, b = r?.querySelector<HTMLElement>('[aria-current]')
    if (r && b) r.scrollTo({ left: b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' })
  }, [on])
  const jump = (name: string) => body.current?.querySelector(`[data-cung="${name}"]`)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      {list.some((p) => p.mate.length + p.phu.length) && (
        <label className="mb-3 inline-flex min-h-11 cursor-pointer items-center gap-3 font-semibold"><input type="checkbox" checked={more} onChange={(e) => setMore(e.target.checked)} className="size-5 accent-primary" />Mở sẵn phần gặp sao khác và câu phú</label>
      )}
      {list.length > 1 && (
        <nav aria-label="Các cung" className="sticky top-27 z-10 -mx-4 border-b border-rule bg-background sm:-mx-6 lg:mx-0">
          <div ref={rail} className="deck relative flex overflow-x-auto px-4 sm:px-6 lg:px-0">
            {list.map((p) => (
              <button key={p.name} type="button" aria-current={on === p.name ? 'true' : undefined} onClick={() => jump(p.name)}
                className={cn('min-h-11 shrink-0 px-3 text-[calc(0.8125rem/var(--k))] font-semibold whitespace-nowrap transition-colors lg:min-w-0 lg:flex-1 lg:px-1', on === p.name ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-sun-soft hover:text-foreground')}>{p.name}</button>
            ))}
          </div>
        </nav>
      )}
      <div ref={body} className="[&>article:first-child]:border-t-0">{list.map((p) => <PalaceView key={p.name} p={p} me={shortName(star)} more={more} />)}</div>
      {none.length > 0 && <p className="flex gap-2.5 border-t border-rule pt-4 text-sm leading-relaxed text-muted-foreground"><Icon name="info" className="mt-0.5 size-4 shrink-0" />Sách không nói riêng về {shortName(star)} ở: {none.map((p) => p.name).join(', ')}.</p>}
    </>
  )
}
