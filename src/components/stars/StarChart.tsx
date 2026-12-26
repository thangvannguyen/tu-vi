/* Các ý chính của sao ở 12 cung: sao nằm giữa lá số, 12 cung vây quanh.
   Màu ô theo số điều tốt, xấu sách nêu. Điện thoại không đủ chỗ cho lá số, và sao chỉ có vài cung, thì xếp thành danh sách. */
import type { CSSProperties } from 'react'
import { Md } from '@/components/content/Md'
import { CungPicture } from '@/components/home/cung-art'
import { Icon } from '@/components/icons'
import type { Star } from '@/data/stars'
import { CHI_POS } from '@/domain/dia-chi'
import { cn } from '@/lib/utils'
import { lean, points, type Palace } from './palace-cases'
import { MAP_TONE } from './sao-tones'
import { Sign } from './Sign'
import { lookOf, shortName } from './star-kin'

const tint = (p: Palace) => { const x = lean(p); return x === undefined ? 'bg-muted' : x > 0 ? 'bg-jade-soft' : x < 0 ? 'bg-bad-soft' : 'bg-sun-soft' }
const known = (p: Palace) => p.cases.length + p.mate.length + p.lead.length > 0

function Points({ p }: { p: Palace }) {
  if (!known(p)) return <p className="text-muted-foreground">Sách không nói riêng.</p>
  return (
    <ul className="grid gap-2">
      {p.lead.map((x) => <li key={x}><Md x={x} /></li>)}
      {points(p).map((g, i) => {
        const t = MAP_TONE[g.tone], cond = g.from ? `${g.from.join(', ')} (${g.cond})` : g.cond
        return <li key={i} className="grid grid-cols-[1rem_minmax(0,1fr)] gap-x-2"><Icon name={t.icon} className={cn('mt-[.25em] size-4', t.text)} /><span><span className="sr-only">{t.label}: </span>{cond && <b className="font-semibold"><Md x={cond} />: </b>}<Md x={g.text} /></span></li>
      })}
    </ul>
  )
}

export function StarChart({ star, about, palaces }: { star: Star; about: string; palaces: Palace[] }) {
  const [bg, ink] = lookOf(star), han = palaces[12], name = shortName(star), full = palaces.filter(known).length > 6
  return (
    <>
      {full && (
        <div className="hidden grid-cols-4 grid-rows-[repeat(4,minmax(11.5rem,auto))] gap-1.5 lg:grid">
          {palaces.slice(0, 12).map((p, i) => {
            const [c, r] = CHI_POS[(i + 5) % 12]
            return (
              <section key={p.name} style={{ gridColumn: c + 1, gridRow: r + 1 }} className={cn('rounded-[8px] p-4', tint(p))}>
                <h3 className="mb-3 flex items-center gap-2.5"><CungPicture cung={p.name} className="size-10 shrink-0 rounded-[6px]" /><span className="font-heading text-2xl leading-none font-extrabold">{p.name}</span></h3>
                <div className="text-[calc(0.9375rem/var(--k))] leading-normal"><Points p={p} /></div>
              </section>
            )
          })}
          <div className="relative col-span-2 col-start-2 row-span-2 row-start-2 flex flex-col justify-between gap-6 overflow-hidden rounded-[8px] bg-(--card) p-7" style={{ '--card': bg, color: ink } as CSSProperties}>
            <Sign star={star} className="absolute -right-10 -bottom-12 size-96 opacity-12" />
            <div className="relative">
              <div className="flex items-center gap-5"><Sign star={star} className="size-24" /><p className="font-heading text-5xl leading-[.95] font-extrabold text-balance">{name} ở 12 cung</p></div>
              <p className="mt-6 text-xl leading-relaxed font-medium"><Md x={about} /></p>
            </div>
            <section className="relative rounded-[8px] bg-background p-5 text-foreground">
              <h3 className="mb-3 flex items-center gap-2.5"><CungPicture cung="Hạn" className="size-10 rounded-[6px]" /><span className="font-heading text-2xl leading-none font-extrabold">Khi vào hạn</span></h3>
              <div className="text-[calc(0.9375rem/var(--k))] leading-normal"><Points p={han} /></div>
            </section>
          </div>
        </div>
      )}
      <ul className={cn('grid gap-2 sm:grid-cols-2', full ? 'lg:hidden' : 'lg:grid-cols-3')}>
        {palaces.filter((p) => full || known(p)).map((p) => (
          <li key={p.name} className={cn('rounded-[8px] p-4', tint(p))}>
            <h3 className="mb-3 flex items-center gap-3"><CungPicture cung={p.name} className="size-12 shrink-0 rounded-[6px]" /><span className="font-heading text-2xl leading-none font-extrabold">{p.name === 'Hạn' ? 'Khi vào hạn' : p.name}</span></h3>
            <div className="leading-relaxed"><Points p={p} /></div>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
        {([['bg-jade-soft', 'Sách nêu nhiều điều tốt hơn'], ['bg-sun-soft', 'Tốt xấu lẫn lộn'], ['bg-bad-soft', 'Nêu nhiều điều xấu hơn']] as const).map(([c, t]) => <span key={t} className="flex items-center gap-2"><span className={cn('size-4 rounded-[3px] border border-rule/40', c)} />{t}</span>)}
      </p>
    </>
  )
}
