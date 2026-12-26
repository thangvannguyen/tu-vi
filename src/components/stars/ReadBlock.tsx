/* Khối đọc dùng chung cho tính chất và từng cung: hai cột “khi tốt”, “khi xấu”, câu liền mạch, mắt chỉ đi từ trên xuống.
   Phần gặp sao khác và câu phú gấp lại; more: mở sẵn hết. */
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Md } from '@/components/content/Md'
import { Icon } from '@/components/icons'
import { saoName } from '@/data/sao-goi-tat'
import type { SaoTone } from '@/data/sao-o-cung'
import { STARS } from '@/data/stars'
import { cn } from '@/lib/utils'
import type { Case } from './palace-cases'
import { MAP_TONE } from './sao-tones'

const HEAD: Record<SaoTone, { label: string; line: string }> = {
  '+': { label: 'Khi tốt', line: 'border-jade' }, '-': { label: 'Khi xấu', line: 'border-bad' }, '~': { label: 'Tùy trường hợp', line: 'border-sun' },
}
export type Pick = (c: Case | null, pin?: boolean) => void

/** Một ý: điều kiện in đậm mở đầu câu. Dòng có nhắc vị trí thì trỏ vào sẽ sáng trên lá số nhỏ */
function Line({ c, onPick, picked }: { c: Case; onPick?: Pick; picked?: Case | null }) {
  const body = <>{c.cond && <b className="font-bold"><Md x={c.cond} />: </b>}<Md x={c.text} /></>
  if (!onPick || !c.chi.length) return body
  return <button type="button" aria-pressed={picked === c} onClick={() => onPick(c, true)} onPointerEnter={(e) => e.pointerType === 'mouse' && onPick(c)} onPointerLeave={() => onPick(null)} className={cn('-mx-2 block w-[calc(100%+1rem)] rounded-[4px] px-2 text-left transition-colors hover:bg-muted', picked === c && 'bg-muted')}>{body}</button>
}

const starId = (name: string) => STARS.find((s) => saoName(s.name) === name)?.id
/* Chữ thường đứng đầu câu: hạ hoa khi đặt trong ngoặc. Tên sao thì giữ nguyên */
const FIRST = /^(Cùng|Gặp|Sáng|Hãm|Đắc|Nhiều|Có|Thêm|Giáp|Ở|Đủ|Nữ|Nam)(?!\p{L})/u

const More = ({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) => (
  <details open={open} className="group/more border-t border-rule">
    <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 font-semibold text-primary hover:underline [&::-webkit-details-marker]:hidden"><Icon name="down" className="size-4 transition-transform group-open/more:rotate-180" />{title}</summary>
    <div className="pt-1 pb-5">{children}</div>
  </details>
)

/** Điều sách viết ở mục của sao khác nhưng có nhắc tới sao này */
const Mates = ({ list }: { list: Case[] }) => (
  <ul className="grid gap-x-12 gap-y-3 md:grid-cols-2">
    {list.map((c, i) => (
      <li key={i} className="grid grid-cols-[1rem_minmax(0,1fr)] gap-x-2.5 leading-relaxed">
        <Icon name={MAP_TONE[c.tone].icon} className={cn('mt-1.5 size-4', MAP_TONE[c.tone].text)} />
        <span><span className="sr-only">{MAP_TONE[c.tone].label}: </span>
          {c.from!.map((n, j) => { const id = starId(n); return <span key={n}>{j > 0 && ', '}{id ? <Link to={`/tra-cuu/${id}`} className="font-bold text-primary hover:underline">{n}</Link> : <b>{n}</b>}</span> })}
          <span className="text-muted-foreground"> ({c.cond.replace(FIRST, (w) => w.toLowerCase())})</span>: {c.text}
        </span>
      </li>
    ))}
  </ul>
)

interface Body { lead: string[]; cases: Case[]; notes: string[]; phu: [phu: string, nghia: string][]; mate?: Case[] }
export function ReadBlock({ x, me, more, onPick, picked }: { x: Body; me: string; more?: boolean; onPick?: Pick; picked?: Case | null }) {
  const groups = (['+', '-', '~'] as SaoTone[]).map((t) => ({ t, list: x.cases.filter((c) => c.tone === t) })).filter((g) => g.list.length), mate = x.mate ?? []
  return (
    <div className="space-y-5">
      {x.lead.map((t) => <p key={t} className="max-w-3xl text-lg leading-[1.7]"><Md x={t} /></p>)}
      {groups.length > 0 && (
        <div className={cn('grid gap-x-12 gap-y-7', groups.length > 1 ? 'md:grid-cols-2' : 'max-w-3xl')}>
          {groups.map((g, i) => (
            <section key={g.t} className={cn('min-w-0', i === 2 && 'md:col-span-2')}>
              <h4 className={cn('mb-3 border-b-3 pb-1.5 font-sans text-base font-bold', HEAD[g.t].line, MAP_TONE[g.t].text)}>{HEAD[g.t].label}</h4>
              <ul className={cn('text-[calc(1.0625rem/var(--k))] leading-[1.7]', i === 2 ? 'grid gap-x-12 gap-y-3 md:grid-cols-2' : 'space-y-3')}>
                {g.list.map((c, j) => <li key={j}><Line c={c} onPick={onPick} picked={picked} /></li>)}
              </ul>
            </section>
          ))}
        </div>
      )}
      {x.notes.map((n) => <p key={n} className="flex max-w-3xl gap-2.5 text-[calc(0.9375rem/var(--k))] leading-relaxed text-muted-foreground"><Icon name="info" className="mt-0.5 size-4.5 shrink-0" /><span><Md x={n} /></span></p>)}
      {(mate.length > 0 || x.phu.length > 0) && (
        <div className="border-b border-rule">
          {mate.length > 0 && <More title={`Khi gặp sao khác: ${mate.length} trường hợp`} open={more}><Mates list={mate} /></More>}
          {x.phu.length > 0 && (
            <More title={`${x.phu.length} câu phú về ${me}`} open={more}>
              <div className="grid gap-x-12 gap-y-4 md:grid-cols-2">{x.phu.map(([phu, nghia]) => <blockquote key={phu} className="leading-relaxed"><p className="font-bold text-primary">“<Md x={phu} />”</p><p className="mt-0.5"><Md x={nghia} /></p></blockquote>)}</div>
            </More>
          )}
        </div>
      )}
    </div>
  )
}
